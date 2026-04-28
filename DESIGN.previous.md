---
version: alpha
name: Private Writing Space
description: Baseline design system draft for a desktop-first private writing, reading, and post-editing product.
colors:
  primary: "#2E2924"
  secondary: "#7F766C"
  tertiary: "#5F5147"
  neutral: "#F4F2EE"
  background-cool: "#F8FAFC"
  background-warm: "#ECE6DE"
  surface: "#FFFFFF"
  surface-soft: "#F8F5F0"
  surface-frost: "#F6F8FA"
  line-soft: "#E7E1D8"
  line-muted: "#D9D1C7"
  shadow-tint: "#B8AEA1"
  on-dark: "#FFFDF8"
typography:
  page-title:
    fontFamily: SF Pro Display
    fontSize: 3.25rem
    fontWeight: 610
    lineHeight: 1.06
    letterSpacing: -0.035em
  space-title:
    fontFamily: SF Pro Display
    fontSize: 1.875rem
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em
  section-title:
    fontFamily: SF Pro Display
    fontSize: 1.5rem
    fontWeight: 600
    lineHeight: 1.16
    letterSpacing: -0.018em
  body-ui:
    fontFamily: SF Pro Text
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0em
  body-reading:
    fontFamily: Iowan Old Style
    fontSize: 1.3125rem
    fontWeight: 420
    lineHeight: 2.02
    letterSpacing: 0em
  title-reading:
    fontFamily: Iowan Old Style
    fontSize: 3rem
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.03em
  label-caps:
    fontFamily: SF Pro Text
    fontSize: 0.6875rem
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.16em
  meta-sm:
    fontFamily: SF Pro Text
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0.04em
rounded:
  sm: 18px
  md: 22px
  lg: 28px
  xl: 36px
  pill: 999px
spacing:
  xs: 8px
  sm: 12px
  md: 16px
  lg: 22px
  xl: 32px
  xxl: 44px
components:
  top-nav:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.body-ui}"
    rounded: "{rounded.pill}"
    padding: 8px
    height: 52px
  segmented-control:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.secondary}"
    typography: "{typography.meta-sm}"
    rounded: "{rounded.pill}"
    padding: 8px
    height: 48px
  search-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.body-ui}"
    rounded: "{rounded.md}"
    padding: 18px
    height: 58px
  work-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.body-ui}"
    rounded: "{rounded.md}"
    padding: 20px
  writing-canvas:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.body-reading}"
    rounded: "{rounded.xl}"
    padding: 44px
  reading-surface:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.primary}"
    typography: "{typography.body-reading}"
    rounded: "{rounded.xl}"
    padding: 44px
  editing-side-layer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.body-ui}"
    rounded: "{rounded.lg}"
    padding: 18px
  floating-toolbar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.meta-sm}"
    rounded: "{rounded.pill}"
    padding: 8px
    height: 50px
  context-menu:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.body-ui}"
    rounded: "{rounded.md}"
    padding: 12px
  action-pill:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.accent-soft}"
    typography: "{typography.meta-sm}"
    rounded: "{rounded.pill}"
    padding: 14px
    height: 36px
  primary-button:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-ui}"
    rounded: "{rounded.pill}"
    padding: 18px
    height: 46px
  secondary-button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.body-ui}"
    rounded: "{rounded.pill}"
    padding: 16px
    height: 46px
---

## Overview

Private Writing Space is a quiet desktop product for entering, reading, and refining long-form text. It is not a dashboard, not an AI admin console, and not a multi-panel management tool.

The product is divided into three strict spaces:
- Writing Space is for expression only.
- Reading Space is for immersion only.
- Post-Editing Space is for review, comparison, calibration, and adaptation only.

Every interaction must preserve the current article as the semantic anchor. New UI states appear around the active text object instead of replacing it.

## Colors

The palette uses pale neutrals and a restrained brown-ink accent. Backgrounds stay calm and slightly atmospheric. Surfaces should feel softly frosted, never bright white and never glossy.

## Typography

Typography must separate product chrome from authored text. UI text uses SF Pro. Reading and writing text use a serif family to create a stronger editorial feeling.

## Layout

The layout prioritizes a single main object per screen. Home centers entry and work discovery. Writing centers the canvas. Reading centers the article. Post-editing centers the source text and lets assistance sit beside it.

## Elevation & Depth

Depth is expressed with low-contrast surfaces, large soft shadows, and weak boundaries. Surfaces should float gently inside the page field.

## Shapes

Rounded corners are generous but restrained. Pills are used for actions, toggles, and compact status. Large containers should feel shaped, not cartoonish.

## Components

Components should read as quiet editorial instruments rather than productivity widgets. Search, segmented controls, floating toolbars, and work cards all stay light and calm.

## Do's and Don'ts

Do keep the article as the main object.
Do let new states grow from the current context.
Do separate writing, reading, and post-editing.

Don't use dashboard stacking.
Don't let default form controls define the interface.
Don't turn style controls into a parameter wall.
