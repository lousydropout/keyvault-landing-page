import Link from "next/link";
import { Mail, KeyRound } from "lucide-react";
import { Draft, Shares } from "./examples";

export const metadata = {
  title: "Roadmap | Keyvault",
  description:
    "Explore private messages in the Keyvault extension and proposed customizable recovery for a lost vault key.",
};
export default function Roadmap() {
  return (
    <article className="reading">
      <p className="eyebrow">Product roadmap</p>
      <h1>What’s next for Keyvault?</h1>
      <p className="lead">
        Send a private message through the inbox you already use. Recover a lost
        vault key without trusting any one person with a complete copy.
      </p>
      <p>
        These are development priorities. Release dates are open. Check the{" "}
        <Link href="/guide">version guide</Link> for features you can use today.
      </p>
      <nav aria-label="Roadmap topics">
        <a href="#messages">Private messages</a>
        <a href="#recovery">Shared recovery</a>
      </nav>
      <section id="messages">
        <h2>
          <Mail aria-hidden="true" className="inline text-[var(--iris)] mr-2" />
          Private messages in email and chat
        </h2>
        <p className="eyebrow">In development · 0.7.0 preview</p>
        <p>
          Imagine sending a door code to a friend through Gmail. Write it inside
          Keyvault, sign and encrypt it for your friend, then paste only the
          encrypted block into the email. Your friend opens it in Keyvault and
          checks your signature.
        </p>
        <p>
          The development build already supports{" "}
          <Link href="/guide#preview-H01">
            verifying a contact’s OpenPGP key
          </Link>{" "}
          and{" "}
          <Link href="/guide#preview-H04">signing and reading messages</Link>.
          Compare the full fingerprint over a trusted call before sending. Our
          next goal is to make that workflow easier to follow from your inbox
          while keeping readable text inside the extension.
        </p>
        <Draft />
        <p>
          Keep the subject generic. Gmail can still see addresses, subject and
          timing. Separate attachments, quoted replies and anything typed into
          Gmail remain outside this protection. Anyone with access to either
          unlocked device may see the message.
        </p>
        <h3 className="text-white font-semibold mt-7">
          How a conversation would work
        </h3>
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
      </section>
      <section id="recovery">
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
        <h3 className="text-white font-semibold mt-7">
          From setup to a new computer
        </h3>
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
      </section>
    </article>
  );
}
