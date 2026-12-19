"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { wallet } from "./links";

export default function Header() {
  const path = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <header className="mast">
      <div
        className="wrap bar"
        onKeyDown={(e) => {
          if (open && e.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <Link className="brand" href="/home" onClick={() => setOpen(false)}>
          <svg
            aria-hidden="true"
            width="34"
            height="38"
            viewBox="0 0 34 38"
            fill="none"
          >
            <path
              fill="#bbabff"
              fillRule="evenodd"
              d="M17 1 33 10v18l-13 7.4V23a6 6 0 1 0-6 0v12.4L1 28V10L17 1Z"
            />
            <path d="M1 10 12 16a6 6 0 0 0 2 7v12.4L1 28Z" fill="#8b74e7" />
          </svg>
          Keyvault <span>Beta</span>
        </Link>
        <button
          ref={toggle}
          className="toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          aria-label="Main"
          className={open ? "expanded" : ""}
        >
          {Object.entries({
            "how-it-works": "How it works",
            "home#design": "Math & design",
            guide: "User guide",
            "next-release": "0.7.0 preview",
            roadmap: "Roadmap",
            reliability: "Security",
            pricing: "Pricing",
            about: "About",
            faq: "FAQ",
          }).map(([slug, label]) => (
            <Link
              href={"/" + slug}
              key={slug}
              aria-current={path === "/" + slug ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a className="outline-link" href={wallet}>
            Open wallet sync <ArrowUpRight size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}
