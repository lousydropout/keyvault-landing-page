# Decisions for review · December 19, 2026

| Choice | Alternatives considered | Judgment |
| --- | --- | --- |
| Make the guide goal-first within an explicit version. | One long manual, or default to the newest source build. | The store has 0.5.0. Sending users to controls they cannot see undermines confidence. Keep the earlier guides reachable and label preview-only instructions. |
| Keep the extension flow IDs in the content data and show plain-language task names. | Display engineering IDs or one page per test case. | Several test cases exercise the same user goal. Group related variants and check the complete inventory automatically. B06 is explicitly deferred. |
| Keep progress in the page and link to tasks by fragment. | Persist answers in storage or put recovery answers in a URL. | Sharing a task is useful. Sharing someone’s available recovery material or retaining it on a shared computer is unnecessary. |
| Use a local simulation and checkboxes. | Upload real files to check them or connect to providers. | Readers can learn what they need without granting the site access to their vault. Only the extension verifies real files. |
| Commit locally. | Push a preview branch or update production. | The site handoff excludes external publication and deployment. Validate a local production export. |
| Offer a storage chooser before the task list. | Automatically pick a provider or show a long feature comparison. | Someone who wants another copy could accidentally move the primary. Explain the result and costs before sending them to the right task. |
| Warn about the first GitHub sync before upgrade or restore instructions. | Mention migration only in developer notes. | A successful sync changes the format for other browsers. Practice on disposable storage and prepare all clients first. |
| Show five small batches, a missing group, a missing original and an older signed copy. | Show live provider data or only an architecture diagram. | A repeatable simulation shows why the group is optional, the originals matter and a receipt serves another purpose. One edit per batch is an example. |
| Generate native expandable instructions in the static export and enhance them with React. | Require scripts for every task or maintain a separate print guide. | The same steps remain readable when scripts are unavailable. The exercises require scripting. |
| Reuse the original 0.2.0 wallet guide with six direct shortcuts. | Duplicate retired controls in a new interface. | Existing anchors already name each step. Keep readers on the version they have. |
| Keep the browser harness separate from production dependencies. | Add a testing framework and browser binaries to site installs. | The tests run against the static export with Playwright Core available to Node. No provider login or private data is required. |

## Follow-up review

| Decision | Alternative | Reason |
| --- | --- | --- |
| Repeat the upgrade notice on individual preview tasks, including static HTML. | Show it only on the release page. | Someone opening a shared restore link could otherwise start an irreversible format upgrade before updating other browsers. |
| Ask separately about the primary, every listed backup and independent access to a surviving S3 copy. | Recommend the connections file whenever available. | A file carries access and checkpoints. The primary supplies records and all destinations need to verify. A direct restore changes which copy is primary for that profile. |
| Show the immediate import warning before selecting JSON, and keep the phone and browser directions distinct. | Give both imports a single review step. | Only the phone offers that review step in this transfer. |
| Use three expandable, fictional scenarios with fixed choices and live results. | Ask for a real file, or extend the main guide with static explanations. | Readers can safely compare consequences without sharing recovery details. The examples teach behavior and cannot check a live vault. |
| Keep direct links to other versions and focus the selected steps even on a repeated fragment. | Render all versions at once or force a page reload. | Search stays usable, scenario inputs survive navigation and the links still open static tasks with scripts disabled. |
| Verify cross-version links by following them from the default version in Chromium. | Require all inactive task IDs to remain mounted or ignore missing fragments. | A snapshot cannot tell whether selecting the link mounts its intended task. Check the selected version, task, focus and visible title. |

## Roadmap

| Decision | Alternative | Reason |
| --- | --- | --- |
| Separate the development build’s OpenPGP tools from planned inbox improvements. | Promise an encrypted Gmail account or automatic integration. | Only text written privately and encrypted before transfer stays out of the mail composer. Headers, ordinary drafts and separate attachments remain visible. |
| Default to 2 of 3, with both numbers editable. | Fix recovery at 2 of 3 or allow one share to recover. | Two holders can recover after losing one share. A higher threshold can reduce reliance on any particular pair, while requiring every holder leaves no tolerance for loss. The example range of two through seven is a page design choice, not an extension limit. |
| Illustrate interpolation with smooth curves and simulated points. | Generate actual key material or plot finite-field values alone. | Seeing several possible intercepts collapse to one makes the threshold visible without collecting any secrets. The example explains the difference from actual finite-field sharing and links to the original paper. |
| Show replacement limits alongside setup and rehearsal. | Present a new set as revoking the old set. | Enough existing shares still work together. A recovery exercise must also account for where encrypted records and independent access will come from. |
| Present custom contracts as an advanced portability option. | Make deployment the default or promise support for any chain. | The reference contract already separates writes by wallet. A separate deployment adds expense and may be easier to associate with one account. Independent reads and recovery would help more users. Astar and Base are candidates for compatibility checks. |
| Show approval, rejection, destination mismatch, successful verification and a reverted call. | Show only the successful path. | A declined request and a reverted transaction have different public traces. The signing page currently resolves a configured address by network. Custom addresses require agreement between the extension, signing page and recovery path. |
| Explain the independent vault key alongside wallet authorization and public metadata. | Describe the whole system as unaffected by AI research. | A signature authorizes a transaction. The extension encrypts login fields with a separate AES key. Losing wallet control can still affect funds and recovery, and public metadata remains visible. |
| Group the header into Under the hood and Resources. | Retain all nine links or add a third group for company links. | The two groups keep Roadmap, Pricing, About and wallet sync in reach. Native grouped disclosures keep one section open at a time without moving the next touch target during a tap. The shorter desktop navigation now fits above 1010 pixels. |
| Share page, section, group and content spacing across the site. | Add a margin only to the homepage link, or force every page into the same template. | Shared values address repeated gaps across the guide, demo and reading pages. Standalone papers retain their reading layout, and the short 404 page keeps its footer at the bottom of the viewport. |
| Keep historical wallet and 0.5.0 material versioned. | Remove all mentions of messaging or replace every capture with 0.7.0. | The 0.2.0 shortcut serves an older wallet guide. The 0.5.0 illustrations match their own instructions. The preview needs guidance on preserving earlier records and a current verification report. |
| Link directly to integrated source and CI runs. | Link to the local candidate report immediately. | The public candidate file still described an older package at review time. Recheck its contents after the documentation push. |
