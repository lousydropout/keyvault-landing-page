import Link from "next/link";
export const metadata = { title: "Pricing and network fees | Keyvault" };
export default function Pricing() {
  return (
    <article className="reading">
      <p className="eyebrow">Pricing</p>
      <h1>Free to use</h1>
      <p className="lead">
        Keyvault charges no subscription or storage fee. Saving, editing and
        filling passwords in your browser costs nothing.
      </p>
      <h2>Does GitHub sync have a network fee?</h2>
      <p>
        <Link href="/preview#github">Version 0.5.0</Link> can sync to a private
        repository without blockchain transactions. Your GitHub account limits
        apply.
      </p>
      <h2>What will S3 backups cost?</h2>
      <p>
        In the <Link href="/next-release">unreleased 0.7.0 preview</Link>, your
        storage provider may charge for requests, retained versions and
        downloads during verification or recovery.
      </p>
      <h2>What does a blockchain backup cost?</h2>
      <p>
        In the 0.2.0 release and in 0.5.0 blockchain mode, publishing encrypted
        changes requires a blockchain transaction. You pay the network in{" "}
        <strong>ASTR on Astar</strong> or <strong>ETH on Base</strong>. Keyvault
        receives none of that fee.
      </p>
      <h2>How much will I pay?</h2>
      <p>
        The fee depends on the network, current demand and the data you send.
        Several changes can go into one transaction. Larger updates may require
        several approvals.
      </p>
      <aside>
        Check the estimate in your wallet before each approval. Publishing to
        both networks means paying a separate fee on each one.
      </aside>
      <h2>Can I wait?</h2>
      <p>
        Yes. In 0.2.0, pending changes stay in that browser until you publish.{" "}
        <Link href="/docs#files">Export an encrypted copy</Link> before
        switching browsers or removing the extension.
      </p>
      <Link href="/docs#sync">How to back up your changes →</Link>
    </article>
  );
}
