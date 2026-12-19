# QA and performance review

## Requirements verified

- Single `index.html` containing the entire app, including CSS and JavaScript.
- Correct name and role; exactly three visible technical skills: Python, FastAPI, React.
- Working light/dark toggle. Enter activates it; accessible label and pressed state update. A dark preference survives a real browser reload.
- Layout inspected in ChatGPT's in-app browser at 320, 375, 768, and 1200 CSS pixels. No horizontal page overflow; both name lines fit. Narrow action buttons stack below 350px.
- Visible primary controls have a minimum 44px height. The hidden dialog's button is excluded from visible-control measurements.
- Actual Save contact download produced `rohith-kumar-dhamagatla.vcf`. Its contents were opened and checked: correct name, email, Bengaluru/Karnataka address, social URLs, vCard 3.0 syntax, and CRLF endings.
- Copy email invokes the success status in the real browser. Automated tests separately verify the exact email passed to the Clipboard API, denied/missing API fallback, and manual prompt fallback for older browsers. Direct clipboard reading requires browser permission, so it was not used as a pass criterion.
- Semantic heading, landmarks, labelled links, polite live status announcements, focus styles, reduced-motion CSS, and a manual-copy dialog are present. This is not a claim of a full WCAG certification.

## Automated verification

`node --test qa/test-behavior.cjs`: **12 tests passed, 0 failed**.

The tests exercise the actual embedded app scripts rather than a separate reimplementation. Browser API stubs deliberately simulate failures; responsive rendering and the actual download were additionally checked in a real browser.

## Latency and portability

- Application: **19,658 bytes** uncompressed; **6,270 bytes** when compressed with Python gzip for comparison. Gzip is a size comparison, not a claim that the local preview server enables HTTP compression.
- No framework runtime, package installation, remote fonts, remote images, remote stylesheets, analytics, API calls, or external JavaScript.
- Works by opening the file directly. A local server is optional.
- The initial theme script runs before CSS to choose saved/system colors before the page paints.
- Theme changes and contact generation run locally. There are no artificial delays or loading screens; the one-second timer only releases a download Blob URL after the download starts.
- Production FCP/LCP/INP and real-world network timings were not measured. No unsupported millisecond or percentile claim is made.

## Visual review against design reference

Reference: `design-reference.png`. Render: `desktop-light.png`, captured from the actual local app using the browser developer screenshot tool after in-app browser verification. Both reference and render were inspected with `view_image`.

| Comparison | Result |
|---|---|
| Composition | One split digital business card, green identity pane, white content pane, no extra marketing sections |
| Palette | Pale cool gray grid background, forest green panel/accent, white light-mode surface; no substituted cream surface |
| Typography | Editorial serif name with clean system-sans interface text; correct two-line identity |
| Copy | All visible concept copy retained; no added metrics, claims, or unnecessary navigation |
| Controls | Filled contact action, outlined copy action, compact theme control, consistent custom SVG strokes |
| Responsive adaptation | Side-by-side card becomes a stacked card with a compact monogram strip on mobile |

Intentional implementation differences: system fonts ensure offline portability; icons are consistently outlined; the bio can remain on one line on wide screens; the monogram uses native text/CSS rather than a raster asset. The concept is a reference, not submission evidence. No material clipping or layout defect remained in the inspected browser states.

## Submission status

All non-ambiguous required text fields and the professional details were filled in the AveFold form using the user's confirmed Codex email. Optional organization-email, experience-years, and public-project-link fields were left blank rather than invented. The feedback field contains a two-sentence build/test summary.

The form's Submit validation rejected the missing required screenshot. **The application has not been submitted.** The missing artifact is a genuine screenshot of the actual Codex interface, prompt, completion reply, and device date/time. `desktop-light.png` and the generated design reference cannot replace this evidence.
