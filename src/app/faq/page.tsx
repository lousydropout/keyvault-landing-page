import Link from "next/link";
export const metadata = { title: "Frequently asked questions | Keyvault" };

export default function FAQ() {
  return (
    <article className="reading">
      <p className="eyebrow">Help</p>
      <h1>Frequently asked questions</h1>
      <details open>
        <summary>Do I need a wallet? Where is GitHub sync?</summary>
        <p>
          The <Link href="/docs">0.2.0 release</Link> uses a wallet address. In{" "}
          <Link href="/preview#github">version 0.5.0</Link>, choose{" "}
          <strong>Use GitHub</strong> to sync with a private repository without
          a wallet.
        </p>
      </details>
      <details>
        <summary>Where are S3 backups and verification?</summary>
        <p>
          These features are in the{" "}
          <Link href="/next-release">unreleased 0.7.0 preview</Link>. The 0.5.0
          download supports GitHub and wallet storage.
        </p>
      </details>
      <details>
        <summary>Can I use a recovery code after logging out?</summary>
        <p>
          In 0.5.0, a recovery code only resets a forgotten passphrase while the
          local vault exists. Logging out clears the local copy, including
          unsynced edits. To{" "}
          <Link href="/preview#restore">restore from GitHub</Link>, keep your
          private vault key file and independent access to the repository.
        </p>
      </details>
      <details>
        <summary>Can AI or a quantum computer read my passwords?</summary>
        <p>
          Recent disclosures have not shown a practical break of AES-256 vault
          encryption. Wallet signatures and encrypted messages have different
          risks.{" "}
          <Link href="/security">Read the security review and sources</Link>.
        </p>
      </details>
      <details>
        <summary>Can I recover passwords with my wallet?</summary>
        <p>
          You need the original encryption key as well. If you still have a
          working installation, use{" "}
          <strong>Settings → Download encryption key</strong> before removing
          it. Without a copy of the key or a working installation, Keyvault
          cannot recover encrypted passwords.{" "}
          <Link href="/docs#restore">Restore a vault</Link>.
        </p>
      </details>
      <details>
        <summary>Which browsers and networks can I use?</summary>
        <p>
          Use Chrome or Brave on desktop. The extension supports Astar EVM and
          Base. Under <strong>Settings → Enabled Chains</strong>, choose which
          networks appear in Sync. You can read this guide on a phone, but the
          extension requires a desktop browser.
        </p>
      </details>
      <details>
        <summary>When will my edits appear in another browser?</summary>
        <p>
          With a primary GitHub vault in 0.5.0, Keyvault syncs after edits and
          checks every minute while the panel is open and unlocked. In 0.2.0,
          edits stay in your browser until you publish them.{" "}
          <Link href="/docs#sync">Push your changes</Link> and wait for
          confirmation. Check that the other browser uses the same wallet
          address, encryption key and network. Refresh the credentials there
          before editing again.
        </p>
      </details>
      <details>
        <summary>Why is the wallet page waiting for updates?</summary>
        <p>
          The website waits for the extension. Keep the wallet tab active,
          connect the matching account and select <strong>Push</strong> beside
          your chosen network in the extension. If you’ve already approved a
          transaction, check your wallet before sending another.
        </p>
      </details>
      <details>
        <summary>What does a backup cost?</summary>
        <p>
          Keyvault charges no subscription fee. Publishing a blockchain backup
          costs a <Link href="/pricing">network fee</Link>. Your wallet shows an
          estimate before you approve.
        </p>
      </details>
      <details>
        <summary>What can people see on the blockchain?</summary>
        <p>
          They can see your public address, transaction activity and encrypted
          records. The extension encrypts passwords before publishing. Anyone
          who obtains your key can decrypt those records, including older
          versions.
        </p>
      </details>
      <details>
        <summary>What if I shared my encryption key by mistake?</summary>
        <p>
          Treat passwords saved with that key as exposed. Change them directly
          with each service, revoke active sessions and move future logins to a
          fresh vault with a new key. Deleting an entry cannot erase old
          on-chain copies.
        </p>
      </details>
      <details>
        <summary>Which file should I keep?</summary>
        <p>
          Keep your private encryption key file. Save an encrypted password
          export separately if you want a file backup. The key contains no
          passwords, and an encrypted export needs the matching key. A CSV
          contains readable passwords.{" "}
          <Link href="/docs#files">Compare export options</Link>.
        </p>
      </details>
    </article>
  );
}
