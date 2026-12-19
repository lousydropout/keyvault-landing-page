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
        Check the version beside the Keyvault logo. Follow along in the
        extension or app. <a href="#recovery">Try recovery</a>
        {" · "}
        <a href="#history">Explore encrypted history</a>
        {" · "}
        <a href="#scenarios">Compare risks, edits and exports</a>
      </p>
      <noscript>
        <p>
          Interactive examples require JavaScript. Expand a task below for the
          same instructions, or open the <a href="/docs">0.2.0 wallet guide</a>.
        </p>
      </noscript>
      <Storage />
      <Walkthrough />
      <section id="recovery" className={styles.lab}>
        <p className="eyebrow">Try a scenario · Cloud vaults</p>
        <h2>Could you recover on a new device?</h2>
        <p>
          Try a fictional situation. This exercise never opens files, connects
          to providers or checks a real vault.
        </p>
        <noscript>
          <p>
            For recovery, find your original key and an independent copy of the
            encrypted history. See <a href="/preview#restore">GitHub restore</a>{" "}
            or <a href="/next-release#restore">preview recovery options</a>.
          </p>
        </noscript>
        <Recovery />
      </section>
      <History />
      <Scenarios />
      <section className={styles.manuals}>
        <h2>Prefer a full guide?</h2>
        <nav aria-label="Version manuals">
          <Link href="/preview">0.5.0 desktop</Link>
          <Link href="/docs">0.2.0 wallet</Link>
          <Link href="/next-release">0.7.0 preview</Link>
          <a href={repo + "/blob/main/mobile/docs/user-guide.md"}>
            Mobile preview
          </a>
          <Link href="/how-it-works">Try the encryption demo</Link>
          <Link href="/about#support">Get help</Link>
        </nav>
      </section>
    </article>
  );
}
