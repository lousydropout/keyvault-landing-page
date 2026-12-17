import Link from "next/link";
export const metadata = { title: "Pricing and network fees | Keyvault" };
export default function Pricing() {
  return (
    <article className="reading">
      <p className="eyebrow">Pricing</p>
      <h1>Free to use. Pay the network when you publish.</h1>
      <p className="lead">
        Keyvault charges no subscription or storage fee. Saving, editing and
        filling passwords in your browser costs nothing.
      </p>
      <h2>What costs money?</h2>
      <p>
        Publishing encrypted changes requires a blockchain transaction. You pay
        the network in <strong>ASTR on Astar</strong> or{" "}
        <strong>ETH on Base</strong>. Keyvault receives none of that fee.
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
        Yes. Until you publish, pending changes are local to that browser.{" "}
        <Link href="/docs#files">Export an encrypted copy</Link> before
        switching browsers or removing the extension.
      </p>
      <Link href="/docs#sync">How to back up your changes →</Link>
    </article>
  );
}
