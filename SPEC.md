# Specification — ยูเอ็กซ์ยูไอ Pages (Reading Page)

## Goal
Build a calm, distraction-free, editorial **Reading Page** in Thai (with clean English technical terms) that applies all four GitHub agent skills featured in the Readme 1st video (`STAR4`):

1. **UI UX Pro Max** (`nextlevelbuilder/ui-ux-pro-max-skill`) — Design system generation first (colors, typography, spacing, accessibility) via `search.py`.
2. **gstack** (`garrytan/gstack`) — Challenge assumptions, document caveats before adopting tools, and verify the finished page in a real browser.
3. **agent-skills** (`addyosmani/agent-skills`) — Follow a disciplined workflow: spec → design → build → verify → ship.
4. **Archify** (`tt-a1i/archify`) — Include an interactive, clickable architecture/workflow diagram inside the article.

## Acceptance Criteria
- [x] Optimal reading measure (`60–68ch`) with generous vertical rhythm and clear typographic hierarchy.
- [x] Reading controls: Light / Warm Paper / Dark Ink theme switcher, font size adjustment (small / medium / large), and reading progress bar.
- [x] Sticky Table of Contents (TOC) on desktop with scroll-spy highlighting; collapsible/accessible outline on mobile.
- [x] Interactive Archify-inspired 4-skill workflow diagram where clicking any node reveals its repository details, role, and practical usage tip.
- [x] Authentic editorial hero illustration (no placeholder boxes).
- [x] Keyboard-accessible interactive controls, visible focus states, WCAG AA contrast (`>= 4.5:1`), `prefers-reduced-motion` support.
- [x] Responsive across 375px mobile, 768px tablet, 1024px laptop, and 1440px desktop.
- [x] Verified live via real browser inspection before pushing to GitHub.
