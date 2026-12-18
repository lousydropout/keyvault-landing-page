import Link from "next/link";
import { repo } from "@/components/links";
export const metadata = { title: "About the project | Keyvault" };

export default function About() {
  return (
    <article className="reading">
      <p className="eyebrow">About Keyvault</p>
      <h1>About the project</h1>
      <p className="lead">
        Keyvault is a password manager for people who want to keep their own
        encryption key and choose where to back up their logins.
      </p>
      <p>
        I’m Vincent Chan, also known as{" "}
        <a href="https://github.com/lousydropout">lousydropout</a>. I’m a cloud
        developer and a graduate of the{" "}
        <a href="https://kodadot.xyz/ahp/gallery/56-6">
          Polkadot Blockchain Academy at Berkeley
        </a>
        . Keyvault is my open-source, not-for-profit project.
      </p>
      <h2>How it works</h2>
      <p>
        Keyvault 0.2.0 encrypts passwords in your browser. You decide when to
        publish encrypted updates to Astar or Base. Your wallet approves the
        transaction. Your encryption key lets you read the records again.
      </p>
      <p>
        That choice comes with responsibility. The blockchain keeps a public
        history of encrypted updates. I can’t recover a lost key or remove past
        transactions.{" "}
        <Link href="/docs#encryption">Learn how to protect your key</Link>.
      </p>
      <p>
        The <Link href="/preview">0.5.0 preview</Link> adds a private GitHub
        repository as a storage option. You can sync and restore without a
        wallet. Keep the vault key file somewhere separate from the repository.
      </p>
      <p>
        <Link href="/home#papers">
          Read the white paper, mathematics and technical paper
        </Link>{" "}
        for the design, limits and verification steps.
      </p>
      <h2>Where it started</h2>
      <p>
        I submitted an early version to the{" "}
        <a href="https://www.blog.encode.club/polkadot-ink-hackathon-powered-by-encode-club-prizewinners-and-summary-0ee9efac42ea#a067">
          2023 Polkadot ink! Hackathon
        </a>
        . The project didn’t place in the Astar bounty track, but Sofiya
        Vasylyeva at Astar kept checking in and encouraging me to continue.
      </p>
      <p>
        I developed Keyvault as part of Astar’s Unstoppable Community Grant
        program.
      </p>
      <h2>Explore the code</h2>
      <p>
        You can <a href={repo}>read the source on GitHub</a> or{" "}
        <a href={repo + "/issues"}>report a problem</a>. Keep passwords, key
        files and recovery phrases out of public reports.
      </p>
    </article>
  );
}
