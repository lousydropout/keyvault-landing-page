# Keyvault landing review · December 19, 2026

Local static export of 313445e compared with 9174d29. No deployment or store changes. The extension's release checklist remains separate.

| Priority | Finding and fix in 313445e | How to check |
| --- | --- | --- |
| 1 | The homepage promoted an unpacked ZIP while the main guide opened the older wallet flow. The store is now the main install action. The manual ZIP and both illustrated guide links point to 0.5.0. | On /home open the store and /preview#install. The store listed 0.5.0 and the GitHub ZIP manifest reported 0.5.0. Check /docs for existing 0.2.0 users. Recheck both versions before publishing. |
| 2 | Recovery instructions missed S3 and separate connection files. The unreleased guide distinguishes the vault key, local recovery code, checkpoint and provider credentials. | Follow /next-release from the homepage. Check the two backup columns in the expandable synthetic report, then follow #restore and #trouble. Compare with the [development guide](https://github.com/lousydropout/keyvault/blob/ed89018df4a0be38c8d25746a718a4d5226ad122/docs/guide/keyvault-user-guide.md). |
| 3 | The security link only covered 0.2.0. /reliability now separates package identity, later CI runs, simulated and live storage, internal review and remaining checks. | Compare the package report for 9d12419 with the two linked runs on 4cb8e0b. GitHub reported both successful. Revalidate when the extension package changes. |
| 4 | Escape lost focus in the mobile menu. Three homepage paper links omitted part of the visible text in their accessible names. | At 360px focus Toggle menu, press Enter, Tab to How it works and press Escape. Focus returned to the collapsed toggle. Check each Read online link with an accessibility inspector. |
| 5 | Help was difficult to find. Every site footer now links to /about#support with separate public and private routes and redaction advice. | Check the public issue link and private email destination without submitting anything. The old agent guide and missing credential card links were removed or corrected in HTML. |

## Evidence

| View | Mobile | Desktop |
| --- | --- | --- |
| Previous homepage | [360](before-360.png) | [1440](before-1440.png) |
| Updated homepage | [360](home-360.png) | [1440](home-1440.png) |
| Recovery guide | [360](next-release-360.png) | [1440](next-release-1440.png) |
| Release evidence | [360](reliability-360.png) | [1440](reliability-1440.png) |

Run `STATIC_SITE=1 bun run build`, then `node --test tests/release-site.test.mjs`. Both regression tests passed. Local Chromium checked 14 HTML pages at widths 320, 360, 768, 1280 and 1440 with clean URL routing. Each had one main heading, no horizontal document overflow and no missing internal page or fragment. All 122 unique external HTTP destinations returned 200 after redirects. This checks reachability only. External fragments, PDF contents and authenticated actions were outside the crawl.

axe-core 4.14.1 reported no violations in the automated WCAG 2.0 and 2.1 A/AA checks on initial views at 360 and 1440. Screen reader, physical device and deployed preview checks remain open. Before release, reconcile the final extension screenshots, full illustrated guide, downloadable papers and PDFs, privacy disclosures, terms, listing and upgrade notes with the final package. Keep 0.7.0 labeled unreleased pending store availability.
