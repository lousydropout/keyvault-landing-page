import Link from "next/link";
export default function NotFound() {
  return (
    <article className="reading">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>
        This link may have moved. Choose your version in the guide to find
        setup, sign-in and recovery steps.
      </p>
      <nav aria-label="Find a page">
        <Link href="/guide">Open the user guide</Link>
        <Link href="/home">Keyvault home</Link>
        <Link href="/about#support">Get help</Link>
      </nav>
    </article>
  );
}
