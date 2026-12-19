# Site spacing review · December 19, 2026

- [x] Inspect all 17 static pages in Chromium at 320, 360, 768, 1280 and 1440 CSS pixels. All 85 layouts fit the viewport horizontally.
- [x] Separate the homepage scenarios link from the papers. The desktop heading-to-link gap dropped from 40 to 16 px. The link-to-cards gap grew from zero to 32 px on desktop and 24 px through 820 px. Keep the arrow visible when the link wraps.
- [x] Stack homepage secondary actions on phones and keep the wallet guide with its version label.
- [x] Align the guide, demo and reading pages with the shared header and footer. The desktop guide previously had 58 px above the content and 130 px below. Both gaps are now 72 px on wide screens and 44 px through 820 px.
- [x] Check expanded guide panels, reading-page callouts, roadmap headings and follow-up links below the demo. Keep 24 px between callouts and following paragraphs.
- [x] Run the static build, five site tests and guide browser suite. The suite checks spacing at 320, 360, 768, 820, 821, 1280 and 1440 px and interactive flows at 360 and 1440 px.
- [x] Run axe on all 17 pages at 360 and 1440 px and on expanded guide examples. No automated violations reported.

## Homepage evidence

[Before at 1440 px](01-before.png) · [After at 1440 px](02-papers-desktop.png) · [After at 360 px](03-papers-mobile.png)

Desktop crops are shown at half scale. Measurements use CSS pixels on the local static build.
