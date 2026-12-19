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
        The{" "}
        <a href={repo + "/commit/9d12419268d79e2e84af6f1da8031ff6550a68b1"}>
          candidate source
        </a>{" "}
        produced the{" "}
        <a href={reviews + "2026-12-19-candidate.md"}>signed package and ZIP</a>
        . All 28 packaged files matched. That checks package contents. It cannot
        establish that every feature is safe.
      </p>
      <p>
        The <a href={runs + "50520508298"}>seven test jobs</a> and{" "}
        <a href={runs + "50520508313"}>automated security checks</a> passed on{" "}
        <a href={repo + "/commit/4cb8e0b1f790f774d9a6d0ed456e3b8a5f062c4c"}>
          4cb8e0b
        </a>
        , a later revision with updated tests and documentation. Compare the{" "}
        <a href={reviews + "2026-12-18-journeys.md"}>feature coverage</a> with
        the{" "}
        <a href={reviews + "2026-12-19-release-followup.md"}>
          browser test results
        </a>
        .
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
          <strong>Simulated storage.</strong> With a GitHub primary and two S3
          backups, a rejected backup connection left saved settings unchanged.
          Retry succeeded when access returned.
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
