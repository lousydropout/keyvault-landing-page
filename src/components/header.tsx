"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
  ChevronDown,
  BookOpen,
  Code2,
  Sigma,
  ShieldCheck,
  Layers,
  PlayCircle,
  Compass,
  HelpCircle,
  Github,
  LifeBuoy,
  Sparkles,
} from "lucide-react";
import { wallet, repo } from "./links";

const groups = [
  [
    "Under the hood",
    [
      [
        PlayCircle,
        "How it works",
        "Try encrypting a sample login",
        "/how-it-works",
      ],
      [
        Layers,
        "Math & design",
        "Explore how the vault fits together",
        "/home#design",
      ],
      [
        ShieldCheck,
        "Security & reliability",
        "Review tests and known limitations",
        "/reliability",
      ],
      [
        BookOpen,
        "White paper",
        "Learn who can read your logins",
        "/papers/white-paper",
      ],
      [
        Code2,
        "Technical paper",
        "Trace storage and browser checks",
        "/papers/technical-paper",
      ],
      [
        Sigma,
        "Mathematics",
        "Follow the cryptography step by step",
        "/papers/mathematics",
      ],
    ],
  ],
  [
    "Resources",
    [
      [
        Compass,
        "Interactive user guide",
        "Find instructions for your version",
        "/guide",
      ],
      [HelpCircle, "FAQ", "Get answers to common questions", "/faq"],
      [
        Sparkles,
        "Keyvault 0.7.0",
        "Install, upgrade and verify backups",
        "/next-release",
      ],
      [Github, "GitHub", "Browse the source code", repo],
      [LifeBuoy, "Support", "Get help or report a problem", "/about#support"],
    ],
  ],
] as const;

export default function Header() {
  const path = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  function close() {
    bar.current
      ?.querySelectorAll<HTMLDetailsElement>("details[open]")
      .forEach((d) => (d.open = false));
    setOpen(false);
  }
  useEffect(() => {
    function dismiss(e: Event) {
      if (e.target instanceof Node && !bar.current?.contains(e.target)) close();
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);
  return (
    <header className="mast">
      <div
        ref={bar}
        className="wrap bar"
        onKeyDown={(e) => {
          if (e.key !== "Escape") return;
          const group =
            bar.current?.querySelector<HTMLDetailsElement>("details[open]");
          if (group) {
            group.open = false;
            group.querySelector("summary")?.focus();
          } else if (open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <Link className="brand" href="/home" onClick={close}>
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
          onClick={() => (open ? close() : setOpen(true))}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          aria-label="Main"
          className={open ? "expanded" : ""}
        >
          {groups.map(([title, links]) => (
            <details
              key={title}
              className="nav-group"
              name="main-navigation"
              onBlur={(e) => {
                if (
                  e.relatedTarget instanceof Node &&
                  // Collapsing here would move a mobile tap target before click.
                  toggle.current?.offsetWidth === 0 &&
                  !e.currentTarget.contains(e.relatedTarget)
                )
                  e.currentTarget.open = false;
              }}
            >
              <summary
                className={
                  links.some(([, , , href]) => href === path)
                    ? "current"
                    : undefined
                }
              >
                {title}
                <ChevronDown size={15} aria-hidden="true" />
              </summary>
              <div className="nav-panel">
                {links.map(([Icon, label, description, href]) => {
                  const content = (
                    <>
                      <Icon size={19} aria-hidden="true" />
                      <span>
                        {label}
                        {href === repo && (
                          <ArrowUpRight
                            size={14}
                            className="inline ml-1"
                            aria-hidden="true"
                          />
                        )}
                        <small>{description}</small>
                      </span>
                    </>
                  );
                  return href.startsWith("/papers/") || href === repo ? (
                    <a key={href} href={href} onClick={close}>
                      {content}
                    </a>
                  ) : (
                    <Link
                      key={href}
                      href={href}
                      aria-current={path === href ? "page" : undefined}
                      onClick={close}
                    >
                      {content}
                    </Link>
                  );
                })}
              </div>
            </details>
          ))}
          {Object.entries({
            roadmap: "Roadmap",
            pricing: "Pricing",
            about: "About",
          }).map(([slug, label]) => (
            <Link
              href={"/" + slug}
              key={slug}
              aria-current={path === "/" + slug ? "page" : undefined}
              onClick={close}
            >
              {label}
            </Link>
          ))}
          <a className="outline-link" href={wallet} onClick={close}>
            Open wallet sync <ArrowUpRight size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}
