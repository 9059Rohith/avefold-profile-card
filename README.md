# Rohith / Profile

**A personal profile card that makes it easy to learn about someone, switch themes, and save their contact details.** Built with OpenAI Codex for the AveFold Software Engineer practical assignment.

**[Open live demo](https://rohith-avefold-profile.vercel.app/) · [Watch the 30-second walkthrough](demo/demo.mp4) · [Review tests](qa/test-behavior.cjs) · [Browser QA](qa/QA.md)**

![Actual desktop rendering](qa/desktop-light.png)

## Two-minute reviewer guide

1. Open the live demo on a desktop or phone. Inspect the name, professional role, and exactly three skills.
2. Toggle light/dark mode, then reload. The selected theme persists when browser storage is available.
3. Choose **Save contact** and inspect the downloaded `.vcf` in a contacts application.
4. Choose **Copy email**. If the browser refuses clipboard access, a labelled dialog provides manual copying.
5. Navigate with Tab and Enter, then narrow the viewport to 320 pixels.
6. Run `node --test qa/test-behavior.cjs` to reproduce the behavior checks.

The video is a captioned walkthrough assembled from an actual browser screenshot, with close-ups and explanations. It is supporting product media, not an uninterrupted interaction recording or a substitute for testing the live controls.

## Requirements traceability

| Requirement | Delivered implementation |
|---|---|
| Name and role | Rohith Kumar Dhamagatla; Software Engineer · AI/ML & Full-Stack |
| Three technical skills | Python, FastAPI, React |
| Working light/dark toggle | Initial system preference, saved explicit selection, updated accessible state |
| Responsive desktop/mobile interface | Landscape card on wide screens; stacked card on narrow screens |
| Additional functional feature | **Save contact** downloads a real vCard |
| Additional improvement | **Copy email** includes a permission-aware manual fallback |
| Single-file delivery | All application HTML, CSS, JavaScript, and icons are in `index.html` |
| Codex workflow | Generation, iteration, troubleshooting, browser checks, and automated tests completed using Codex |

## Design intent

A professional card should make identity readable and the next action obvious. A forest-green initials panel, editorial serif name, quiet grid background, and restrained action hierarchy give the page personality without competing with its content.

The initials are decorative text rather than a simulated photograph. System fonts and inline SVG icons preserve portability. Save contact is the primary action because it lets a viewer retain useful details; copying an email provides a second direct path to connect.

The implementation stays intentionally small. A framework, package install, or backend would add complexity without helping these interactions.

## Run locally

### Open directly

Download the repository and double-click `index.html`. No install, build command, API key, or account is required.

### Use an optional local server

```sh
git clone https://github.com/9059Rohith/avefold-profile-card.git
cd avefold-profile-card
python -m http.server 8767 --bind 127.0.0.1
```

Open `http://127.0.0.1:8767`. On Windows, `py -m http.server 8767 --bind 127.0.0.1` is an alternative. Python is only an optional static-server tool, not an application dependency.

The public demo is served over HTTPS. Clipboard writes remain subject to browser permissions and secure-context rules; the manual fallback also supports restricted environments.

## Project structure

```text
index.html                 Complete runnable application
README.md                  Review guide and engineering documentation
qa/
  test-behavior.cjs         Dependency-free Node behavior checks
  QA.md                    Browser observations and performance facts
  desktop-light.png        Actual browser screenshot
demo/
  demo.mp4                 Captioned 30-second walkthrough
  poster.jpg               Video preview
```

Only `index.html` is required to run the application. The video and documentation are review assets; the app does not load them, so they do not increase its application payload.

## Architecture

### HTML and semantics

A skip link, header, main landmark, profile article, skills list, native buttons, social navigation, live status region, and native manual-copy dialog provide the document structure. Labels describe actions, while decorative icons are hidden from assistive technology.

### CSS and responsive behavior

CSS custom properties centralize colors and surfaces. A root `data-theme` attribute selects the token set, allowing both themes to share component styles. Below 650 pixels the identity panel stacks above the content. Below 350 pixels the action row stacks so the controls retain usable widths.

The styles include visible keyboard focus, reduced-motion handling, minimum 44-pixel primary controls, and a print layout that omits interactive controls.

### JavaScript and boundaries

An early script chooses the initial theme before the main stylesheet paints. The main script handles theme activation, status announcements, contact generation, and clipboard fallback. There is no backend, API service, framework runtime, or external package.

## Theme selection in detail

1. Read `rohith-profile-theme` inside `try/catch`.
2. Accept only `light` or `dark` as a saved preference.
3. Otherwise use the initial `prefers-color-scheme` value.
4. Set the root theme attribute before paint.
5. On activation, switch the attribute, attempt persistence, update the visible label and `aria-pressed`, and announce the change.

Blocked storage does not break the current page's toggle. Later operating-system changes and theme changes in other open tabs are not subscribed to; those would be reasonable follow-up enhancements.

## Contact download in detail

The handler assembles a vCard 3.0 document from `CONTACT`. Text fields escape backslashes, newlines, commas, and semicolons. CRLF line endings improve compatibility with contacts applications.

The flow is: contact values → vCard text → Blob → temporary object URL → anchor download → anchor removal → delayed URL revocation. The short cleanup delay allows the browser to consume the Blob.

The downloaded file is `rohith-kumar-dhamagatla.vcf`. It includes name, professional role, public email, Bengaluru/Karnataka location, and social URLs. A phone number is not embedded. The actual browser download and file contents were inspected; import behavior can still vary across contacts applications.

## Clipboard fallback in detail

The handler first tries `navigator.clipboard.writeText(CONTACT.email)`. Success produces a polite status message. Permission denial or a missing API opens a labelled native dialog containing the selected, read-only email. An older browser without native dialog support receives a standard manual-copy prompt.

Tests check the exact email supplied to the API and both failure paths. Browser QA checks the interaction and feedback; it does not claim unrestricted system-clipboard readback.

## Accessibility and usability

| Implementation | Purpose |
|---|---|
| Semantic heading and landmarks | Navigable document structure |
| Skip link | Direct keyboard access to profile content |
| Native buttons and links | Familiar keyboard operation |
| Visible focus styles | Clear current keyboard target |
| Dynamic theme label and pressed state | Expose action and selection |
| Polite live status | Announce results without moving focus |
| Labelled dialog and email field | Usable manual-copy alternative |
| Reduced-motion CSS | Respect device preferences |
| Responsive stacking | Preserve readability and control widths |

These are implemented accessibility considerations, not a comprehensive WCAG audit or certification.

## Reproduce the tests

Use a modern Node.js version with the built-in test runner. No npm installation is needed.

```sh
node --test qa/test-behavior.cjs
```

**Verified result: 12 passed, 0 failed.** The tests extract the actual embedded application scripts and execute them in a Node VM with small browser API doubles.

| # | Behavior checked |
|---|---|
| 1 | First visit follows system dark preference |
| 2 | Saved light preference overrides system dark preference |
| 3 | Invalid saved preference falls back to system preference |
| 4 | Storage read/write failures do not break theme changes |
| 5 | Two toggles restore light mode and persist it |
| 6 | Clipboard API receives the correct contact email |
| 7 | Denied clipboard permission opens manual-copy dialog |
| 8 | Missing clipboard API opens manual-copy dialog |
| 9 | Missing native dialog uses manual prompt fallback |
| 10 | Download name, vCard content, CRLF, and cleanup are correct |
| 11 | vCard text escapes separators, newlines, and backslashes |
| 12 | Three skills and no remote script/style/image dependencies |

These checks cover behavior and failure paths. They do not replace real-browser rendering, screen-reader, or contacts-application tests.

## Real browser verification

The page was checked at **320, 375, 768, and 1200 CSS pixels**, including horizontal overflow, name-line fit, responsive stacking, keyboard activation, theme persistence after reload, and the actual contact download.

The public HTTPS deployment was opened separately, and dark mode persisted after a real reload. [QA notes](qa/QA.md) distinguish browser observations from automated assertions.

## Performance and portability facts

| Property | Verified result |
|---|---|
| Application size | 19,658 bytes, approximately 19.7 KB |
| Local gzip comparison | 6,270 bytes, approximately 6.3 KB |
| Application dependencies | Zero |
| Remote fonts, images, scripts, stylesheets | None requested by the app |
| Application API calls | None |
| Install or build required to run | None |
| Theme changes and contact generation | Local operations |

The gzip result is a compression comparison, not a claim about every server's transfer encoding. Production FCP, LCP, INP, and real-world network latency have not been benchmarked. No unsupported millisecond, ranking, or percentile result is claimed.

## Privacy and security choices

- No analytics, tracking SDKs, authentication, application cookies, or backend database.
- Local storage holds only a theme preference.
- The public email is used for the intentional contact actions.
- New-tab social links include `noopener noreferrer`.
- No secrets, API keys, or environment variables are required.
- Hosting providers and browsers may maintain their own operational logs; the app itself contains no telemetry.

## Personalize the card

1. Update the visible name, role, bio, location, and three skills in HTML.
2. Update `CONTACT`, which supplies the downloaded vCard and clipboard action.
3. Update the dialog's read-only email and social-link destinations.
4. Adjust CSS tokens for the desired palette.
5. Update intentional identity-related test expectations, rerun tests, and check narrow layouts.

Keep visible and downloadable details consistent. The current profile is personalized for the assignment, rather than implementing an unnecessary profile editor.

## Deployment and review assets

**Live:** https://rohith-avefold-profile.vercel.app/

The live app is hosted as a static site on Vercel. Any static host that serves HTML can host the same file; no server-side runtime or framework build is required. Source, tests, QA notes, and video remain in this repository for review.

The walkthrough uses an actual browser capture with captions and close-ups. It explains the product and verified properties; the live page is the place to try the controls.

## Known limits and follow-up work

- Browser API doubles are used in the automated tests; a broader cross-browser and screen-reader pass would extend coverage.
- vCard import should be checked against each contacts app targeted by a production release.
- Theme updates do not synchronize between open tabs or react to subsequent OS preference changes.
- Clipboard behavior remains permission-dependent; the manual fallback is intentional.
- CI, an editable profile UI, analytics, and production performance monitoring are outside this small assignment's scope.

## Codex workflow and interview handoff

Codex was used to translate requirements into the design, implement interactions, troubleshoot browser behavior, add failure handling, create behavior tests, and document decisions. The submitted evidence screenshot records the real Codex completion view and device date/time; the product walkthrough is supplementary media.

The key ideas to explain are theme precedence, CSS variables and responsive breakpoints, defensive browser API use, and Blob-based vCard download. The implementation is small enough to review without navigating a framework or build pipeline.
