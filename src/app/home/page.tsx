import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Chrome,
  Github,
  KeyRound,
  ShieldCheck,
} from "lucide-react";
import Preview from "@/components/preview";
import { store } from "@/components/links";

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
            Keyvault 0.5.0 · Preview
          </p>
          <h1>
            Your logins.
            <br />
            <em>Your storage.</em>
          </h1>
          <p className="intro">
            Keep passwords, passkeys and one-time codes in Chrome’s side panel.
            With the 0.5.0 preview, you can sync your encrypted vault to your
            own private GitHub repository.
          </p>
          <div className="actions">
            <Link href="/preview" className="primary">
              Explore 0.5.0 <ArrowRight size={19} />
            </Link>
            <a href={store} className="textlink">
              <Chrome size={18} /> Get 0.2.0 for Chrome{" "}
              <ArrowUpRight size={15} />
            </a>
          </div>
          <p className="fine">
            The Chrome Web Store version uses a wallet.{" "}
            <Link href="/docs">Read the 0.2.0 guide</Link>
          </p>
        </div>
        <Preview />
      </section>
      <section className="steps">
        <p className="eyebrow">What’s new in the preview</p>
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
    </>
  );
}
