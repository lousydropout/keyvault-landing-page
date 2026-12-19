import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Chrome,
  Github,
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
import { store, releaseZip, papers } from "@/components/links";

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
    Github,
    "Sync with GitHub",
    "Keep an encrypted copy in a private repository you own. Keyvault checks for changes while the panel is open and unlocked. No wallet required.",
    "Set up a repository",
    "github",
  ],
  [
    KeyRound,
    "Sign in from one place",
    "Fill a password, copy a one-time code or approve a passkey on a compatible site. Review the site and account before you sign in.",
    "Explore sign-in options",
    "logins",
  ],
  [
    ShieldCheck,
    "Choose when to unlock",
    "Start with a five-minute lock. On a personal device, you can remember access for a set time or until the browser restarts or the screen locks.",
    "Compare lock settings",
    "protection",
  ],
] as const;

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">
            <span />
            Chrome &amp; Brave · 0.5.0
          </p>
          <h1>
            Your logins.
            <br />
            <em>Your storage.</em>
          </h1>
          <p className="intro">
            Keep passwords, passkeys and one-time codes in Chrome’s side panel.
            Sync your encrypted vault to a private GitHub repository or publish
            updates with your wallet.
          </p>
          <div className="actions">
            <a href={store} className="primary">
              <Chrome size={18} /> Install from Chrome Web Store{" "}
              <ArrowUpRight size={15} />
            </a>
            <a href={releaseZip} className="textlink">
              <Download size={18} /> Download 0.5.0 ZIP
            </a>
          </div>
          <p className="fine">
            <Link href="/next-release">
              0.7.0 preview (unreleased) · S3 backups and recovery
            </Link>
            <Link href="/guide">Find step-by-step instructions</Link>
            <span>
              Already on 0.2.0?{" "}
              <Link href="/docs">Read the extension guide</Link>
            </span>
          </p>
          <a className="textlink mt-5 text-[var(--iris)]" href="#design">
            Explore the math and design <ArrowRight size={16} />
          </a>
        </div>
        <Preview />
      </section>
      <Design />
      <KeySearch />
      <section className="steps">
        <Link
          className="textlink float-right text-[var(--iris)] max-md:float-none max-md:mb-6"
          href="/how-it-works"
        >
          Try the interactive demo <ArrowRight size={17} />
        </Link>
        <p className="eyebrow">Inside version 0.5.0</p>
        <h2>From your first login to your next device</h2>
        <div className="columns">
          {features.map(([Icon, title, body, label, anchor]) => (
            <div key={anchor}>
              <div className="stepicon">
                <Icon size={27} />
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
              <Link href={"/preview#" + anchor}>
                {label} <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>
      <aside className="callout">
        <div>
          <h2>Already using Keyvault with a wallet?</h2>
          <p>
            Save your encryption key and an encrypted export before upgrading.
            <br />
            You can keep Astar or Base, or move your vault to GitHub in 0.5.0.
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
          Try three 0.7.0 preview scenarios about storage, edits and exports{" "}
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
