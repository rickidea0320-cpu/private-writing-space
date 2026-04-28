---
version: alpha
name: Private Writing Space
description: A quiet, editorial writing system for drafting, reading, and post-editing long-form writing.
colors:
  primary: "#171717"
  bg-base: "#F5F6F7"
  bg-warm: "#F2EFE9"
  bg-cool: "#EEF3F8"
  surface-0: "#FBFBFA"
  surface-1: "#F7F6F3"
  surface-2: "#F1F0EC"
  text-primary: "#171717"
  text-secondary: "#6D6C67"
  text-tertiary: "#9A9892"
  line-soft: "#E8E6E0"
  line-faint: "#F1F0EB"
  accent-soft: "#8D7A6B"
  accent-strong: "#6E5C4D"
  focus-ring: "#C9BCB0"
  ambient-dawn-top: "#D8E5EE"
  ambient-dawn-bottom: "#F2EFE6"
  ambient-dusk-top: "#F4EFEB"
  ambient-dusk-bottom: "#EFE6DC"
  ambient-night-top: "#202633"
  ambient-night-bottom: "#302F32"
typography:
  page-title:
    fontFamily: "Inter, PingFang SC, sans-serif"
    fontSize: 3rem
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: -0.04em
  section-label:
    fontFamily: "Inter, PingFang SC, sans-serif"
    fontSize: 0.72rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.12em
  ui-title:
    fontFamily: "Inter, PingFang SC, sans-serif"
    fontSize: 1.35rem
    fontWeight: 600
    lineHeight: 1.2
  body-md:
    fontFamily: "Inter, PingFang SC, sans-serif"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.7
  body-reading:
    fontFamily: "Source Han Serif SC, Noto Serif SC, serif"
    fontSize: 1.16rem
    fontWeight: 400
    lineHeight: 1.95
  article-title:
    fontFamily: "Source Han Serif SC, Noto Serif SC, serif"
    fontSize: 3.4rem
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -0.03em
  meta-sm:
    fontFamily: "Inter, PingFang SC, sans-serif"
    fontSize: 0.84rem
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: 12px
  md: 18px
  lg: 28px
  xl: 36px
  pill: 999px
spacing:
  xs: 6px
  sm: 10px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 64px
components:
  top-nav:
    backgroundColor: "{colors.surface-0}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.pill}"
    padding: 10px
  segmented-control:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.meta-sm}"
    rounded: "{rounded.pill}"
    padding: 8px
  search-field:
    backgroundColor: "{colors.surface-0}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.pill}"
    height: 48px
  work-card:
    backgroundColor: "{colors.surface-0}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 24px
  writing-canvas:
    backgroundColor: "{colors.surface-0}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-reading}"
    rounded: "{rounded.xl}"
    padding: 40px
  reading-surface:
    backgroundColor: "{colors.surface-0}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-reading}"
    rounded: "{rounded.xl}"
    padding: 56px
  editing-side-layer:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 20px
  floating-toolbar:
    backgroundColor: "{colors.surface-0}"
    textColor: "{colors.text-primary}"
    typography: "{typography.meta-sm}"
    rounded: "{rounded.pill}"
    height: 56px
  context-menu:
    backgroundColor: "{colors.surface-0}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 14px
  action-pill:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.text-primary}"
    typography: "{typography.meta-sm}"
    rounded: "{rounded.pill}"
    padding: 10px
  primary-button:
    backgroundColor: "{colors.accent-strong}"
    textColor: "#FFFFFF"
    typography: "{typography.body-md}"
    rounded: "{rounded.pill}"
    height: 44px
  secondary-button:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.pill}"
    height: 44px
  writing-ambient-dawn-top:
    backgroundColor: "{colors.ambient-dawn-top}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xl}"
  writing-ambient-dawn-bottom:
    backgroundColor: "{colors.ambient-dawn-bottom}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xl}"
  writing-ambient-dusk-top:
    backgroundColor: "{colors.ambient-dusk-top}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xl}"
  writing-ambient-dusk-bottom:
    backgroundColor: "{colors.ambient-dusk-bottom}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xl}"
  writing-ambient-night-top:
    backgroundColor: "{colors.ambient-night-top}"
    textColor: "{colors.surface-0}"
    rounded: "{rounded.xl}"
  writing-ambient-night-bottom:
    backgroundColor: "{colors.ambient-night-bottom}"
    textColor: "{colors.surface-0}"
    rounded: "{rounded.xl}"
  writing-ambient-field:
    backgroundColor: "{colors.bg-base}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xl}"
---

## Overview

Private Writing Space is not a dashboard. It is a restrained editorial environment for drafting, reading, and post-editing long-form writing.

This project serves a private writing practice, not a generic AI tool. It is a personal writing space, not a backend system.

Writing, reading, and post-editing are separate spaces with different emotional temperatures. Content always leads. Controls stay quiet.

The article remains the visual and semantic anchor in every mode. New states must grow from the current object instead of replacing it.

The product follows these non-negotiable principles:
- Content-first, never tool-first.
- Writing, reading, and post-editing must stay strictly layered.
- The article body is always the visual hero.
- Tools are low-intrusion and appear on demand.
- Style is expressed as writing actions, not as a settings wall.

## Colors

The palette is extremely light, neutral, and calm.

Use `bg-base`, `bg-warm`, and `bg-cool` to create a barely perceptible ambient field behind all spaces. Background movement should be atmospheric, never decorative.

Writing space supports three ambient palettes: `dawn`, `dusk`, and `night`. `dawn` uses a soft sky-blue upper field with pale warm paper near the lower edge. `dusk` shifts toward cream, peach, and beige. `night` uses muted moon-blue and graphite around the stage while keeping the writing paper warm and legible. These palettes are environmental states, not theme skins; they should never overpower the article.

Use `surface-0`, `surface-1`, and `surface-2` for layered planes with subtle tonal separation. Prefer tonal shifts to visible borders. `line-soft` and `line-faint` are for the weakest possible structural boundaries.

`accent-soft` and `accent-strong` are the only interaction accents. They should be used sparingly, mainly for focused actions, selected states, and moments where the interface needs a quiet center of gravity.

Avoid pure white, avoid sharp gray chrome, and avoid high-contrast outline systems.

## Typography

Typography must create a clear split between:
- UI language
- Editorial language
- Metadata language

UI language is set in Inter / PingFang SC and should feel quiet, stable, and unobtrusive.

Editorial language is set in Source Han Serif / Noto Serif and should carry the authored feeling of a reading surface rather than the neutrality of an app shell.

Metadata is smaller, lighter, and lower contrast. It should support orientation without competing with titles or body text.

Article titles and reading text should feel authored, not like app copy. Do not let section labels or controls overpower the article title hierarchy.

## Layout

Every screen must have a single focal object. Do not distribute attention evenly.

The structure of the product is:
- Home / Entry: enter a space or enter a work
- Writing Space: expression only
- Reading Space: reading only
- Post-Editing Space: auditing, suggestion, comparison, and adaptation only

Do not use average three-column layouts. Do not nest large cards inside large cards. Do not let search, style controls, review data, versions, and reading controls coexist in the same permanent frame.

Layout rules by space:
- Home should feel like a calm entry field with lightweight space selection and work discovery.
- Writing should center the writing canvas and keep all secondary tools peripheral or contextual.
- Reading should feel quieter than writing, with fewer visible controls and stronger text rhythm.
- Post-editing should preserve the source article at center and let review layers sit adjacent, never replacing the original.

## Elevation & Depth

Depth should feel atmospheric, not decorative.

Use very soft shadows, weak boundaries, and large low-contrast radii. Prefer tonal separation over visible borders. Floating layers must feel light and calm, as if they belong to the same field as the article.

New layers must visually read as adjacent support objects, not as heavy overlay systems. Search, reading settings, floating toolbars, and context menus should all inherit this same soft frosted depth language.

## Shapes

Rounded corners are generous but restrained.

Use larger radii for surfaces, smaller radii for secondary menus, and pill shapes for lightweight actions, segmented controls, and transient tools.

Avoid bulky or playful geometry. Shape should signal refinement and calm, not novelty.

## Components

### top-nav

Quiet floating segmented navigation. It should orient the user between spaces without becoming heavier than the page title or the current article.

### segmented-control

Used for lightweight mode and layer switching. Selected states should be clear but not loud. Motion should feel smooth and grounded.

### search-field

A soft entry point, not a typical form control. The placeholder, icon, and container should feel like a quiet invitation rather than a command surface.

### work-card

Must feel like a work entry, not a database record. Title leads. Secondary information stays light. The focused item may rise slightly, but should not become a dashboard tile.

### writing-canvas

The main stage. It should resemble a quiet editorial plane, not a web form. This is where the body keeps full visual authority.

### reading-surface

Quieter than `writing-canvas`. Fewer controls, more breathing room, stronger article typography, and a stronger sense of finished reading.

### editing-side-layer

A supporting analysis layer. It must never overpower the source article. Suggestions, platform adaptation, and version comparison should all appear as adjacent interpretation layers.

### floating-toolbar

Appears near selected content. Light, pill-shaped, short-lived, precise, and directly tied to the selection that created it.

### context-menu

Secondary action layer. It must stay connected to the source control and feel like a temporary extension of the current action, not like a system dropdown.

### action-pill

Used for lightweight writing actions such as:
- 更像我
- 克制一点
- 细节更具体
- 结尾留白

It should feel like a writing gesture, not a configuration primitive.

### primary-button

Reserved for the most important action within a local context. It should use the accent color sparingly and never turn the interface into a call-to-action heavy product.

### secondary-button

Low-emphasis supporting action. It should stay embedded within the page field and never look like a default platform button.

### writing-ambient-field

The environmental color field behind the writing space. It may change by system time or user choice, but it must stay behind the article and never become a decorative wallpaper.

## Do's and Don'ts

### Do

- Make the article the first thing the eye sees.
- Let tools appear only when needed.
- Use soft depth and weak boundaries.
- Build different moods for writing, reading, and post-editing.
- Preserve the source object during transitions.
- Let new states grow from the previous state instead of replacing it.
- Make reading settings and editing layers feel like auxiliary fields rather than settings pages.

### Don't

- Build a SaaS dashboard.
- Keep all tools visible at once.
- Use default form controls as the visual language.
- Turn style controls into a settings panel.
- Make reading mode feel like a disabled editor.
- Replace source content with side panels.
- Use abrupt page switches without context continuity.
- Stack large white rounded boxes as the dominant page structure.
- Use a backend-style three-column average layout.
- Rely on simple fade in/out without preserving state relationships.
