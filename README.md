# Rohith / Profile — AveFold practical assignment

A responsive digital profile card built in Codex with semantic HTML, CSS custom properties, and vanilla JavaScript. The actual application is entirely in **index.html**: no build step, framework, package install, remote fonts, images, analytics, or network dependency.

## Open it

Double-click `index.html` to open it in a browser. Alternatively, from this folder run `python -m http.server 8767 --bind 127.0.0.1` and visit `http://127.0.0.1:8767`.

## Requirements

| Requirement | Implementation |
|---|---|
| Name, role, three technical skills | Rohith Kumar Dhamagatla; Software Engineer · AI/ML & Full-Stack; Python, FastAPI, React |
| Working light/dark mode | A labelled toggle, system preference on first visit, saved user preference, and an early theme script to avoid a wrong-theme flash |
| Desktop/mobile layout | A landscape business card becomes a stacked card on narrow screens; controls remain usable at 320px |
| Additional working feature | **Save contact** downloads a standards-based vCard with contact information and social links |
| Additional improvement | Copy email with an accessible manual-copy dialog if clipboard access is unavailable |

## Engineering decisions

- CSS variables keep light/dark colors centralized. Native buttons and links keep keyboard interactions predictable.
- Local storage is optional: read/write failures are handled so the theme toggle still works.
- The clipboard is permission-dependent, so failure produces a usable alternative instead of a silent error.
- The downloadable vCard uses escaped values and CRLF line endings. Blob URLs are cleaned up after the browser reads them.
- The decorative initials are not presented as a photograph; the visible name supplies the accessible identity.
- Focus indicators, a skip link, status announcements, reduced-motion support, meaningful page landmarks, and labelled controls are included.
- External profile links use `noopener noreferrer`. No personal phone number is embedded.
- The card includes a print stylesheet.

## What to explain in an interview

1. How the `data-theme` attribute selects CSS tokens and how explicit preferences override system defaults.
2. Why storage and clipboard APIs need failure handling, especially when opened directly as a local file.
3. How the vCard download works: text data → Blob → temporary object URL → download → cleanup.
4. Why the card stacks at 650px, why the action row stacks below 350px, and how overflow was checked.
5. Why this stays a single static file instead of introducing a framework for a small interaction surface.

## Run the behavior tests

With Node.js installed, run `node --test qa/test-behavior.cjs` from this folder. No npm installation is required. The tests execute the actual scripts extracted from `index.html`, with small test doubles for browser APIs, and cover storage errors, clipboard failures, theme precedence, vCard formatting, and object-URL cleanup. Browser layout and interaction checks are documented in `qa/QA.md`.

## Submission evidence

Use an authentic screenshot of the actual Codex session showing the prompt, completion reply, Codex identity/label, and your device date/time. A website screenshot or generated design concept alone does **not** satisfy AveFold's evidence requirement. Do not fabricate or alter a timestamp or application interface.

The optional public project URL can be left blank. Do not submit a localhost URL: evaluators cannot open it remotely.
