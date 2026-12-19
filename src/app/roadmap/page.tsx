import Link from "next/link";
import ContractDemo from "./contract-demo";
import styles from "./roadmap.module.css";
import { Mail, KeyRound, Blocks, ChevronRight } from "lucide-react";
import { Draft, Shares } from "./examples";

export const metadata = {
  title: "Roadmap | Keyvault",
  description:
    "Explore private messages in the Keyvault extension and customizable key recovery and the proposal to choose your own smart contract.",
};
export default function Roadmap() {
  return (
    <article className={`reading ${styles.roadmap}`}>
      <div id="topics" className={styles.overview} tabIndex={-1}>
        <p className="eyebrow">Product roadmap</p>
        <h1>What’s next for Keyvault?</h1>
        <p>
          Choose a feature to explore the plan and try an example. These
          features have no release dates yet.
        </p>
        <nav aria-label="Roadmap topics" className={styles.topics}>
          {[
            {
              id: "messages",
              icon: Mail,
              name: "Private messages",
              description:
                "Encrypt a message before pasting it into email or chat.",
            },
            {
              id: "recovery",
              icon: KeyRound,
              name: "Shared recovery",
              description:
                "Recover a lost vault key with help from people you trust.",
            },
            {
              id: "contracts",
              icon: Blocks,
              name: "Your own contract",
              description:
                "Choose where your wallet publishes encrypted updates.",
            },
          ].map(({ id, icon: Icon, name, description }) => (
            <a key={id} href={`#${id}`}>
              <Icon aria-hidden="true" />
              <span>
                <strong>{name}</strong>
                {description}
              </span>
              <ChevronRight aria-hidden="true" size={18} />
            </a>
          ))}
        </nav>
        <p>
          For features you can use today, see the{" "}
          <Link href="/guide">version guide</Link>.
        </p>
      </div>
      <section id="messages" tabIndex={-1}>
        <a href="#topics">← All roadmap features</a>
        <h2>
          <Mail aria-hidden="true" className="inline text-[var(--iris)] mr-2" />
          Private messages in email and chat
        </h2>
        <p className="eyebrow">Planned after 0.7.0</p>
        <p>
          Imagine you need to email a door code to a friend. You want your
          friend to read it without putting the readable code in Gmail.
        </p>
        <Draft />
        <p>
          The 0.7.0 preview has no messaging, contact management or page
          detection for messages. It preserves earlier encrypted contacts and
          message keys in synced history during backup and recovery. Wallet-only
          contacts stay in the original browser profile and disappear on logout.
        </p>
        <p>
          Keep the subject generic. Gmail can still see addresses, subject and
          timing. Separate attachments, quoted replies and anything typed into
          Gmail remain outside this protection. Anyone with access to either
          unlocked device may see the message.
        </p>
        <h3>How a conversation would work</h3>
        <ol>
          <li>
            <strong>Exchange public keys.</strong> Share a public key directly
            with a contact. Keep the address book encrypted so you can sync it
            without publishing who you know. A matching name or email address
            alone would never earn trust.
          </li>
          <li>
            <strong>Compose privately.</strong> Pick a verified contact in the
            extension. Review the recipient before signing. Copy the encrypted
            text into Gmail or a chat app. Signing lets the recipient check who
            sent it and whether it changed.
          </li>
          <li>
            <strong>Open a reply.</strong> The preview offers optional detection
            on sites you choose. The goal is a prompt when Keyvault recognizes
            an encrypted block. Review the sender and open the message only in
            the extension. You can also paste a block manually without granting
            page access.
          </li>
          <li>
            <strong>Handle a changed key.</strong> Stop if the signature fails.
            If a friend replaces a key, remove trust from the old one and verify
            the replacement over a separate channel. Keep the contact and sync
            the change to every browser.
          </li>
        </ol>
        <details>
          <summary>What would we check before wider release?</summary>
          <p>
            We want to test wrong recipients, modified messages, unknown
            signatures and revoked trust. Closing or locking the panel should
            clear the open message. A web page should never receive decrypted
            text from Keyvault.
          </p>
        </details>
        <a href="#topics">← All roadmap features</a>
      </section>
      <section id="recovery" tabIndex={-1}>
        <a href="#topics">← All roadmap features</a>
        <h2>
          <KeyRound
            aria-hidden="true"
            className="inline text-[var(--iris)] mr-2"
          />
          Recover a lost vault key
        </h2>
        <p className="eyebrow">Proposed · Shamir secret sharing</p>
        <p>
          Suppose your laptop and its only vault key file are gone. A storage
          provider may still have your encrypted logins. Shared recovery would
          give you another way to get the key that opens them.
        </p>
        <p>
          <strong>The proposed default is 2 of 3.</strong> Choose how many
          shares to create and how many you need to recover. With 2 of 3 you can
          lose one share. With 3 of 5 you can lose two, and two people working
          together still cannot recover your key.
        </p>
        <Shares />
        <h3>From setup to a new computer</h3>
        <ol>
          <li>
            <strong>Choose independent holders.</strong> Use physical copies,
            separately protected devices or trusted people. Two accounts that
            reset through the same inbox can fail together. You could keep
            everything offline.
          </li>
          <li>
            <strong>Create a set.</strong> Keyvault would encrypt a backup of
            your vault key with a fresh recovery key. Shamir sharing splits that
            recovery key. Each packet carries one distinct share and the
            encrypted key backup. Two copies of the same packet still count as
            one share.
          </li>
          <li>
            <strong>Deliver and verify.</strong> Hand over a packet offline or
            encrypt it for a verified contact. Make sure the recipient can open
            it even if your vault is lost. Save a separate reference card to
            identify this set and its vault.
          </li>
          <li>
            <strong>Rehearse before relying on it.</strong> In a fresh profile,
            collect the required shares. Check the vault identity and preview
            the recovered records against your latest checkpoint without writing
            to storage. Duplicate, mixed or damaged packets should be flagged.
          </li>
          <li>
            <strong>Restore and protect.</strong> After a loss, recover the key
            locally and reconnect to your storage or open an encrypted export.
            Check recent logins before resuming sync. Set up fresh local
            protection and a new recovery set.
          </li>
        </ol>
        <details>
          <summary>Can I change the threshold later?</summary>
          <p>
            Changing the threshold would create a fresh set. Old and new shares
            cannot be combined. Enough old shares can still recover the original
            key, so collect and destroy old copies where possible. A full key
            backup also works independently of the shares.
          </p>
        </details>
        <details>
          <summary>What if too many shares are exposed?</summary>
          <p>
            Treat the original key as compromised. A replacement set alone
            cannot protect it. You would need to move to a new vault key and
            replace affected login secrets. Old encrypted copies can persist in
            repository or blockchain history.
          </p>
        </details>
        <details>
          <summary>What must work before release?</summary>
          <p>
            We want independent review of the recovery design, tests for each
            supported threshold and a full rehearsal on a second device.
            Recovery should leave the original vault untouched if you cancel,
            lose a share or supply the wrong backup.
          </p>
        </details>
        <aside>
          <strong>Until then</strong>
          <p>
            Keep your original vault key separate from a current encrypted copy
            of your records. Your browser recovery code only resets a local
            passphrase while the profile still exists.
          </p>
          <Link href="/guide#recovery">Check your recovery options →</Link>
        </aside>
        <a href="#topics">← All roadmap features</a>
      </section>
      <section id="contracts" tabIndex={-1}>
        <a href="#topics">← All roadmap features</a>
        <h2>
          <Blocks
            aria-hidden="true"
            className="inline text-[var(--iris)] mr-2"
          />
          Choose your own smart contract
        </h2>
        <p className="eyebrow">Proposed · Advanced wallet option</p>
        <p>
          A smart contract is a program at an address on a blockchain. Today,
          Keyvault picks a configured address for each supported network. We
          want you to be able to deploy a compatible copy yourself and tell
          Keyvault which address to use.
        </p>
        <p>
          Think of the network as the ledger, the contract as the program that
          stores entries, and your wallet as the account that authorizes writes.
          Your vault key has a different job. It opens the encrypted records.
        </p>
        <p>
          <strong>Who would benefit?</strong> If you want to review and deploy a
          specific version of the code, you could keep using it even if Keyvault
          changes the default. Most people can use the shared contract and avoid
          a deployment fee. It already separates writes by wallet.
        </p>
        <p>
          We would prioritize documenting how to read and restore an existing
          deployment independently. For a self-managed setup, we would also
          explore running your own signing page so publication could continue if
          our site went offline.
        </p>
        <ContractDemo />
        <h3>What can a stranger learn?</h3>
        <ul>
          <li>
            <strong>Public transactions.</strong> An observer can link a sending
            wallet to a contract and see the method, transaction hash, block
            time, fees, batch size and encrypted input. Repeated activity can
            reveal patterns. A dedicated contract may make one wallet easier to
            follow.
          </li>
          <li>
            <strong>Public history.</strong> Anyone can ask the reference
            contract for a wallet’s entry count and read the encrypted strings.
            A login can have many revisions. Counting entries does not tell
            someone how many accounts you have.
          </li>
          <li>
            <strong>Links between edits.</strong> Older entries contain an
            initialization vector and ciphertext. Versioned entries also expose
            random identifiers for the vault, item and revision, the key epoch
            and links to earlier revisions. Those identifiers can connect edits
            without naming the site. Publishing a public certificate separately
            can reveal identity details in it.
          </li>
          <li>
            <strong>Encrypted contents.</strong> Keyvault encrypts sites,
            usernames, passwords and login notes in the extension. The contract
            receives encrypted entries. Anyone who later obtains the matching
            vault key may read old copies too.
          </li>
        </ul>
        <h3 id="wallet-security">
          Would a breakthrough in wallet signatures expose my passwords?
        </h3>
        <p>
          <strong>
            Forging a wallet signature alone would not unlock your vault.
          </strong>{" "}
          Keyvault protects your credentials using AES-256-GCM, one of the
          strongest and most widely trusted encryption standards available
          today. Your credentials are encrypted locally using a randomly
          generated 256-bit key, independently of your wallet and storage
          provider.
        </p>
        <p>
          Your wallet signs the transaction that carries the encrypted entries.
          Neither the signing page nor the contract needs the vault key. Recent
          AI research into public-key cryptography has prompted{" "}
          <a href="https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security">
            updated guidance from NIST
          </a>
          . Those findings do not show a way to decrypt these AES-256-GCM
          records.
        </p>
        <p>
          Someone who could sign as you could still spend wallet funds or
          disrupt recovery by adding entries or resetting the contract’s count.
          The public metadata would remain visible. Anyone who gets the separate
          vault key could read matching encrypted history, including older
          copies. Keep that key private and maintain an independent backup.{" "}
          <Link href="/security#impact">
            Compare vault encryption, wallet signatures and messaging
          </Link>
          .
        </p>
        <details>
          <summary>How do writing, reading and deleting work?</summary>
          <p>
            The reference contract’s <code>storeEntries</code> accepts up to 20
            strings per call and writes under the sending wallet’s address. The
            contract does not check whether a string is encrypted. The extension
            must do that before sharing it.
          </p>
          <p>
            Another browser can read <code>numEntries</code> and{" "}
            <code>getEntries</code> for that address, then use the original
            vault key to reconstruct the logins locally. The read needs no
            wallet signature. A network provider may still see which address you
            queried.
          </p>
          <p>
            Deleting a login publishes another encrypted change on the next
            push. The contract also has a separate reset function that sets the
            sender’s count to zero. Neither operation erases old transaction
            inputs.
          </p>
          <p>
            <a href="https://github.com/lousydropout/keyvault/blob/main/contract/contracts/Keyvault.sol">
              Read the reference contract
            </a>{" "}
            ·{" "}
            <a href="https://ethereum.org/developers/docs/transactions/">
              Explore transaction fields
            </a>
          </p>
        </details>
        <details>
          <summary>What would I control with my own address?</summary>
          <p>
            You could choose the deployment and review its code. Deploying the
            reference contract gives you no administrator powers. Other wallets
            can still write under their own addresses. Network rules, public
            visibility and transaction fees still apply.
          </p>
          <p>
            We would start by evaluating Astar and Base. Support would depend on
            compatible contract methods, wallet support and reliable reads of
            finalized blocks. A custom address alone cannot add a new network.
          </p>
        </details>
        <details>
          <summary>How would I connect an existing deployment?</summary>
          <ol>
            <li>
              Back up your key and encrypted history. Select the chain and
              wallet, then enter the full contract address from your deployment
              record. A matching address on another chain can point to different
              code.
            </li>
            <li>
              Keyvault would check deployed code, supported methods and existing
              history before enabling writes. A failed read should stop setup.
              It cannot establish that a contract is empty.
            </li>
            <li>
              Review the network, wallet and contract in both the extension and
              signing page. The page currently looks up the address by network.
              We would update both ends to agree on the exact destination and
              block a mismatch before requesting a signature.
            </li>
            <li>
              Publish a test entry and verify it from another profile. Keep the
              network, contract address and wallet with your recovery
              instructions. Changing destinations would require a separate
              migration and would leave previously published entries on the old
              contract.
            </li>
          </ol>
        </details>
        <p className="mt-6">
          For the current workflow, see{" "}
          <Link href="/guide#preview-G05">
            publishing updates and checking a missing transaction
          </Link>
          .
        </p>
        <a href="#topics">← All roadmap features</a>
      </section>
    </article>
  );
}
