import Link from "next/link";
import { repo, store } from "./links";
export default function Footer() {
  return (
    <footer className="wrap foot">
      <span>© {new Date().getFullYear()} Keyvault</span>
      <a href={store}>Chrome Web Store</a>
      <a href={repo}>GitHub</a>
      <Link href="/security">Security</Link>
      <Link href="/terms">Terms &amp; Conditions</Link>
    </footer>
  );
}
