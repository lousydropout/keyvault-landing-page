import Link from "next/link";
import { repo, store, privacy } from "./links";
export default function Footer() {
  return (
    <footer className="wrap foot">
      <span>© {new Date().getFullYear()} Keyvault</span>
      <a href={store}>Chrome Web Store</a>
      <a href={repo}>GitHub</a>
      <Link href="/guide">User guide</Link>
      <Link href="/roadmap">Roadmap</Link>
      <Link href="/home#papers">Papers</Link>
      <Link href="/reliability">Security &amp; Reliability</Link>
      <Link href="/about#support">Support</Link>
      <a href={privacy}>Privacy policy</a>
      <Link href="/terms">Terms &amp; Conditions</Link>
    </footer>
  );
}
