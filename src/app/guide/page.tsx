import Scenarios from "./scenarios";
import Storage from "./storage";
import History from "./history";
import Link from "next/link";
import { repo } from "@/components/links";
import Walkthrough from "./walkthrough";
import Recovery from "./recovery";
import styles from "./guide.module.css";

export const metadata = {
  title: "Interactive user guide | Keyvault",
  description:
    "Find instructions for your version, practice vault recovery and learn which files to keep.",
};
export default function Guide() {
  return (
    <article className={styles.guide}>
      <p className="eyebrow">Interactive guide</p>
      <h1>What do you want to do?</h1>
      <p>
        New here? Start with the storage chooser below. Already using Keyvault?
        Select the version shown beside the logo, then search for a task.
      </p>
      <p>
        Practice with fictional data. <a href="#recovery">Try recovery</a>
        {" · "}
        <a href="#history">Explore encrypted history</a>
        {" · "}
        <a href="#scenarios">Compare risks, edits and exports</a>
      </p>
      <noscript>
        <p>
          Interactive examples require JavaScript. Expand a task below for the
          same instructions, or open the{" "}
          <a href="/docs">0.2.0 extension guide</a>.
        </p>
      </noscript>
      <Storage />
      <Walkthrough />
      <section id="recovery" className={styles.lab}>
        <p className="eyebrow">Try a scenario · Cloud vaults</p>
        <h2>Could you recover on a new device?</h2>
        <p>
          Imagine losing your laptop. To read your logins again, you need the
          original vault key and a copy of the encrypted records. If the copy is
          online, you also need access to storage.
        </p>
        <noscript>
          <p>
            For recovery, find your original key and an independent copy of the
            encrypted history. See <a href="/preview#restore">GitHub restore</a>{" "}
            or <a href="/next-release#restore">preview recovery options</a>.
          </p>
        </noscript>
        <p>
          Try unchecking the key file, then check whether you can still unlock
          the original browser. Watch how the next step changes. This example
          never opens your files.
        </p>
        <Recovery />
      </section>
      <History />
      <Scenarios />
      <section className={styles.manuals}>
        <h2>Chromium extension guides</h2>
        <p>
          In Chrome or Brave, open the Keyvault side panel and match the version
          beside the logo to a guide below.
        </p>
        <nav aria-label="Chromium extension guides">
          <Link href="/preview">Version 0.5.0</Link>
          <Link href="/docs">Version 0.2.0</Link>
          <Link href="/next-release">Version 0.7.0 · Unreleased preview</Link>
        </nav>
        <nav aria-label="Other resources">
          <a href={repo + "/blob/main/mobile/docs/user-guide.md"}>
            Mobile app guide · Preview
          </a>
          <Link href="/how-it-works">Try the encryption demo</Link>
          <Link href="/about#support">Get help</Link>
        </nav>
      </section>
    </article>
  );
}
