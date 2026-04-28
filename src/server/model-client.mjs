import process from 'node:process';

function normalizeBaseUrl(value, fallback) {
  const input = `${value || fallback || ''}`.trim();
  return input.endsWith('/') ? input.slice(0, -1) : input;
}

function readNumber(value, fallback) {
  const parsed = Number.parseFloat(`${value ?? ''}`);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function readInteger(value, fallback) {
  const parsed = Number.parseInt(`${value ?? ''}`, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function buildConfig(env) {
  const provider = `${env.LLM_PROVIDER || 'openai-responses'}`.trim();
  const baseUrl = normalizeBaseUrl(env.LLM_BASE_URL, 'https://api.openai.com/v1');
  const apiKey = `${env.LLM_API_KEY || ''}`.trim();
  const model = `${env.LLM_MODEL || ''}`.trim();

  return {
    provider,
    baseUrl,
    apiKey,
    model,
    timeoutMs: readInteger(env.LLM_TIMEOUT_MS, 30000),
    temperature: readNumber(env.LLM_TEMPERATURE, 0.7),
    maxOutputTokens: readInteger(env.LLM_MAX_OUTPUT_TOKENS, 1800),
    modelsByFeature: {
      generate: `${env.LLM_GENERATE_MODEL || ''}`.trim(),
      transform: `${env.LLM_TRANSFORM_MODEL || ''}`.trim(),
      review: `${env.LLM_REVIEW_MODEL || ''}`.trim(),
    },
    temperaturesByFeature: {
      generate: readNumber(env.LLM_GENERATE_TEMPERATURE, Number.NaN),
      transform: readNumber(env.LLM_TRANSFORM_TEMPERATURE, Number.NaN),
      review: readNumber(env.LLM_REVIEW_TEMPERATURE, Number.NaN),
    },
    maxTokensByFeature: {
      generate: readInteger(env.LLM_GENERATE_MAX_OUTPUT_TOKENS, Number.NaN),
      transform: readInteger(env.LLM_TRANSFORM_MAX_OUTPUT_TOKENS, Number.NaN),
      review: readInteger(env.LLM_REVIEW_MAX_OUTPUT_TOKENS, Number.NaN),
    },
  };
}

function summarizeErrorPayload(payload) {
  if (!payload || typeof payload !== 'object') {
    return 'Unknown upstream error';
  }

  if (typeof payload.error?.message === 'string') {
    return payload.error.message;
  }

  if (typeof payload.message === 'string') {
    return payload.message;
  }

  return JSON.stringify(payload).slice(0, 300);
}

function extractResponsesText(payload) {
  if (typeof payload.output_text === 'string' && payload.output_text.trim()) {
    return payload.output_text;
  }

  const chunks = [];
  for (const item of payload.output || []) {
    for (const contentItem of item.content || []) {
      if (contentItem.type === 'output_text' && typeof contentItem.text === 'string') {
        chunks.push(contentItem.text);
      }
    }
  }

  return chunks.join('\n').trim();
}

function extractChatText(payload) {
  return payload.choices?.[0]?.message?.content?.trim?.() || '';
}

function resolveFeatureSetting({ feature, config, setting, fallback }) {
  const featureValue = setting?.[feature];
  return Number.isNaN(featureValue) || featureValue === '' || featureValue == null
    ? fallback
    : featureValue;
}

function describeInvocation({ feature, config, model }) {
  return `feature=${feature} provider=${config.provider} model=${model}`;
}

export function createModelClient({ env = process.env, fetchImpl = fetch, logger = console } = {}) {
  const config = buildConfig(env);

  function isConfiguredFor(feature) {
    const model = config.modelsByFeature[feature] || config.model;
    return Boolean(config.apiKey && model && config.provider !== 'none');
  }

  async function invokeOpenAIResponses({ feature, systemPrompt, userPrompt, schemaName, schema }) {
    const model = config.modelsByFeature[feature] || config.model;
    const temperature = resolveFeatureSetting({
      feature,
      config,
      setting: config.temperaturesByFeature,
      fallback: config.temperature,
    });
    const maxOutputTokens = resolveFeatureSetting({
      feature,
      config,
      setting: config.maxTokensByFeature,
      fallback: config.maxOutputTokens,
    });

    const requestBody = {
      model,
      input: [
        {
          role: 'developer',
          content: [{ type: 'input_text', text: systemPrompt }],
        },
        {
          role: 'user',
          content: [{ type: 'input_text', text: userPrompt }],
        },
      ],
      temperature,
      max_output_tokens: maxOutputTokens,
      text: {
        format: {
          type: 'json_schema',
          name: schemaName,
          schema,
          strict: true,
        },
      },
    };

    logger.info(`[llm] request ${describeInvocation({ feature, config, model })}`);

    const response = await fetchImpl(`${config.baseUrl}/responses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify(requestBody),
      signal: AbortSignal.timeout(config.timeoutMs),
    });

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(`Upstream request failed: ${summarizeErrorPayload(payload)}`);
    }

    const text = extractResponsesText(payload);
    if (!text) {
      throw new Error('Model returned an empty response body.');
    }

    return {
      mode: 'openai-responses',
      provider: config.provider,
      model,
      temperature,
      text,
    };
  }

  async function invokeOpenAIChat({ feature, systemPrompt, userPrompt, schemaName, schema }) {
    const model = config.modelsByFeature[feature] || config.model;
    const temperature = resolveFeatureSetting({
      feature,
      config,
      setting: config.temperaturesByFeature,
      fallback: config.temperature,
    });
    const maxOutputTokens = resolveFeatureSetting({
      feature,
      config,
      setting: config.maxTokensByFeature,
      fallback: config.maxOutputTokens,
    });

    const requestBody = {
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature,
      max_completion_tokens: maxOutputTokens,
      response_format: {
        type: 'json_schema',
        json_schema: {
          name: schemaName,
          schema,
          strict: true,
        },
      },
    };

    logger.info(`[llm] request ${describeInvocation({ feature, config, model })}`);

    const response = await fetchImpl(`${config.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify(requestBody),
      signal: AbortSignal.timeout(config.timeoutMs),
    });

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(`Upstream request failed: ${summarizeErrorPayload(payload)}`);
    }

    const text = extractChatText(payload);
    if (!text) {
      throw new Error('Model returned an empty response body.');
    }

    return {
      mode: 'openai-chat',
      provider: config.provider,
      model,
      temperature,
      text,
    };
  }

  async function requestJson({ feature, systemPrompt, userPrompt, schemaName, schema }) {
    if (!isConfiguredFor(feature)) {
      return {
        ok: false,
        fallback: true,
        errorCode: 'model_not_configured',
        errorMessage: 'LLM is not configured. Falling back to local engine.',
      };
    }

    try {
      const raw = config.provider === 'openai-chat'
        ? await invokeOpenAIChat({ feature, systemPrompt, userPrompt, schemaName, schema })
        : await invokeOpenAIResponses({ feature, systemPrompt, userPrompt, schemaName, schema });

      const parsed = JSON.parse(raw.text);
      logger.info(`[llm] success ${describeInvocation({ feature, config, model: raw.model })}`);

      return {
        ok: true,
        fallback: false,
        provider: raw.provider,
        model: raw.model,
        mode: raw.mode,
        temperature: raw.temperature,
        output: parsed,
      };
    } catch (error) {
      const detail = [
        `message=${error.message}`,
        error.cause?.code ? `cause_code=${error.cause.code}` : '',
        error.cause?.errno ? `cause_errno=${error.cause.errno}` : '',
        error.cause?.syscall ? `cause_syscall=${error.cause.syscall}` : '',
        error.cause?.hostname ? `cause_hostname=${error.cause.hostname}` : '',
      ].filter(Boolean).join(' ');
      logger.warn(`[llm] fallback feature=${feature} ${detail}`);
      return {
        ok: false,
        fallback: true,
        errorCode: 'model_request_failed',
        errorMessage: error.message,
      };
    }
  }

  return {
    config,
    isConfiguredFor,
    requestJson,
  };
}
