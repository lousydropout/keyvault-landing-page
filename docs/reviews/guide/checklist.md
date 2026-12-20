# Landing site walkthrough checklist · December 19, 2026

Scope covers the local landing site and its exported HTML. The separate extension release checklist owns packaging, release approval and live device testing. See [decisions and alternatives](decisions.md).

- [x] Inventory every journey in the extension’s [coverage list](https://github.com/lousydropout/keyvault/blob/f9aafa5cae18207aaaa896be4dc15f7d04bc0647/docs/guide/flows.md). Identify deferred and conditional routes.
- [x] Separate the store, older wallet, unreleased desktop and mobile instructions. Preserve existing guide links.
- [x] Offer an interactive guide by goal, with short steps, expected outcomes, alternatives and recovery. Keep direct links and a no-script path.
- [x] Cover setup, protection, permissions, logout and upgrades.
- [x] Cover GitHub, S3, backup checks, lost devices, files, conflicts and reconnecting.
- [x] Cover passwords, additional fields, site matching, notes, icons, authenticators, passkeys and imports.
- [x] Cover wallet publication, optional sync, preservation of earlier records and phone handoffs.
- [x] Explain why local protection, storage access, checkpoints and the vault key play different roles. Let readers try recovery scenarios without submitting secrets.
- [x] Review wording, supported versions, site navigation, error pages and support paths. Repair issues found.
- [x] Test every guide destination, shortcuts, reset, keyboard controls and alternate outcomes. Check static export, accessibility, screenshots, internal links, external guide links and narrow screens.
- [x] Record results, limitations, decisions and commits. Leave work local.

## Integrated preview review · f9aafa5

The following scope supersedes earlier counts and messaging plans recorded below. The site covers 91 journey IDs across A–G and M, plus eight store-specific IDs. The 52 unique walkthroughs yield 58 versioned links. The six 0.2.0 wallet shortcuts are separate.

- [x] Exclude B06 and H01–H07. Keep the 0.2.0 messaging shortcut in the older guide only. Replace retired roadmap links and retain the G05 wallet example.
- [x] Check automatic migration without edits, provider access, recovery code limits, login export omissions and loss of wallet-only contacts. Compare the extension guide, PDF, privacy policy and release notes.
- [x] Keep the two 0.5.0 illustrations. Use the preview guide’s synthetic verification report at its original aspect ratio. Check it expanded at 360 and 1440 px.
- [x] Identify the unsigned integrated build. Keep earlier live provider rehearsals separate from simulated recovery. Link to public source and CI runs. The newer local candidate report and guide revisions still need public verification after the extension repository catches up.
- [x] Build the static site and run six static tests. Run axe and layout checks on 17 routes at both widths. Chromium passed 58 task links, six wallet shortcuts and 400 recovery combinations at each width. Live extension behavior requires separate testing.

## Historical verification of c84c9d2

The active inventory at ed89018 has 98 outcomes after excluding the explicitly deferred B06. The browser guide covers A–H and the phone handoff. The mobile preview covers M01–M06 and shares F05. Eight additional store tasks keep older controls separate. The [task data](../../../src/app/guide/tasks.json) contains 55 unique three-step walkthroughs. Five tasks appear on both desktop versions and one phone handoff appears in both previews. The original wallet guide keeps six topic shortcuts. This measures directions and navigation, not end-to-end validation of the extension.

| Problem | Implemented recommendation | Evidence |
| --- | --- | --- |
| Users need different controls depending on their installed version. | Default to the store version. Explicitly label unreleased and mobile builds. Keep direct links and fallback instructions. | [Desktop](guide-1440.png) · [Mobile](guide-360.png) |
| Choosing a backup can accidentally switch the primary. | Compare four goals before opening a task. Warn about automatic GitHub migration. | [Storage chooser](storage-1440.png) |
| A recovery code can look like a portable vault key. | Try losing a key, provider access, records or a checkpoint and explain the next safe action. | [Desktop](recovery-1440.png) · [Mobile](recovery-360.png) |
| Group files and independent receipts both get called checkpoints. | Replay five fictional syncs and simulate a missing group, missing original or older signed history. | [Desktop](history-1440.png) · [Mobile](history-360.png) |
| A dead link could lead users to a retired guide. | Repair the 404 page, remove nested controls and route readers to the version picker. | Single primary heading and links checked at five widths. |

## Repeat the local checks

Run from the landing repository with dependencies installed.

```sh
STATIC_SITE=1 bun run build
node --test tests/guide.test.mjs tests/release-site.test.mjs
node tests/guide-browser.mjs
```

The last command needs Playwright Core and its matching Chromium. For this run the test used Playwright Core 1.57.0 from the adjacent extension workspace via NODE_PATH. The runner serves synthetic pages from out and rejects off-site requests.

- The build passed with an outdated Browserslist data warning. Four static checks passed. The ID list was also compared directly with the inventory in the adjacent checkout.
- Chromium at 360 and 1440 CSS pixels exercised 61 task links per width, six older guide targets, four storage recommendations, 144 recovery combinations, five history steps and four history outcomes. Keyboard search, completion, reset and reload passed. With scripts disabled a direct link opened the S3 recovery instructions.
- All 16 HTML pages including the error page had one primary heading, no horizontal document overflow and working local links at 320, 360, 768, 1280 and 1440 pixels. The same 122 external HTTP destinations as the earlier review returned 200 after redirects. This does not verify private account actions or external fragments.
- axe-core 4.14.1 reported no automated WCAG 2.0/2.1 A or AA violations on initial views at 360 and 1440 or the sampled recovery and history states. Section screenshots exclude the sticky header. Physical devices, screen readers and a deployed preview remain separate checks.
- A local HTTP preview loaded the new guide from the homepage, scrolled to encrypted history and opened a direct S3 restore link. No production deployment, remote vault changes or provider sign-in.

## Follow-up review

- [x] Make filtered, repeated task links work with keyboard and touch.
- [x] Distinguish missing records, lost access, unreachable destinations and surviving backups.
- [x] Put upgrade, logout, trust and import warnings before consequential steps.
- [x] Explain storage exposure, competing edits and export contents interactively.
- [x] Exercise recovery and learning scenarios and verify mobile, desktop, accessibility and static fallbacks.

### Verification of 7b38deb

The local static build passed with the existing Browserslist data warning. Four static tests passed. All 98 active IDs in the extension inventory at 0c6ee72 have guide entries. This counts mapped directions. The tests below exercise the website, without real vaults or provider sign-ins.

- Chromium at 360 and 1440 pixels followed all 61 versioned task links, six older wallet targets and four storage suggestions. Checked the static fallback, repeated filtered link, focus, reset, keyboard and warning text.
- Each width exercised 400 recovery combinations for safety properties plus named cases with expected destinations. These include unavailable backups, missing primary history, missing credentials and a surviving S3 copy.
- Tested key exposure, changed passwords, deletion, timestamps, tie order, rejected writes, seven export selections and nine switches from the store guide to preview instructions.
- Reviewed 16 exported pages at 320, 360, 768, 1280 and 1440 pixels. No document overflow or missing primary heading. A link scan flagged B10 and F03 because the preview list mounts on demand. Followed both with simulated touch from the store guide at every width and confirmed the intended title was visible and the instructions focused. Both also exist in static HTML.
- axe-core reported no WCAG 2.0/2.1 A or AA violations in the tested initial pages at 360 and 1440 or the sampled expanded examples. Reviewed desktop and mobile screenshots. No remaining issue identified in those checks. Physical devices, assistive technology and deployed behavior remain unverified. No external destinations changed.

## Roadmap review

- [x] Explain message composition, public key verification, consent and visible email metadata. Show both draft choices.
- [x] Separate the 0.7.0 messaging preview from proposed configurable recovery. Cover setup, rehearsal, restoration and old shares.
- [x] Default to 2 of 3. Link each holder to one graph point and explain the example’s mathematical limits.
- [x] Exercise all 1,284 combinations of share count, threshold and available subset per width at 360 and 1440 pixels. Verify the number of curves, their intersections with visible points, reset and control synchronization. These are illustration checks only.
- [x] Rebuild and run four static checks. Verify both cross-version messaging links by following them. Check all 17 pages at five widths and run automated accessibility checks at 360 and 1440. No horizontal document overflow or automated accessibility violations found.

## Custom contract proposal

- [x] Compare the reference Solidity contract, browser message format, network address lookup and publication receipt checks. Distinguish current behavior from proposed features.
- [x] Demonstrate visible metadata, entry count, encrypted data, deletion limits and exposure of reverted input with synthetic values.
- [x] Verify both networks, both destinations and 14 publication paths per browser width at 360 and 1440 pixels. Check the direct guide link and the public view for unintended sample plaintext. Static build and four static tests passed. The roadmap had no automated axe findings at either width. Checked the failed transaction layout at five widths. No wallet connection, live transaction or contract deployment.

## First-time reader review

- [x] Group extension guides by version and separate the mobile app. [Narrow layout](manuals-new-360.png)
- [x] Start the preview with installation, explain the main storage location and checkpoint, and hide unrelated instructions when search returns nothing.
- [x] Give visitors a concrete recovery exercise. Explain why an older copy may show a deleted login and which files they need to keep.
- [x] Order exposure choices from encrypted records to an unlocked session. Show the difference between an encrypted connections file and a downloaded key.
- [x] Let readers try both GitHub conflict decisions for either sync order and compare password edits with deletions. Keep timestamp controls specific to the wallet example. [Interactive example](conflict-new-1440.png)
- [x] Show required shares first and align the selectors with “of” on one row. [320 px](shares-320.png) · [1440 px](shares-1440.png)

## Roadmap navigation and quiz

- [x] Stack three choices vertically. Show one feature at a time and provide return links at both ends. [Phone](topics-360.png) · [Wide screen](topics-1440.png)
- [x] Check direct links, including the nested wallet security heading, and scan the overview and selected views with axe.
- [x] Put the door-code question before the answer. Show feedback only after a choice and allow another attempt. [Question](quiz-360.png) · [Retry](quiz-retry-360.png) · [Correct answer](quiz-answer-1440.png)
- [x] Copy a demo link, reopen 4 of 5 with two missing holders, check the clipboard fallback and confirm invalid settings default to 2 of 3. [Shared example](shared-demo-360.png)

## GitHub release 0.7.0

- [x] Check the public GitHub ZIP against the published SHA-256 and confirm versioned Markdown and PDF links. The Store still listed 0.5.0 at review time.
- [x] Put the download, setup and Store guidance first. [Desktop](lead-1440.png) · [Phone](lead-360.png)
- [x] Check the homepage at five widths, the storage shortcut, seven static tests, 58 task links and 400 recovery combinations at both browser test widths. Axe reported no violations across 17 pages at those widths.

## Chrome Web Store release · December 20, 2026

- [x] Confirmed the public Chrome Web Store listing shows 0.7.0. This supersedes the earlier 0.5.0 Store check.
- [x] Made the Store the primary install action and kept the 0.7.0 ZIP secondary. Checked older guides and GitHub migration guidance.
- [x] Static build and seven tests passed. Chromium walkthroughs passed at 360 and 1440 pixels. Automated accessibility and layout checks reported no issues.
- [x] Checked the homepage at five widths from 320 to 1440 pixels. See [mobile](store-360.png) and [desktop](store-1440.png).
