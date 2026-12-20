import Link from "next/link";
import { wallet } from "@/components/links";

export const metadata = { title: "Chrome 0.2.0 setup and restore | Keyvault" };
const videos = [
  ["wciwR8Zwf6Q", "Initial setup"],
  ["aMRcr7iVhhc", "Adding a login"],
  ["ps53kBl4ph0", "Syncing to a contract"],
  ["KAmS5s0noT8", "Importing a key"],
  ["PNsj-duYgJk", "Generating and publishing a keypair"],
  ["bpCeuNbTv9U", "Encrypting a message"],
  ["vecmiKWDPH4", "Decrypting a message"],
];

export default function Guide() {
  return (
    <article className="reading">
      <p className="eyebrow">Chromium extension · 0.2.0</p>
      <h1>Set up Keyvault</h1>
      <p className="lead">
        You’ll need Chrome or Brave on a computer and a public wallet address.
        To publish a backup, you’ll also need access to that wallet and enough
        funds for the network fee.
      </p>
      <p>
        Looking for GitHub sync, one-time codes or passkeys?{" "}
        <Link href="/preview">Read the 0.5.0 guide</Link>.
      </p>
      <nav aria-label="Guide sections">
        <a href="#encryption">Setup</a>
        <a href="#logins">Logins</a>
        <a href="#sync">Sync</a>
        <a href="#restore">Restore</a>
        <a href="#files">Import &amp; export</a>
        <a href="#messages">Messages</a>
      </nav>
      <aside>
        Already have a vault?{" "}
        <a href="#restore">Restore it with your original key</a> before adding
        passwords in a new browser.
      </aside>
      <h2 id="encryption">Create a vault and save the key</h2>
      <ol>
        <li>
          Check the version beside the Keyvault logo. For 0.7.0, see the{" "}
          <Link href="/next-release">current guide</Link>. For 0.5.0, use the{" "}
          <Link href="/preview">0.5.0 guide</Link>. For 0.2.0, open it from the
          browser’s Extensions menu.
        </li>
        <li>
          At the <strong>pubkey</strong> prompt, paste your public wallet
          address starting with <strong>0x</strong>. Select{" "}
          <strong>Confirm</strong>, check the address and choose{" "}
          <strong>Continue</strong>. Never enter your wallet’s private key or
          recovery phrase.
        </li>
        <li>
          Keyvault checks Astar and Base for existing records. For a new
          address, it generates an encryption key. Choose{" "}
          <strong>Download encryption key</strong> and save{" "}
          <strong>encryption_key.json</strong> in a secure location outside your
          browser.
        </li>
        <li>
          Choose <strong>Done with setup</strong>. Open{" "}
          <strong>Settings → Enabled Chains</strong> and check that the networks
          you want to use are enabled.
        </li>
      </ol>
      <aside>
        The key file is unencrypted. Anyone with the file can decrypt records
        made with that key. Store it separately from your password exports. You
        can download another copy under{" "}
        <strong>Settings → Download encryption key</strong> while you still have
        access.
      </aside>
      <h2 id="logins">Save and fill a login</h2>
      <p>
        Open the extension and choose <strong>Actions → New Credential</strong>.
        Check the site URL, enter the username and password, then choose{" "}
        <strong>Add credential</strong>. Try a test login first.
      </p>
      <p>
        On the sign-in page, check the domain in your address bar before
        filling. Open <strong>Creds → Current Page</strong> and select the arrow
        beside the matching login. Switch to <strong>All</strong> to find other
        saved logins.
      </p>
      <h2 id="sync">Back up changes on Astar or Base</h2>
      <p>
        Saving a login leaves a pending change in this browser. To make it
        available from the blockchain, publish it to your chosen network.
      </p>
      <ol>
        <li>
          In the extension, select <strong>Sync</strong>. Find Astar or Base and
          choose <strong>Open</strong> in that row. This opens the{" "}
          <a href={wallet}>wallet sync page</a> with the network selected.
        </li>
        <li>
          Choose <strong>Connect wallet</strong> and use the matching MetaMask
          account. Check the address and network. If prompted, switch networks
          in your wallet.
        </li>
        <li>
          Keep that tab active. In the extension, return to{" "}
          <strong>Sync</strong> and select <strong>Push</strong> on the same
          row. The page receives the encrypted updates.
        </li>
        <li>
          Review the transaction and <Link href="/pricing">network fee</Link> in
          your wallet. Approve only the transactions you expect. Wait for
          confirmation, then choose <strong>Refresh Status</strong> in the
          extension.
        </li>
      </ol>
      <p>
        If the page still says it’s waiting, check the active tab and selected
        account. If you already approved a transaction, check its status in your
        wallet before trying again.
      </p>
      <aside>
        Keyvault uses AES-256-GCM in your browser. On-chain ciphertext, wallet
        addresses and transaction history are public. Editing or deleting a
        login cannot erase earlier blockchain records.
      </aside>
      <h2 id="restore">Restore in another browser</h2>
      <ol>
        <li>
          Before removing the original installation, check that your latest
          changes have been published or <a href="#files">exported</a>. Make
          sure you have the original encryption key.
        </li>
        <li>
          Install Keyvault and enter the same public address. Select the network
          or networks containing your data if prompted.
        </li>
        <li>
          Choose <strong>Import encryption key</strong> and select your original
          key file inside the extension. If no account is detected, check the
          address and network availability. Use{" "}
          <strong>Import existing encryption key</strong> if you’re restoring
          from an export.
        </li>
        <li>
          Check <strong>Creds → All</strong> for a recent login. If you also
          have a password export, check the import rules below before relying on
          it to restore changes.
        </li>
      </ol>
      <p>
        <strong>Reset account</strong> generates a new key. It cannot recover
        records encrypted with a lost key. Connecting the wallet alone cannot
        decrypt them either.
      </p>
      <h2 id="files">Import and export passwords</h2>
      <p>
        First, use <strong>Settings → Download encryption key</strong>. Keep
        that file private and separate from your exports. Then choose{" "}
        <strong>Export as Encrypted JSON</strong> to save a password file. This
        export covers password entries. To restore it, first set up Keyvault
        with the original encryption key. Then choose{" "}
        <strong>Settings → Import from File</strong> and select the encrypted
        export.
      </p>
      <p>
        <strong>Export as CSV (unencrypted)</strong> produces a readable list of
        passwords. Anyone with the CSV can read them. Use it only when
        necessary. The same import button accepts Chrome password manager CSV
        files. Import skips a login if its URL and username already exist. Check
        for missing or older passwords before syncing.
      </p>
      <h2 id="messages">Encrypted messages</h2>
      <p>
        For OpenPGP messages, use <strong>Actions → Generate Keypair</strong>{" "}
        and <strong>Actions → Encrypt / Decrypt</strong>. These message keys
        serve a different purpose from the encryption key you use to restore a
        vault.
      </p>
      <details>
        <summary>Earlier video guides</summary>
        <p>
          These recordings may show older screens. Follow the steps above for
          version 0.2.0.
        </p>
        <ul>
          {videos.map(([id, label]) => (
            <li key={id}>
              <a href={"https://youtube.com/shorts/" + id}>{label}</a>
            </li>
          ))}
        </ul>
      </details>
    </article>
  );
}
