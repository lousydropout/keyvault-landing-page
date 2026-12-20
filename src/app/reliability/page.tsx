import Link from "next/link";
import { repo, latestRelease } from "@/components/links";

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
      <p className="eyebrow">Keyvault 0.7.0 · 19 December 2026</p>
      <h1>Security &amp; Reliability</h1>
      <p className="lead">
        What happens when a site loses access, a backup falls behind or a
        browser disappears? Here’s what the Keyvault project tested and where
        the evidence ends.
      </p>
      <aside>
        These results come from internal testing. No independent audit is
        claimed.
      </aside>
      <h2>Which build was tested?</h2>
      <p>
        The <a href={latestRelease}>0.7.0 release</a> points to{" "}
        <a href={repo + "/commit/28b4dc8547f2cb7ec0f3dd39b68b7366ffbad477"}>
          28b4dc8
        </a>
        . To check a manual download, compare the SHA-256 of the extension ZIP
        with the published checksum. The release includes a signed tag and
        verification instructions.
      </p>
      <p>
        Inspect the <a href={runs + "50569853299"}>test run</a> and{" "}
        <a href={runs + "50569853254"}>automated security checks</a>. The
        browser checks below include earlier rehearsals.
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
          <strong>Simulated storage.</strong> Chromium exercised six primary and
          backup combinations using synthetic data in the extracted build. These
          tests do not establish that live providers will accept a particular
          account or configuration.
        </li>
        <li>
          <strong>Live storage.</strong>{" "}
          <a href={reviews + "2026-12-18-storage-rehearsal.md"}>
            Earlier builds
          </a>{" "}
          exercised a private GitHub repository through a test bridge and
          temporary S3 storage. Those rehearsals do not cover every live
          provider configuration.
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
