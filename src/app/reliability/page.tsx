import Link from "next/link";
import { repo } from "@/components/links";

export const metadata = {
  title: "Security & Reliability | Keyvault 0.7.0",
  description:
    "Inspect Keyvault’s release tests, internal reviews, fixes and outstanding checks.",
};

const docs = repo + "/blob/ed89018df4a0be38c8d25746a718a4d5226ad122/docs/";
const reviews = docs + "reviews/";
const runs = repo + "/actions/runs/";

export default function Reliability() {
  return (
    <article className="reading">
      <p className="eyebrow">0.7.0 unreleased preview · 19 December 2026</p>
      <h1>Security &amp; Reliability</h1>
      <p className="lead">
        What happens when a site loses access, a backup falls behind or a
        browser disappears? Here’s what the Keyvault project tested and where
        the evidence ends.
      </p>
      <aside>
        <strong>Release checks are still open.</strong> These results come from
        internal testing. No independent audit is claimed. See the{" "}
        <a href={repo + "/blob/main/docs/releases/chrome-0.7.0.md"}>
          current checklist
        </a>
        .
      </aside>
      <h2>Which build was tested?</h2>
      <p>
        The integrated preview{" "}
        <a href={repo + "/commit/f9aafa5cae18207aaaa896be4dc15f7d04bc0647"}>
          f9aafa5
        </a>{" "}
        is unsigned. The local ZIP matched a separate clean build of the same
        extension changes. Earlier signed packages are superseded. Signing and
        final release checks are still pending.
      </p>
      <p>
        Inspect the <a href={runs + "50546016839"}>test run</a> and{" "}
        <a href={runs + "50546016964"}>automated security checks</a> for this
        revision. The browser checks below include earlier rehearsals.
      </p>
      <h2>What did the tests cover?</h2>
      <ul>
        <li>
          <strong>Site access.</strong> An open page could still accept a manual
          fill after access was revoked. The fix rechecks access. Chrome, Brave
          and Chromium withheld Fill before and after reload.
        </li>
        <li>
          <strong>Local recovery.</strong> A previous recovery code failed to
          reset a fresh vault after logout. Keep your vault key separately and{" "}
          <Link href="/next-release#restore">test recovery</Link> before
          removing your original profile.
        </li>
        <li>
          <strong>Simulated storage.</strong> Chromium exercised six primary
          and backup combinations using synthetic data in the extracted build.
          These tests do not establish that live providers will accept a
          particular account or configuration.
        </li>
        <li>
          <strong>Live storage.</strong>{" "}
          <a href={reviews + "2026-12-18-storage-rehearsal.md"}>
            Earlier builds
          </a>{" "}
          exercised a private GitHub repository through a test bridge and
          temporary S3 storage. Direct GitHub token setup and remaining live
          combinations still need checks on the replacement candidate.
        </li>
        <li>
          <strong>Wallet sync.</strong> Local Hardhat tests covered edits and
          deletions from separate profiles. Live blockchain transactions were
          deferred.
        </li>
      </ul>
      <h2>What remains open?</h2>
      <p>
        Separate browser profiles cannot demonstrate recovery on a second
        physical computer. Physical phone, screen lock and hardware wallet
        checks also remain open.
      </p>
      <p>
        Read the{" "}
        <a href={reviews + "2026-12-18-security-audit.md"}>
          18 December internal review
        </a>{" "}
        and{" "}
        <a href={reviews + "2026-12-18-remediation.md"}>
          fixes and limitations
        </a>
        . For a suspected issue,{" "}
        <Link href="/about#support">contact the developer privately</Link>.
      </p>
    </article>
  );
}
