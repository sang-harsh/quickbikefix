---
name: styling-guide
description: QuickBikeFix design system - colors, fonts, spacing, and component patterns
---

# QuickBikeFix Styling & Color Guide

## Color Tokens (CSS variables in index.css)

### Dark Theme (default)
| Token | Value | Usage |
|-------|-------|-------|
| --accent | #00e5ff (cyan) | Primary accent, links, borders |
| --accent-rgb | 0, 229, 255 | For rgba() usage |
| --accent2 | #7c3aed (purple) | Secondary accent |
| --accent2-bg | rgba(124, 58, 237, 0.1) | Secondary accent background |
| --bg | #06090f | Page background |
| --bg-card | #0d1525 | Card background |
| --bg-elevated | #121e35 | Elevated surfaces |
| --bg-footer | #040710 | Footer background |
| --bg-card-alpha | rgba(13, 21, 37, 0.8) | Transparent card bg |
| --bg-card-alpha-hover | rgba(13, 21, 37, 0.95) | Hover transparent card bg |
| --border | rgba(0, 229, 255, 0.12) | Default border |
| --border-faint | rgba(0, 229, 255, 0.08) | Faint border |
| --border-subtle | rgba(0, 229, 255, 0.1) | Subtle border |
| --border-input | rgba(0, 229, 255, 0.15) | Input border |
| --border-hover | rgba(0, 229, 255, 0.35) | Hover border |
| --accent-bg | rgba(0, 229, 255, 0.07) | Accent background |
| --accent-border | rgba(0, 229, 255, 0.4) | Accent border |
| --accent-muted | rgba(0, 229, 255, 0.6) | Muted accent |
| --social-bg | rgba(0, 229, 255, 0.06) | Social icon bg |
| --code-bg | #0a1220 | Code block bg |
| --text | #7e8fa8 | Body text |
| --text-h | #dde6f0 | Headings |
| --shadow | rgba(0,0,0,0.5) 0 10px 15px -3px, rgba(0,0,0,0.3) 0 4px 6px -2px | Card shadow |
| --glow-cyan | 0 0 20px rgba(0,229,255,0.25) | Cyan glow effect |
| --glow-purple | 0 0 20px rgba(124,58,237,0.3) | Purple glow effect |
| --step-num-color | #06090f | Step number text |
| --hero-cta-color | #06090f | Hero CTA button text |
| --brand-gradient | linear-gradient(135deg, #00e5ff 0%, #7c3aed 100%) | Logo, decorative |
| --logo-gradient | linear-gradient(135deg, #00e5ff, #7c3aed) | Logo gradient |
| --hero-cta-gradient | linear-gradient(135deg, #00e5ff, #0080ff) | Hero CTA gradient |

### Light Theme ([data-theme="light"])
| Token | Value | Usage |
|-------|-------|-------|
| --accent | #e85d04 (orange) | Primary accent |
| --accent-rgb | 232, 93, 4 | For rgba() usage |
| --accent2 | #1e3a5f (navy) | Secondary accent |
| --accent2-bg | rgba(30, 58, 95, 0.1) | Secondary accent background |
| --bg | #f2ede5 | Page background |
| --bg-card | #e8e2d8 | Card background |
| --bg-elevated | #ddd7cc | Elevated surfaces |
| --bg-footer | #d5cfc3 | Footer background |
| --bg-card-alpha | rgba(220, 213, 200, 0.85) | Transparent card bg |
| --bg-card-alpha-hover | rgba(208, 200, 185, 0.95) | Hover transparent card bg |
| --border | rgba(110, 80, 40, 0.18) | Default border |
| --border-faint | rgba(110, 80, 40, 0.08) | Faint border |
| --border-subtle | rgba(110, 80, 40, 0.1) | Subtle border |
| --border-input | rgba(110, 80, 40, 0.22) | Input border |
| --border-hover | rgba(110, 80, 40, 0.38) | Hover border |
| --accent-bg | rgba(232, 93, 4, 0.08) | Accent background |
| --accent-border | rgba(232, 93, 4, 0.4) | Accent border |
| --accent-muted | rgba(232, 93, 4, 0.6) | Muted accent |
| --social-bg | rgba(232, 93, 4, 0.06) | Social icon bg |
| --code-bg | #ddd7cc | Code block bg |
| --text | #6b5c48 | Body text |
| --text-h | #1e1408 | Headings |
| --shadow | rgba(110,80,40,0.14) 0 10px 15px -3px, rgba(110,80,40,0.08) 0 4px 6px -2px | Card shadow |
| --glow-cyan | 0 0 20px rgba(232, 93, 4, 0.2) | Orange glow effect |
| --glow-purple | 0 0 20px rgba(30, 58, 95, 0.25) | Navy glow effect |
| --step-num-color | #fff | Step number text |
| --hero-cta-color | #fff | Hero CTA button text |
| --brand-gradient | linear-gradient(135deg, #e85d04 0%, #1e3a5f 100%) | Logo, decorative |
| --logo-gradient | linear-gradient(135deg, #e85d04, #1e3a5f) | Logo gradient |
| --hero-cta-gradient | linear-gradient(135deg, #e85d04, #b84400) | Hero CTA gradient |

### Accent Tint Scale
`--accent-tint-{3,4,5,6,7,8,10,12,20,30,40}` - opacity variants of accent color
- Dark: cyan-based `rgba(0, 229, 255, N)`
- Light: orange-based `rgba(232, 93, 4, N)`

## Typography
- **Headings**: `'Poppins', 'Segoe UI', system-ui, Roboto, sans-serif` (--heading)
- **Body**: `'Segoe UI', system-ui, Roboto, sans-serif` (--sans)
- **Mono**: `ui-monospace, Consolas, monospace` (--mono)
- Base font: 18px / 145% (16px tablet, 14px mobile)

## Section Titles
All section h2 titles use `.section-title` class (index.css):
- Poppins 700
- Bordered box with accent glow and gradient backdrop
- Responsive padding at 1024px and 480px breakpoints

## Breakpoints
- Desktop: > 1024px
- Tablet: <= 1024px
- Mobile: <= 480px

## Component Patterns
- Cards: `var(--bg-card)` bg, `var(--border)` border, `var(--shadow)` shadow
- Hover: `var(--border-hover)` border, `var(--bg-card-alpha-hover)` bg
- Buttons: accent gradient bg, dark text (dark mode) / white text (light mode)
- Inputs: `var(--border-input)` border, `var(--bg-card)` bg
