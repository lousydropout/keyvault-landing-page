import Link from "next/link";
import Image from "next/image";
import {
  releaseGuide,
  pdf,
  privacy,
  releaseZip,
  store,
  repo,
  wallet,
} from "@/components/links";

export const metadata = {
  title: "Keyvault 0.5.0 | GitHub sync, codes and passkeys",
  description:
    "Set up a private GitHub vault, choose when to unlock and restore your logins in Keyvault 0.5.0.",
};

export default function PreviewGuide() {
  return (
    <article className="reading">
      <p className="eyebrow">Chromium extension · 0.5.0</p>
      <h1>Set up a vault with GitHub</h1>
      <p className="lead">
        Keyvault lets you keep an encrypted vault in your own private
        repository. You’ll need a GitHub account and a safe place to store your
        vault key file. You can leave wallet setup and server sync off.
      </p>
      <aside>
        <strong>Already have Keyvault?</strong> Check the version beside the
        logo. If it says 0.2.0, start with the{" "}
        <Link href="/docs">0.2.0 extension guide</Link>. Before upgrading,{" "}
        <Link href="/docs#files">
          save your encryption key and an encrypted export
        </Link>
        . Keep the existing installation.
      </aside>
      <nav aria-label="Guide sections">
        <a href="#install">Install</a>
        <a href="#wallet">Wallet sync</a>
        <a href="#protection">Unlock settings</a>
        <a href="#github">GitHub setup</a>
        <a href="#logins">Logins</a>
        <a href="#restore">Restore</a>
        <a href={releaseGuide}>0.5.0 guide ↗</a>
        <a href={pdf}>0.5.0 PDF ↗</a>
      </nav>
      <h2 id="install">Using an older installation</h2>
      <p>
        The <a href={store}>Chrome Web Store</a> now distributes 0.7.0. If the
        version beside the Keyvault logo is 0.5.0, these instructions still
        apply. Before syncing with 0.7.0, read the{" "}
        <Link href="/next-release">upgrade guide</Link>.
      </p>
      <h3>Archived 0.5.0 ZIP</h3>
      <ol>
        <li>
          <a href={releaseZip}>Download the Chrome 0.5.0 ZIP</a> from the
          Keyvault release. Extract it to a folder you’ll keep.
        </li>
        <li>
          For a first test, use a separate browser profile. Open{" "}
          <code>chrome://extensions</code> in Chrome or{" "}
          <code>brave://extensions</code> in Brave. Turn on{" "}
          <strong>Developer mode</strong> and choose{" "}
          <strong>Load unpacked</strong>.
        </li>
        <li>
          Select the folder containing <code>manifest.json</code>. Open Keyvault
          from the Extensions menu and check for <strong>0.5.0</strong>.
        </li>
      </ol>
      <p>
        A separate installation starts with its own storage. To upgrade an
        unpacked copy in place,{" "}
        <a href={repo + "/blob/main/README.md#upgrading-an-unpacked-extension"}>
          follow the upgrade steps
        </a>
        . Keep your original profile until you verify a restore.
      </p>
      <h2 id="protection">Choose when to unlock</h2>
      <p>
        On <strong>Protect this browser</strong>, choose a passphrase of at
        least 15 characters and save the recovery code outside this browser. You
        can change this later in <strong>Settings → Browser protection</strong>.
      </p>
      <ul>
        <li>
          <strong>Five minutes of inactivity</strong> is the default. Closing
          the panel also locks the vault.
        </li>
        <li>
          <strong>Hourly, daily, weekly or every 30 days</strong> remembers a
          key on disk across browser restarts. The timer starts when you unlock.
        </li>
        <li>
          <strong>After browser restart</strong> locks when Chrome fully exits
          or the extension reloads. To lock when Chrome detects a locked screen
          too, choose <strong>On screen lock or browser restart</strong> and
          allow the optional idle permission.
        </li>
        <li>
          <strong>No passphrase</strong> lets anyone using this profile open the
          vault. There’s no local recovery code or manual lock in this mode.
        </li>
      </ul>
      <p>
        With a passphrase, choose <strong>Lock vault</strong> to end remembered
        access early. Anyone using this browser profile can open the vault while
        access is remembered. See the <a href={privacy}>privacy policy</a>.
      </p>
      <h2 id="github">Connect one private repository</h2>
      <ol>
        <li>
          Choose <strong>Use GitHub → New vault</strong>. Moving an existing
          wallet vault? Back it up, turn off server sync and choose{" "}
          <strong>Settings → Move vault to GitHub</strong>. Earlier blockchain
          records stay public.
        </li>
        <li>
          Enter a name such as <strong>keyvault</strong>. Choose{" "}
          <strong>Create on GitHub</strong> or open{" "}
          <a href="https://github.com/new">github.com/new</a>. Select your
          personal account, <strong>Private</strong> and{" "}
          <strong>Add README</strong>. Create the repository, return to Keyvault
          and choose <strong>My private repo is ready</strong>.
        </li>
        <li>
          Open GitHub’s{" "}
          <a href="https://github.com/settings/personal-access-tokens/new">
            fine-grained token form
          </a>
          . Name the token, choose the same owner and set an expiration. Choose{" "}
          <strong>Only select repositories</strong> and select just the new
          repo.
        </li>
        <li>
          Under <strong>Repositories → Add permissions</strong>, search for{" "}
          <strong>Contents</strong>, check it and set it to{" "}
          <strong>Read and write</strong>. Leave <strong>Metadata</strong> at{" "}
          <strong>Read-only</strong> and <strong>Administration</strong> off.
          Generate the token.
        </li>
        <li>
          Paste the token into <strong>Repository token</strong> in the
          extension. Choose <strong>Connect GitHub</strong>, verify the account
          and name, then select <strong>Check repository</strong>.
        </li>
        <li>
          Choose <strong>Download vault backup</strong>. Store this private key
          file outside the repository. Choose{" "}
          <strong>Create GitHub vault</strong> or{" "}
          <strong>Switch to GitHub</strong>.
        </li>
      </ol>
      <Image
        unoptimized
        className="guide-shot"
        src="/guide-images/github.png"
        alt="Keyvault Sync showing a verified private GitHub vault with sample data"
        width={1280}
        height={800}
      />
      <p>
        Edits save locally first. Keyvault syncs after changes and checks every
        minute while the panel is open and unlocked. Before switching devices,
        choose <strong>Sync → Sync now</strong> and wait for{" "}
        <strong>Verified on GitHub</strong>. GitHub can see repository metadata,
        sizes and update times.
      </p>
      <h2 id="logins">Use a password, code or passkey</h2>
      <p>
        <strong>Passwords.</strong> Choose <strong>Vault → New login</strong>.
        Check the exact HTTPS address, enter the username and set the password.
        Save the login. On the matching page, choose{" "}
        <strong>This site → Fill</strong> and review the fields before
        submitting.
      </p>
      <p>
        <strong>One-time codes.</strong> Paste the website’s manual setup key or
        otpauth link into <strong>Authenticator</strong>. Save and copy the
        first code back to the site. Time-based codes (TOTP) refresh
        automatically. Generate counter-based codes (HOTP) on one device at a
        time and sync before switching. Keep the site’s recovery codes
        separately.
      </p>
      <p>
        <strong>Passkeys.</strong> Choose{" "}
        <strong>This site → Use passkeys on this tab</strong> before starting
        registration or sign-in on a compatible HTTPS site. Check the account
        and domain in the panel. Some requests require passphrase verification.
        Choose <strong>Use browser instead</strong> for a different provider.
      </p>
      <Image
        unoptimized
        className="guide-shot"
        src="/guide-images/passkey.png"
        alt="A sample passkey request showing the website and account for review"
        width={1280}
        height={800}
      />
      <h2 id="restore">Restore on another browser or after logout</h2>
      <aside>
        <strong>
          Log out clears the local vault, including unsynced edits.
        </strong>{" "}
        A recovery code only resets the passphrase while the original browser
        data exists. Use <strong>Lock vault</strong> if you just want to step
        away.
      </aside>
      <ol className="mt-6">
        <li>
          Before logging out, verify the latest sync. In{" "}
          <strong>Settings</strong>, use <strong>Download vault backup</strong>{" "}
          to save the key and <strong>Export encrypted JSON</strong> for a
          separate copy of your logins. Keep these apart and make sure you can
          sign in to GitHub independently.
        </li>
        <li>
          In the new or cleared browser, complete{" "}
          <strong>Protect this browser</strong>. Choose{" "}
          <strong>Use GitHub → Restore</strong>. Connect a valid token, enter
          the same repository name and choose <strong>Check repository</strong>.
        </li>
        <li>
          Select the original <strong>keyvault_backup.json</strong> or{" "}
          <strong>encryption_key.json</strong> file. Choose{" "}
          <strong>Restore from GitHub</strong> and check your latest entries in{" "}
          <strong>Vault → All</strong>.
        </li>
      </ol>
      <p>
        For legacy backups, conflicts and wallet sync, see the{" "}
        <a href={releaseGuide}>illustrated user guide</a>.
      </p>
      <h2 id="wallet">Publish updates with a wallet</h2>
      <p>
        Use this route for blockchain storage. GitHub vaults sync in the
        extension and can skip these steps.
      </p>
      <ol>
        <li>
          In the extension, choose <strong>Sync → Manual uploads</strong>.
          Select <strong>Open</strong> beside Astar or Base.
        </li>
        <li>
          On the <a href={wallet}>wallet sync page</a>, connect the same
          MetaMask account you use with Keyvault. If you see{" "}
          <strong>Ready for updates</strong>, keep that tab active.
        </li>
        <li>
          Open the extension’s side panel again. Under{" "}
          <strong>Sync → Manual uploads</strong>, select <strong>Push</strong>{" "}
          for that network.
        </li>
        <li>
          Check the account, network and fee in your wallet before approving.
          Wait for confirmation. If the connection drops, check wallet activity
          before retrying.
        </li>
      </ol>
      <aside>
        Keep passwords, recovery codes and vault key files off the wallet page.
        Published ciphertext and transaction details are public.
      </aside>
      <h2>Other Keyvault guides</h2>
      <p>
        For manual transfers, see the{" "}
        <a href={repo + "/blob/main/mobile/docs/user-guide.md"}>
          mobile preview guide
        </a>
        .
      </p>
    </article>
  );
}
