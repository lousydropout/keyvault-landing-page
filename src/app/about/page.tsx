import Link from "next/link";
import { repo } from "@/components/links";

export const metadata = {
  title: "About Keyvault",
  description:
    "How Vincent Chan’s hackathon project grew into an open-source password manager that lets you keep your vault key and choose where to store encrypted records.",
};

export default function About() {
  return (
    <article className="reading">
      <p className="eyebrow">About Keyvault</p>
      <h1>How Keyvault started</h1>
      <p className="lead">
        I’m Vincent Chan, a cloud developer and the creator of Keyvault. It’s an
        open-source, not-for-profit password manager that lets you keep your own
        encryption key and choose where to store your logins.
      </p>
      <p>
        I graduated from the Polkadot Blockchain Academy at Berkeley. In 2023, I
        entered an early version of Keyvault in the Polkadot ink! Hackathon. My
        entry didn’t place in the Astar bounty track, but Sofiya Vasylyeva at
        Astar kept checking in and encouraging me to keep building.
      </p>
      <p>
        I continued developing Keyvault through Astar’s Unstoppable Community
        Grant program.
      </p>

      <h2>What it means to hold your own key</h2>
      <p>
        Keyvault encrypts your records in your browser. You can publish
        encrypted updates to Astar or Base by approving transactions in your
        wallet. The <Link href="/guide#preview-B01">GitHub option</Link> lets
        you sync with a private repository instead, without a wallet.
      </p>
      <p>
        If you lose your laptop, you can restore your vault with the original
        key file and a copy of your encrypted records. I can’t replace a lost
        key, so keep the two files separately and{" "}
        <Link href="/next-release#restore">test a restore</Link> while your
        first browser still works.
      </p>

      <h2>Explore the project</h2>
      <p>
        Try the <Link href="/how-it-works">interactive walkthrough</Link> or{" "}
        <Link href="/home#design">explore the math and design</Link> behind
        encryption, sync and sign-in.
      </p>
      <h2 id="support">Get help or report a problem</h2>
      <p>
        For general questions,{" "}
        <a href={repo + "/issues"}>open a GitHub issue</a>. Include your
        browser, Keyvault version and steps to reproduce using fictional data.
        GitHub issues are public.
      </p>
      <p>
        For a suspected security issue,{" "}
        <a href="mailto:lousydropout@gmail.com">
          email the developer privately
        </a>
        . Leave passwords, tokens, recovery codes, key files and vault backups
        out of all reports. Check screenshots for sensitive details before
        sharing.
      </p>
    </article>
  );
}
