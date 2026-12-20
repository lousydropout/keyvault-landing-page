import Image from "next/image";
import Link from "next/link";
import {
  guide,
  latestRelease,
  latestZip,
  latestPdf,
  store,
  repo,
} from "@/components/links";

export const metadata = {
  title: "Keyvault 0.7.0 | Installation, storage and recovery",
  description:
    "Choose a primary vault, add S3 backups and test recovery before changing devices.",
};

export default function NextRelease() {
  return (
    <article className="reading">
      <p className="eyebrow">Chromium extension · 0.7.0</p>
      <h1>Install or upgrade Keyvault 0.7.0</h1>
      <p className="lead">
        Keep GitHub as your primary vault and add S3 backups, or choose
        S3-compatible storage as your primary. Wallet mode is separate. Publish
        wallet updates manually on Astar or Base.
      </p>
      <aside>
        <strong>Chrome and Brave</strong>
        <p>
          <a href={store}>Install Keyvault 0.7.0 from the Chrome Web Store</a>.
          If you already installed it from the Store, keep that installation for
          automatic updates. A separate unpacked installation starts with its
          own local vault.
        </p>
        Check the version beside the logo. For earlier versions, see the{" "}
        <Link href="/preview">0.5.0 guide</Link> or the{" "}
        <Link href="/docs">0.2.0 guide</Link>.
      </aside>
      <aside>
        <strong>Before upgrading a GitHub vault</strong>
        <p>
          The first connected sync can upgrade the repository automatically,
          even without edits or after restore. Keyvault 0.5.0 cannot use the
          upgraded history. Practise with a disposable repository. Before
          upgrading a real vault, sync all devices and save the vault key and
          encrypted login JSON separately. Keep provider access outside the
          vault. Update every browser using that repository before unlocking.
        </p>
        <Link href="/guide#history">Explore the new file layout</Link>
      </aside>
      <h2 id="install">Manual installation</h2>
      <p>
        <a href={latestZip}>Download the 0.7.0 ZIP</a> and compare its checksum
        with the <a href={latestRelease}>GitHub release</a>. Extract the ZIP
        before loading it.
      </p>
      <ul>
        <li>
          <strong>New installation.</strong> Open the Extensions page in Chrome
          or Brave, enable Developer mode, choose Load unpacked and select the
          extracted folder. Open Keyvault and check for 0.7.0.
        </li>
        <li>
          <strong>Already using an unpacked version?</strong> Keep the same
          browser profile, folder path and extension ID. Follow the{" "}
          <a
            href={repo + "/blob/main/README.md#upgrading-an-unpacked-extension"}
          >
            upgrade instructions
          </a>{" "}
          before replacing files.
        </li>
      </ul>
      <p>
        <Link href="/guide">Open the interactive guide</Link> ·{" "}
        <a href={guide}>Full 0.7.0 guide</a> · <a href={latestPdf}>PDF</a>
      </p>
      <nav aria-label="Recovery guide">
        <a href="#prepare">Prepare</a>
        <a href="#check">Check backups</a>
        <a href="#restore">Restore</a>
        <a href="#trouble">Troubleshoot</a>
      </nav>
      <p>
        <Link href="/guide#recovery">
          Try a recovery scenario with sample choices
        </Link>
      </p>
      <h2 id="prepare">Prepare before switching devices</h2>
      <p>
        Keep your working browser signed in. For a new S3 vault, choose{" "}
        <strong>Use S3 → Create</strong> and use a dedicated bucket or prefix.
        Have your endpoint, region, access key ID and secret ready. Allow access
        only to the expected host. Check for <strong>Verified on S3</strong> in
        Sync. To keep GitHub as primary, use Additional backups instead of Move
        to S3.
      </p>
      <ol>
        <li>
          Open <strong>Settings → Vault backup → Download vault backup</strong>.
          Store this private key outside the vault. A local recovery code can
          reset a passphrase only while that browser still has its vault.
        </li>
        <li>
          Finish syncing. Under{" "}
          <strong>Sync → Restore on another device</strong>, choose{" "}
          <strong>Download checkpoint</strong> for your primary. It helps detect
          an older copy.
        </li>
        <li>
          For a second copy, choose{" "}
          <strong>Sync → Additional backups → Add S3 backup</strong>. Enter a
          separate storage location and select <strong>Save and back up</strong>
          . Once it shows Up to date, open
          <strong> Manage backup → Download backup checkpoint</strong> for each
          backup.
        </li>
        <li>
          Choose{" "}
          <strong>Sync → Verify backups → Deep verification → Run</strong>. Keep
          the panel open until the report appears. Resolve any mismatch before
          retiring your original browser.
        </li>
      </ol>
      <h2 id="check">Read the verification report</h2>
      <p>
        <strong>All backups match</strong> means the checked histories agree
        with your primary and there are no pending local changes. Compare
        revisions and item counts. A dash means the check could not verify that
        value. A quick check can miss a missing file. Deep verification reads
        the remote histories again and may incur provider fees.
      </p>
      <details>
        <summary>View a sample report with two S3 backups</summary>
        <Image
          unoptimized
          width={368}
          height={879}
          src="/guide-images/verification.png"
          alt="Deep verification shows All backups match for a GitHub primary and two S3 backups with identical revisions and item counts."
        />
      </details>
      <p>
        To test both recovery files without leaving your current browser, select{" "}
        <strong>Recovery rehearsal</strong> under Verify backups. Supply the
        original key and encrypted connections file, then run the check. Keep
        both files separate.
      </p>
      <h2 id="restore">Test in a fresh browser profile</h2>
      <p>
        Keep your original profile intact. A recovery code resets a passphrase
        only while the original profile still holds its local vault. It cannot
        restore a fresh profile. Complete local protection in the new profile,
        then choose the route that fits the files you have. Before syncing an
        existing GitHub vault, update every browser and save separate key and
        encrypted login backups. Even after restore, the first sync upgrades
        history beyond what 0.5.0 can read.
      </p>
      <ul>
        <li>
          <strong>GitHub primary.</strong> Choose Use GitHub → Restore. Supply
          the original vault key, repository access and latest GitHub
          checkpoint. Choose <strong>Restore from GitHub</strong>.
        </li>
        <li>
          <strong>S3 primary or backup.</strong> Choose Use S3 → Restore. Supply
          the original key, access to that bucket and its matching checkpoint.
          The restored copy becomes primary in this profile. Pause edits on
          other devices before continuing there.
        </li>
        <li>
          <strong>Primary and backup connections.</strong> On the original
          browser, use Settings → Import and export → Sync connections → Export
          sync connections. Check Included connections and confirm the download.
          Keep this encrypted file separate from the vault key. It contains
          provider credentials. On the new profile, choose Restore from
          connections file, select both files, select Review connections, check
          every destination and choose Verify and restore. Every destination
          must verify. Logins come from the primary. If a destination is
          unavailable, use a direct restore above with separate credentials for
          an intact copy.
        </li>
      </ul>
      <h2 id="trouble">When to stop</h2>
      <p>
        If a destination looks wrong, cancel before confirming. A checkpoint
        helps detect an older copy. Without one, even a valid history can be
        stale. If a backup is ahead or its history differs, preserve both copies
        and investigate before writing to either.
      </p>
      <p>
        Check a recent login and the expected destinations in Sync. If a
        checkpoint fails, stop and compare the location and revision with the
        original browser. Keep that browser until the restored vault checks out.
      </p>
      <p>
        <Link href="/reliability">Review the release checks</Link> ·{" "}
        <Link href="/roadmap">Explore the roadmap</Link> ·{" "}
        <a href={guide}>Read the 0.7.0 guide</a> ·{" "}
        <Link href="/about#support">Get help</Link>
      </p>
    </article>
  );
}
