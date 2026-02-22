---
phase: 1
plan: 4
wave: 2
---

# Plan 1.4: Design System & Component Library

## Objective
Create the GymPulse visual identity and a comprehensive, reusable component library. Every subsequent phase builds on these components — this is the UI foundation.

## Context
- .gsd/SPEC.md (Design Direction — calm blue/green, motivating, Inter font)
- .gsd/DECISIONS.md (ADR-009 Full Component Library, ADR-010 Landing Page)

## Tasks

<task type="auto">
  <name>Create design system tokens and global styles</name>
  <files>
    client/src/styles/variables.css
    client/src/styles/reset.css
    client/src/styles/global.css
    client/src/styles/animations.css
    client/src/styles/utilities.css
    client/index.html (add Google Font)
  </files>
  <action>
    1. Add Inter font to index.html via Google Fonts CDN link

    2. Create client/src/styles/variables.css — CSS custom properties:
       **Color Palette (calm blue/green):**
       - --color-primary-50 through --color-primary-900 (blue-teal spectrum)
       - --color-secondary-50 through --color-secondary-900 (green-emerald spectrum)
       - --color-accent: vibrant teal for CTAs
       - --color-success, --color-warning, --color-error, --color-info
       - --color-bg-primary: #0f1724 (dark navy)
       - --color-bg-secondary: #1a2332 (slightly lighter)
       - --color-bg-card: #1e293b (card surfaces)
       - --color-bg-elevated: #243044 (modals, dropdowns)
       - --color-text-primary: #f1f5f9
       - --color-text-secondary: #94a3b8
       - --color-text-muted: #64748b
       - --color-border: #334155

       **Typography:**
       - --font-family: 'Inter', system-ui, sans-serif
       - --font-size-xs through --font-size-3xl (scale: 0.75rem to 2rem)
       - --font-weight-normal: 400, --font-weight-medium: 500, --font-weight-semibold: 600, --font-weight-bold: 700
       - --line-height-tight: 1.25, --line-height-normal: 1.5, --line-height-relaxed: 1.75

       **Spacing:**
       - --space-1 through --space-16 (4px to 64px scale)

       **Border Radius:**
       - --radius-sm: 6px, --radius-md: 8px, --radius-lg: 12px, --radius-xl: 16px, --radius-full: 9999px

       **Shadows:**
       - --shadow-sm, --shadow-md, --shadow-lg, --shadow-xl (with blue-tinted shadows for dark theme)

       **Transitions:**
       - --transition-fast: 150ms ease, --transition-base: 250ms ease, --transition-slow: 350ms ease

    3. Create client/src/styles/reset.css — Modern CSS reset (box-sizing, margin reset, etc.)

    4. Create client/src/styles/global.css:
       - Import variables.css, reset.css, animations.css
       - Body defaults: bg-primary, text-primary, Inter font
       - Scrollbar styling (thin, themed)
       - Selection color (accent)
       - Base link styles

    5. Create client/src/styles/animations.css:
       - @keyframes fadeIn, fadeInUp, fadeInDown, slideInLeft, slideInRight
       - @keyframes pulse, spin, shimmer (for loading states)
       - @keyframes scaleIn (for modals)
       - Utility classes: .animate-fade-in, .animate-slide-up, etc.

    6. Create client/src/styles/utilities.css:
       - Text alignment, flex utilities, spacing helpers
       - .sr-only (screen reader only)
       - .truncate, .line-clamp-2, .line-clamp-3

    - This is a DARK THEME by default — fits the "motivating gym" aesthetic
    - Colors should feel premium, not generic
  </action>
  <verify>Import global.css in main.jsx, run dev server — page should show dark bg with correct font</verify>
  <done>Complete CSS variable system with colors, typography, spacing, shadows, animations. Dark theme applied globally.</done>
</task>

<task type="auto">
  <name>Build reusable UI component library</name>
  <files>
    client/src/components/ui/Button.jsx
    client/src/components/ui/Button.css
    client/src/components/ui/Input.jsx
    client/src/components/ui/Input.css
    client/src/components/ui/Card.jsx
    client/src/components/ui/Card.css
    client/src/components/ui/Modal.jsx
    client/src/components/ui/Modal.css
    client/src/components/ui/Badge.jsx
    client/src/components/ui/Badge.css
    client/src/components/ui/Avatar.jsx
    client/src/components/ui/Avatar.css
    client/src/components/ui/Table.jsx
    client/src/components/ui/Table.css
    client/src/components/ui/Spinner.jsx
    client/src/components/ui/Spinner.css
    client/src/components/ui/Toast.jsx
    client/src/components/ui/Toast.css
    client/src/components/ui/EmptyState.jsx
    client/src/components/ui/EmptyState.css
    client/src/components/ui/index.js
  </files>
  <action>
    Create each component using CSS custom properties from the design system:

    **Button** — variants: primary, secondary, outline, ghost, danger. Sizes: sm, md, lg. States: loading (spinner), disabled. Hover animations.

    **Input** — types: text, email, password, number, textarea, select. Label, helper text, error state. Icon support (left/right). Focus ring animation.

    **Card** — variants: default, elevated, outlined, glass (glassmorphism). Header, body, footer sections. Hover lift animation.

    **Modal** — overlay + centered content. Sizes: sm, md, lg. Close button. Animate in (scaleIn). Portal-based rendering. Click-outside-to-close.

    **Badge** — variants: success, warning, error, info, neutral. Sizes: sm, md. Pill shape.

    **Avatar** — sizes: sm (32px), md (48px), lg (64px). Image or initials fallback. Online status dot.

    **Table** — responsive wrapper, styled header/rows, hover highlight, striped option. Empty state support.

    **Spinner** — sizes: sm, md, lg. Full-page overlay option. Use CSS animation.

    **Toast** — notification toasts. Types: success, error, warning, info. Auto-dismiss. Position: top-right. Stack multiple. Animate in/out.

    **EmptyState** — icon + title + description + optional CTA button. Used when lists are empty.

    **index.js** — barrel export all components.

    Design principles:
    - All components use CSS custom properties (not hardcoded colors)
    - All interactive elements have smooth transitions
    - All components accept className prop for overrides
    - Accessibility: proper aria attributes, keyboard navigation
    - Each component has its own CSS file (co-located)
  </action>
  <verify>Create a temporary test page that renders each component — visually verify all variants render correctly</verify>
  <done>10 reusable UI components with variants, sizes, states, animations. All use design system tokens. Barrel export from index.js.</done>
</task>

## Success Criteria
- [ ] CSS custom properties define the complete GymPulse visual language
- [ ] Dark theme applied globally with calm blue/green palette
- [ ] Inter font loaded and applied
- [ ] 10 UI components built with all variants
- [ ] All components use design system tokens (no hardcoded values)
- [ ] Smooth hover/focus/active animations on interactive elements
- [ ] Components are accessible (aria, keyboard nav)
- [ ] Barrel export from components/ui/index.js
