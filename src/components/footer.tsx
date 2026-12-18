import Link from "next/link";
import { repo, store, privacy } from "./links";
export default function Footer() {
  return (
    <footer className="wrap foot">
      <span>© {new Date().getFullYear()} Keyvault</span>
      <a href={store}>Chrome Web Store</a>
      <a href={repo}>GitHub</a>
      <Link href="/home#papers">Papers</Link>
      <Link href="/security">Security</Link>
      <a href={privacy}>Privacy policy</a>
      <Link href="/terms">Terms &amp; Conditions</Link>
    </footer>
  );
}
