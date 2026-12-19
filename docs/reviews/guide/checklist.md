# Landing site walkthrough checklist · December 19, 2026

Scope covers the local landing site and its exported HTML. The separate extension release checklist owns packaging, release approval and live device testing. See [decisions and alternatives](decisions.md).

- [x] Inventory every journey in the extension’s [coverage list](https://github.com/lousydropout/keyvault/blob/ed89018df4a0be38c8d25746a718a4d5226ad122/docs/guide/flows.md). Identify deferred and conditional routes.
- [x] Separate the store, older wallet, unreleased desktop and mobile instructions. Preserve existing guide links.
- [x] Offer an interactive guide by goal, with short steps, expected outcomes, alternatives and recovery. Keep direct links and a no-script path.
- [x] Cover setup, protection, permissions, logout and upgrades.
- [x] Cover GitHub, S3, backup checks, lost devices, files, conflicts and reconnecting.
- [x] Cover passwords, additional fields, site matching, notes, icons, authenticators, passkeys and imports.
- [x] Cover wallet publication, optional sync, contacts, messages and phone handoffs.
- [x] Explain why local protection, storage access, checkpoints and the vault key play different roles. Let readers try recovery scenarios without submitting secrets.
- [x] Review wording, supported versions, site navigation, error pages and support paths. Repair issues found.
- [x] Test every guide destination, shortcuts, reset, keyboard controls and alternate outcomes. Check static export, accessibility, screenshots, internal links, external guide links and narrow screens.
- [x] Record results, limitations, decisions and commits. Leave work local.

## Verification of c84c9d2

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
