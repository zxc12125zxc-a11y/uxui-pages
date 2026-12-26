# Design System — ยูเอ็กซ์ยูไอ Pages

Generated via `nextlevelbuilder/ui-ux-pro-max-skill` (`search.py --design-system`).

## Style Direction
- **Style**: Minimalism & Swiss Style (Editorial Reading Variant)
- **Modes**: Warm Paper (default), Pure Light, Dark Ink
- **Measure**: `66ch` max width for long-form prose
- **Spacing**: 8px baseline grid with generous breathing room

## Color Tokens

| Token | Warm Paper (Default) | Pure Light | Dark Ink |
| --- | --- | --- | --- |
| `--bg` | `#FFFBEB` | `#FFFFFF` | `#0F172A` |
| `--surface` | `#FFFFFF` | `#F8FAFC` | `#1E293B` |
| `--surface-muted` | `#FCF6F0` | `#F1F5F9` | `#172033` |
| `--ink` | `#0F172A` | `#0F172A` | `#F8FAFC` |
| `--ink-muted` | `#475569` | `#475569` | `#CBD5E1` |
| `--border` | `#EBDCCB` | `#E2E8F0` | `#334155` |
| `--primary` | `#D97706` | `#B45309` | `#F59E0B` |
| `--accent` | `#2563EB` | `#2563EB` | `#60A5FA` |

## Typography
- **Display Serif**: `Playfair Display` (editorial titles, drop quote accents)
- **Thai & UI Sans**: `IBM Plex Sans Thai`, `Inter`, sans-serif
- **Code & Metadata**: `JetBrains Mono`, monospace

## Pre-Delivery Checklist (UI UX Pro Max)
- [x] SVG icons only (no emoji as UI icons)
- [x] `cursor: pointer` on all interactive controls
- [x] Smooth hover/state transitions (`150–250ms`)
- [x] Minimum `4.5:1` text contrast in every reading mode
- [x] Visible `:focus-visible` outlines for keyboard navigation
- [x] `prefers-reduced-motion` respected
- [x] Responsive breakpoints: `375px`, `768px`, `1024px`, `1440px`
