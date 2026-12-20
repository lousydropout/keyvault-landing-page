import Link from "next/link";
import { repo, store, privacy, latestRelease } from "./links";
export default function Footer() {
  return (
    <footer className="wrap foot">
      <nav aria-label="Footer">
        <a href={store}>Chrome Web Store</a>
        <Link href="/guide">User guide</Link>
        <Link href="/home#papers">Papers</Link>
        <a href={repo}>GitHub</a>
        <a href={latestRelease}>Release notes</a>
        <Link href="/about#support">Support</Link>
        <Link href="/reliability">Security &amp; Reliability</Link>
        <Link href="/roadmap">Roadmap</Link>
      </nav>
      <div className="foot-legal">
        <span>© {new Date().getFullYear()} Keyvault</span>
        <a href={privacy}>Privacy policy</a>
        <Link href="/terms">Terms &amp; Conditions</Link>
      </div>
    </footer>
  );
}
