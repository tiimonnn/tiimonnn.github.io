# SPEC: Timon's personal website

Status: specification only. The website is not built yet.

## 1. Goal and audience

A relaxed one-page personal website that introduces Timon to friends, peers and the public. It shows who Timon is and what Timon likes. It is not a portfolio, CV or blog.

## 2. Content

All text exists in German (DE) and English (EN). Wording is a proposal and can be changed.

### Hero
- Name: **Timon**
- Tagline
  - DE: Chill, ruhig und für fast alles zu haben.
  - EN: Calm, easygoing and up for almost anything.

### About me
- DE: Ich bin Timon. Ich bin ziemlich chill und ruhig und für fast alles offen.
- EN: I'm Timon. I'm pretty chill and calm and open to almost anything.

### Interests / what I do
Three cards, one per interest:

| DE     | EN     |
|--------|--------|
| Sport  | Sports |
| Zocken | Gaming |
| Kochen | Cooking |

### Footer
- "© Timon" and a back-to-top link.
- Must not contain email, phone number, address or social media links.

## 3. Design

- **Look:** dark and techy. Near-black background, one neon accent colour (green or cyan), monospace headings (system monospace font stack), system sans-serif body text.
- **Themes:** dark by default. A light theme uses the same CSS custom properties. A toggle in the nav switches themes. The initial theme follows `prefers-color-scheme`; the choice is saved in `localStorage`.
- **Navigation:** sticky top nav with links to Hero, About and Interests, smooth scrolling, and highlighting of the current section. The nav also holds the theme toggle and the DE/EN switch.
- **Animations:** subtle fade/slide-in of sections on scroll and a typing cursor effect on the hero tagline. All motion is disabled under `prefers-reduced-motion: reduce`.
- **Responsive:** mobile first, works from 360 px width up. No horizontal scrolling.
- **Accessibility:** sufficient colour contrast in both themes, visible focus states, semantic HTML (`header`, `nav`, `main`, `section`, `footer`), buttons with labels, `lang` attribute kept in sync with the chosen language.

## 4. Technical approach

- Plain HTML, CSS and JavaScript, all in the repository root:
  - `index.html` (start page)
  - `style.css`
  - `script.js`
- No frameworks, no build step, no package manager. Works on GitHub Pages as is.
- No external dependencies: no CDN scripts, no web fonts, no external images.
- No analytics, tracking or cookies. `localStorage` is used only for the theme and language choice.
- All links and images use relative paths (project rule in `CLAUDE.md`).
- **Language switch:** translatable elements carry `data-de` and `data-en` attributes (or read from a small dictionary in `script.js`). Default language comes from `navigator.language`, with German as fallback. The choice is saved in `localStorage` and `<html lang>` is updated.
- **Smooth scroll:** CSS `scroll-behavior: smooth`.
- **Active nav link:** `IntersectionObserver`.
- Everything must still render readable content if JavaScript is disabled (default language shown, dark theme).

## 5. Out of scope

Contact form or contact details, blog, projects, CV, backend, analytics, comments, cookie banner.

## 6. Acceptance checklist

- [ ] `index.html` opens correctly by double-clicking it (no server needed).
- [ ] DE/EN switch changes all visible text and persists after reload.
- [ ] Light/dark toggle works and persists after reload.
- [ ] No network requests to other origins.
- [ ] No personal contact details anywhere.
- [ ] Usable at 360 px width.
- [ ] Animations are off with `prefers-reduced-motion`.
- [ ] Nav highlights the current section and scrolls smoothly.

## 7. Open items

- Confirm tagline and About wording.
- Pick the exact accent colour.
- Optional later additions (not part of this spec): photo, more interests, more sections.
