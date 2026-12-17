import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Chrome,
  KeyRound,
  PanelsTopLeft,
  Wallet,
} from "lucide-react";
import Preview from "@/components/preview";
import { store } from "@/components/links";

const steps = [
  [
    KeyRound,
    "Save your key",
    "Enter your public wallet address in the extension. Download the encryption key and keep a private copy outside your browser.",
    "Back up your key",
    "encryption",
  ],
  [
    PanelsTopLeft,
    "Save a login",
    "Add a username and password in Keyvault. Open the extension on that site to fill the login form.",
    "Add a credential",
    "logins",
  ],
  [
    Wallet,
    "Back up on-chain",
    "Choose Astar or Base. Keyvault encrypts your updates in the browser. Review the network fee in your wallet before you approve.",
    "Follow the sync guide",
    "sync",
  ],
] as const;

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">
            <span />
            Open-source password manager
          </p>
          <h1>
            Your passwords.
            <br />
            <em>Your key.</em>
          </h1>
          <p className="intro">
            Save and fill logins in your browser. Keyvault encrypts your
            passwords before you back them up on Astar or Base. You keep the
            key.
          </p>
          <div className="actions">
            <a href={store} className="primary">
              <Chrome size={20} />
              Install for Chrome or Brave
            </a>
            <Link href="/docs" className="textlink">
              Setup guide <ArrowRight size={17} />
            </Link>
          </div>
          <p className="fine">Free on desktop · On-chain backups cost gas</p>
        </div>
        <Preview />
      </section>
      <section className="steps">
        <p className="eyebrow">How it works</p>
        <h2>From setup to your first backup</h2>
        <div className="columns">
          {steps.map(([Icon, title, body, label, anchor], i) => (
            <div key={anchor}>
              <div className="stepicon">
                <Icon size={25} /> <span>0{i + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
              <Link href={"/docs#" + anchor}>
                {label} <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>
      <aside className="callout">
        <div>
          <h2>Moving to another browser?</h2>
          <p>
            Your wallet identifies the vault. You also need your original
            encryption key to read it.
          </p>
        </div>
        <Link href="/docs#restore" className="outline-link">
          Restore a vault <ArrowUpRight size={17} />
        </Link>
      </aside>
    </>
  );
}
