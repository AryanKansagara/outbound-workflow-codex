# Conifer Frontend — Complete Design Specification

This document describes the frontend currently implemented in `src/main.tsx` and `src/styles.css`. It is both a visual reference and an implementation guide for reproducing or extending the interface.

## 1. Product direction

Conifer is presented as a private, local AI runtime. The interface should feel like a refined developer tool rather than a conventional SaaS landing page.

Core qualities:

- Warm, dark, and technical rather than blue-black or corporate.
- Monospace-forward typography with short, declarative writing.
- Terminal conventions used as visual texture: lowercase labels, status lines, ASCII art, tabular data, and colon-delimited metadata.
- Restrained surfaces with hairline borders and minimal shadows.
- Amber is the only attention color; green is reserved for healthy status.
- Spacious editorial composition around dense technical components.
- Progressive disclosure keeps the default UI calm while allowing technical detail on demand.

## 2. Design tokens

### Dark theme

```css
:root {
  color-scheme: dark;

  --bg: #16130e;
  --surface: #1f1b14;
  --inset: #100d09;

  --border: #332c21;
  --border-strong: #473d2d;

  --text: #ede6d6;
  --muted: #a79b84;
  --dim: #6e6553;

  --accent: #e0a155;
  --accent-hover: #ebb268;
  --accent-muted: #7a5a30;
  --on-accent: #16130e;
  --positive: #8fb56b;
}
```

### Light theme

The light theme is warm paper, not pure white.

```css
:root[data-theme="light"] {
  color-scheme: light;

  --bg: #f6f1e6;
  --surface: #fbf7ee;
  --inset: #ece5d6;

  --border: #ded4c0;
  --border-strong: #c8bba0;

  --text: #16130e;
  --muted: #5e5647;
  --dim: #938974;

  --accent: #b87322;
  --accent-hover: #a2631a;
  --accent-muted: #e4c99c;
  --on-accent: #fbf7ee;
  --positive: #5e7f3c;
}
```

### Color roles

| Role | Usage |
|---|---|
| `--bg` | Page canvas and dominant background |
| `--surface` | Scorecards, download panel, mobile navigation |
| `--inset` | Terminal and code-like wells |
| `--border` | Most dividers, cards, rows, and section boundaries |
| `--border-strong` | Interactive controls and secondary buttons |
| `--text` | Headlines and primary information |
| `--muted` | Body copy and secondary information |
| `--dim` | Labels, metadata, inactive controls, and decorations |
| `--accent` | Primary actions, brand mark, ASCII tree, and active links |
| `--positive` | Online and ready states only |

Do not introduce extra semantic colors unless the product gains a genuine warning or error state. Avoid large amber backgrounds outside primary buttons.

## 3. Typography

### Families

```css
--mono: "IBM Plex Mono", ui-monospace, monospace;
--sans: "DM Sans", ui-sans-serif, system-ui, sans-serif;
```

The fonts are loaded from Google Fonts at weights 400, 500, and 600. System fallbacks must remain available.

### Usage

- `IBM Plex Mono`: navigation, brand, headings, labels, buttons, terminal text, model data, metadata, footer, and technical surfaces.
- `DM Sans`: body copy and explanatory prose.
- Hero heading: `clamp(3rem, 6vw, 5.15rem)`, weight 500, line-height `.99`, letter-spacing `-.065em`.
- Section headings: `clamp(2rem, 4vw, 3.2rem)`, weight 500, line-height `1.15`, letter-spacing `-.045em`.
- Lead paragraph: `18px`, line-height `1.75`.
- Interface labels: `10–11px`, monospace, low contrast.
- Model numerals use tabular alignment.

### Copy conventions

- Navigation, labels, features, and metadata use lowercase.
- Main headlines use sentence case and remain short.
- Section tags use numbered or dot-delimited forms: `01 · the engine`.
- Status text uses `noun: value`: `status: ready`.
- Product claims are declarative: “Your computer. Now thinking.”
- Avoid exclamation marks, hype language, and vague enterprise terminology.

## 4. Layout system

### Page frame

- Maximum content width: `1240px`.
- Desktop horizontal padding: `36px`.
- Tablet and mobile horizontal padding: `22px`.
- Major sections generally use `118px` vertical padding.
- The navigation and footer use full content width with hairline top or bottom rules.

### Page sequence

```text
navigation
└── hero
    ├── product message and calls to action
    └── local runtime terminal
decorative divider
engine features
model library
principles manifesto
download callout
footer
```

The first viewport is product-led. It should immediately communicate local AI, privacy, and technical performance.

## 5. Navigation

Desktop navigation is `88px` tall with a bottom border.

Contents:

- Left: triangular amber brand marker and `conifer` wordmark.
- Right: anchor links for `engine`, `models`, and `principles`.
- Final control: square theme toggle using sun/moon characters.

Links are muted by default and become amber on hover. The navigation uses `13px` monospace text.

At widths below `620px`:

- Navigation height becomes `70px`.
- Desktop links are replaced by a `menu: open` button.
- The expanded menu appears below the bar as a bordered surface.
- The trigger exposes `aria-expanded` and references the menu using `aria-controls`.

## 6. Hero

Desktop hero:

- Minimum height: `690px`.
- Two-column grid: approximately `51.5% / 48.5%` before the gap.
- Column gap: `9%`.
- Vertical padding: `84px`.

### Hero copy

Order:

1. Green status dot and `private intelligence: online` label.
2. Headline: `Your computer.` / `Now thinking.`
3. Product explanation capped around `570px`.
4. Primary and secondary calls to action.
5. Small compatibility metadata.

The hero headline is intentionally compact and visually dense. The supporting text provides the breathing room.

### Buttons

Shared button properties:

- `13px` medium monospace.
- `11px 16px` padding.
- `4px` radius.
- Border-based shape.
- Inline directional symbol aligned opposite the label.
- Hover moves upward by `1px`.

Primary buttons use an amber background with dark text. Secondary buttons remain transparent and acquire amber text on hover.

### Terminal panel

The terminal is a decorative product visualization, not an actual command input.

- Inset background and subtle warm shadow.
- `8px` corner radius.
- Top bar with `conifer://local` and dim window indicators.
- Amber ASCII conifer centered in a `300px` minimum-height area.
- Bottom status log with aligned labels and values.
- Green `status: ready` line with a blinking block cursor.

The terminal receives an accessible descriptive label while the decorative ASCII art itself is hidden from assistive technology.

On narrow mobile screens below `620px`, the terminal is hidden so the headline and calls to action dominate the viewport.

## 7. Decorative divider

The divider between the hero and product content uses:

```text
· + · ✦ · + ·
```

It is centered, dim, monospace, and widely letter-spaced. It should remain decorative and have `aria-hidden="true"`.

## 8. Engine features

The section begins with:

- `01 · the engine`
- `Built for the machine in front of you.`
- A short explanation of hardware-aware model selection.

The feature area is one bordered container divided into three equal columns. It is not a collection of floating cards.

Each feature contains:

- A top-right bracketed index.
- One amber typographic symbol.
- Lowercase monospace heading.
- Short sans-serif description.
- Bottom-aligned technical status line.

Features:

| Feature | Symbol | Status |
|---|---:|---|
| hardware-native | `⌁` | `acceleration: metal` |
| private by default | `◈` | `network calls: 0` |
| quietly fast | `↯` | `first token: 184ms` |

Cards have a minimum height of `330px`. Dividers become horizontal and cards stack at widths below `900px`.

## 9. Model library

The model section uses an asymmetric two-column composition:

- Left: compact section introduction.
- Right: data-dense scorecard.

### Scorecard structure

1. System summary row.
2. `nerd+` progressive-disclosure control.
3. Column header.
4. Model rows.
5. Footer link.

The scorecard uses the raised surface color, `8px` radius, and `11px` monospace text.

Desktop model columns:

```css
grid-template-columns: 1.55fr 1fr .8fr .8fr .75fr;
```

Columns are model, type, speed, memory, and local status. The `ready` state is green; the download state uses normal secondary text.

### Nerd+ interaction

`nerd+ off` is the default state. Activating it:

- Changes the control text to `nerd+ on`.
- Applies the active amber treatment.
- Reveals one technical line beneath every model:

```text
context: 32k · quant: q4_k_m · backend: metal · thermal profile: balanced
```

The control is a real button and communicates its state through `aria-pressed`.

### Mobile behavior

Below `620px`:

- The table header is hidden.
- Model rows become a two-column layout.
- Less important speed and memory fields are removed from view.
- Technical Nerd+ detail spans the full row.

## 10. Principles manifesto

This section is separated by a top hairline and uses a two-column editorial layout.

Left:

`Intelligence should be personal infrastructure.`

Right:

Three numbered principles separated by horizontal rules:

1. Private enough for unfinished thoughts.
2. Fast enough to disappear into the work.
3. Yours enough to run without permission.

The section collapses into one column below `900px`.

## 11. Download callout

The final call to action is a raised, bordered panel rather than a full-width accent band.

Content:

- Label: `download · conifer`.
- Heading: `Grow your own.`
- Supporting line: `Free while in preview. No account required.`
- Amber download button with secondary file metadata.

Desktop padding is `54px`; responsive padding is `34px`. On mobile, content and button stack and the button fills the available width.

## 12. Footer

The footer is at least `180px` high and separated by a top border.

Desktop columns:

1. Brand.
2. Product phrase.
3. Links.
4. Copyright.

All footer copy uses `10px` dim monospace. Links become amber on hover. The grid reduces to two columns on tablet and one column on mobile.

## 13. Motion and interaction

Motion must remain mechanical and restrained.

- Standard button transition: approximately `160ms ease`.
- Button hover: border/color change and `translateY(-1px)`.
- Terminal cursor: one-second step animation.
- Anchor navigation uses smooth scrolling.
- Theme switching occurs immediately without ornamental animation.

When `prefers-reduced-motion: reduce` is active:

- Smooth scrolling is removed.
- Button transitions are removed.
- Cursor blinking is disabled.

## 14. Responsive breakpoints

### Below 900px

- Hero becomes one column.
- Terminal remains visible but is capped at `600px` wide.
- Feature cards stack.
- Model and manifesto layouts become one column.
- Footer becomes two columns.

### Below 620px

- Mobile menu replaces desktop navigation.
- Hero heading scales up to the available viewport using `clamp()`.
- Hero terminal is hidden.
- Calls to action stack.
- Major section padding reduces to `82px`.
- Model table becomes a simplified two-column list.
- Download callout stacks vertically.
- Footer becomes one column.

No horizontal scrolling should be required at supported viewport widths.

## 15. Accessibility requirements

- Use semantic `nav`, `main`, `section`, `article`, `footer`, and heading elements.
- Every major section must have an associated heading through `aria-labelledby`.
- Menu and Nerd+ interactions must use native buttons.
- Toggle states must expose `aria-expanded` or `aria-pressed` as appropriate.
- Decorative art and dividers must not generate assistive-technology noise.
- Maintain readable contrast in both themes.
- Do not remove visible keyboard focus indicators without supplying a stronger replacement.
- Preserve reduced-motion handling.
- Links must have meaningful text; directional glyphs supplement but never replace labels.

## 16. Implementation boundaries

This is a frontend concept. Current interactions are intentionally local:

- Navigation links scroll to page sections.
- The theme control changes the page theme for the active session.
- The mobile menu opens and closes locally.
- Nerd+ reveals additional mock technical details.
- Download, model library, GitHub, and documentation destinations are placeholders.
- No authentication, analytics, backend, model download, billing, or persistence is implemented.

Any future backend behavior should preserve the current presentation while adding clear loading, success, empty, offline, and error states.

## 17. Extension rules

When adding new UI:

1. Reuse the existing color variables and two font families.
2. Prefer borders and spacing over drop shadows.
3. Use no more than one primary amber action in a visual group.
4. Keep technical metadata monospace and body explanation sans-serif.
5. Use small radii: `4px` for controls and `8px` for major surfaces.
6. Keep labels lowercase and status text colon-delimited.
7. Add density through progressive disclosure rather than showing everything initially.
8. Test both themes and both responsive breakpoints.
9. Treat accessibility and reduced motion as part of the component contract.
10. Keep the visual tone quiet: every decorative element must reinforce the local-computing story.

## 18. Current source map

| Concern | Source |
|---|---|
| Page content and interactions | `src/main.tsx` |
| Tokens, components, layout, and responsive rules | `src/styles.css` |
| Metadata and browser theme color | `index.html` |
| End-to-end interaction coverage | `tests/e2e/dashboard.spec.ts` |

