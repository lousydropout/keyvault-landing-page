import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { papers } from "@/components/links";
import VaultDemo from "./vault-demo";
import styles from "./demo.module.css";

export const metadata = {
  title: "How Keyvault works | Interactive vault demo",
  description:
    "Encrypt a fictional login, compare GitHub and blockchain storage, and try restoring with the wrong key. No account needed.",
};

export default function HowItWorks() {
  return (
    <article className={styles.tour}>
      <p className="eyebrow">
        <span /> Interactive guide · Chrome 0.5.0
      </p>
      <h1>
        Follow a login <em>from save to restore.</em>
      </h1>
      <p className={styles.lead}>
        Try real encryption on a sample login. Both browsers and the storage
        service are simulated in this tab. No account, wallet or upload
        required.
      </p>
      <VaultDemo />
      <div className="reading">
        <Link href="/guide#recovery">
          Try losing a key, a browser or access to storage →
        </Link>
        <p>
          <Link href="/guide#scenarios">
            Explore storage risks, conflicting edits and exports →
          </Link>
        </p>
      </div>
      <section className="reading">
        <h2>What would I need on a new computer?</h2>
        <p>
          Keep the original <strong>vault key file</strong> and access to a
          recent copy of the encrypted records. Store them separately. The
          browser recovery code resets a forgotten passphrase while the original
          profile data exists. It can’t replace the key after logout.
        </p>
        <p>
          For a private GitHub vault, you need repository access to fetch the
          file. Once you have a copy, the original backup secret provides the
          encryption and signing keys. The local passphrase protects the browser
          profile. It doesn’t protect the downloaded key file.
        </p>
        <nav aria-label="Setup instructions">
          <Link href="/preview#github">Set up GitHub</Link>
          <Link href="/preview#wallet">Publish with a wallet</Link>
          <Link href="/preview#restore">Restore a vault</Link>
        </nav>
        <h2>What does the demo leave out?</h2>
        <p>
          This example uses Web Crypto and a temporary AES-256-GCM key. The
          encrypted sample includes an authentication tag. Refreshing the page
          discards the demo state. The extension also protects local storage,
          derives portable keys and tracks edits. GitHub vaults sign the
          encrypted history. Wallet publication verifies transactions on the
          selected network.
        </p>
        <nav aria-label="Project papers">
          {[
            ["White paper", "white-paper"],
            ["Mathematics", "mathematics"],
            ["Technical paper", "technical-paper"],
          ].map(([title, file]) => (
            <a key={file} href={papers + file}>
              {title} <ArrowUpRight className="inline" size={15} />
            </a>
          ))}
        </nav>
      </section>
    </article>
  );
}
