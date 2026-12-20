import Link from "next/link";
import {
  ArrowRight,
  Chrome,
  Database,
  Download,
  BookOpen,
  Sigma,
  Code2,
  KeyRound,
  ShieldCheck,
} from "lucide-react";
import Design from "@/components/design";
import KeySearch from "@/components/key-search";
import Preview from "@/components/preview";
import { store, latestZip, latestRelease, papers } from "@/components/links";

const publications = [
  [
    BookOpen,
    "White paper",
    "See who can read a password from the moment you save it to the moment you fill a form. Compare GitHub and blockchain storage.",
    "white-paper",
  ],
  [
    Sigma,
    "The mathematics",
    "Reproduce a signed snapshot, follow a passkey signature and compare classical and quantum search times for an AES-256 key.",
    "mathematics",
  ],
  [
    Code2,
    "Technical paper",
    "Trace the extension’s storage and fill checks, then see how the original append-only design works with numbered files and on-chain records.",
    "technical-paper",
  ],
] as const;

const features = [
  [
    Database,
    "Choose your storage",
    "Sync to a private GitHub repository or an S3-compatible bucket. Prefer a wallet? Publish encrypted updates to Astar or Base when you choose.",
    "Compare storage options",
    "/guide#storage",
  ],
  [
    ShieldCheck,
    "Check your backups",
    "Keep GitHub as your main vault and add an S3 backup. Run a deep check to see whether both copies contain the same history.",
    "Read a sample report",
    "/next-release#check",
  ],
  [
    KeyRound,
    "Practice recovery",
    "Imagine losing your laptop. See what you could recover with your vault key, saved files and access to storage.",
    "Try a recovery scenario",
    "/guide#recovery",
  ],
] as const;

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">
            <span />
            Keyvault 0.7.0 · Chrome &amp; Brave
          </p>
          <h1>
            Your logins.
            <br />
            <em>Your storage.</em>
          </h1>
          <p className="intro">
            Manage passwords, passkeys and one-time codes in your browser. Sync
            with GitHub or S3, keep an encrypted backup and check that it
            matches your vault.
          </p>
          <div className="actions">
            <a href={latestZip} className="primary">
              <Download size={18} /> Download 0.7.0 ZIP
            </a>
            <Link href="/next-release" className="textlink">
              Install or upgrade <ArrowRight size={16} />
            </Link>
          </div>
          <p className="fine">
            <a href={store}>
              <Chrome size={16} aria-hidden="true" className="inline mr-1" />
              Chrome Web Store · 0.5.0
            </a>
            <span>
              Already installed from the Store? Wait for the automatic update.
            </span>
            <a href={latestRelease}>Release notes and checksum</a>
            <Link href="/guide">User guide</Link>
          </p>
          <a className="textlink mt-5 text-[var(--iris)]" href="#design">
            Explore the math and design <ArrowRight size={16} />
          </a>
        </div>
        <Preview />
      </section>
      <section className="steps">
        <Link
          className="textlink float-right text-[var(--iris)] max-md:float-none max-md:mb-6"
          href="/how-it-works"
        >
          Try the interactive demo <ArrowRight size={17} />
        </Link>
        <p className="eyebrow">Inside Keyvault 0.7.0</p>
        <h2>From your first login to your next device</h2>
        <div className="columns">
          {features.map(([Icon, title, body, label, anchor]) => (
            <div key={anchor}>
              <div className="stepicon">
                <Icon size={27} />
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
              <Link href={anchor}>
                {label} <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>
      <Design />
      <KeySearch />
      <aside className="callout">
        <div>
          <h2>Upgrading from Keyvault 0.2.0?</h2>
          <p>
            Save your encryption key and an encrypted export before upgrading.
            <br />
            Keep Astar or Base, or move to GitHub or S3 in 0.7.0.
          </p>
        </div>
        <Link href="/docs#files" className="outline-link">
          Back up 0.2.0 <ArrowRight size={17} />
        </Link>
      </aside>
      <section className="steps papers" id="papers">
        <p className="eyebrow">Project papers · Security and storage</p>
        <h2>How Keyvault protects your logins</h2>
        <Link className="textlink text-[var(--iris)]" href="/guide#scenarios">
          Try three 0.7.0 scenarios about storage, edits and exports{" "}
          <ArrowRight size={17} />
        </Link>
        <div className="columns">
          {publications.map(([Icon, title, summary, file]) => (
            <div key={file}>
              <div className="stepicon">
                <Icon size={27} aria-hidden />
              </div>
              <h3>{title}</h3>
              <p>{summary}</p>
              <div className="paper-links">
                <a href={papers + file} aria-label={"Read online · " + title}>
                  Read online <ArrowRight size={16} />
                </a>
                <a
                  href={papers + file + ".pdf"}
                  download={"keyvault-" + file + ".pdf"}
                  aria-label={"Download " + title + " PDF"}
                >
                  <Download size={16} /> PDF
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
