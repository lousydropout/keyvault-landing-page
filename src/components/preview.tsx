"use client";
import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Fingerprint,
  GitBranch,
  Github,
  KeyRound,
  LockKeyhole,
  ShieldCheck,
  UserRound,
  Globe,
  RefreshCw,
  Mail,
} from "lucide-react";

const tabs = [
  ["Login", KeyRound],
  ["Passkey", Fingerprint],
  ["GitHub", Github],
] as const;
const examples = [
  {
    title: "studio.example",
    rows: [
      [UserRound, "Username", "alex@studio.example"],
      [LockKeyhole, "Password", "••••••••••••"],
    ],
    note: "Encrypted in your browser",
  },
  {
    title: "Sign in with a passkey",
    rows: [
      [Globe, "Website", "https://studio.example"],
      [Mail, "Account", "alex@studio.example"],
      [Fingerprint, "Sign-in method", "Saved passkey"],
    ],
    note: "Review the site and account before signing in",
  },
  {
    title: "Verified on GitHub",
    rows: [
      [Github, "Private repository", "alex/keyvault"],
      [GitBranch, "Branch", "main"],
      [RefreshCw, "Last sync", "All changes synced"],
    ],
    note: "Keep your backup key outside the repository",
  },
] as const;

function SampleCode() {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setElapsed((t) => (t + 1) % 90), 1000);
    return () => clearInterval(timer);
  }, []);
  const remaining = 30 - (elapsed % 30);
  return (
    <div className="entry sample-code">
      <span aria-hidden="true">
        <svg viewBox="0 0 36 36" width="36" height="36">
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="#25494d"
            strokeWidth="2.5"
          />
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            pathLength="30"
            strokeDasharray={remaining + " 30"}
            transform="rotate(-90 18 18)"
          />
        </svg>
        {remaining}
      </span>
      <div>
        <small>One-time code</small>
        <strong>
          {["482 106", "261 895", "704 312"][Math.floor(elapsed / 30)]}
        </strong>
      </div>
    </div>
  );
}

export default function Preview() {
  const [index, select] = useState(0);
  const example = examples[index];
  return (
    <section
      className="stage"
      aria-label="Interactive preview with fictional data"
    >
      <div className="panel">
        <div className="rail">
          <ShieldCheck size={21} /> Keyvault
          <span>0.5.0 preview</span>
        </div>
        <div className="switcher" role="group" aria-label="Preview section">
          {tabs.map(([label, Icon], i) => (
            <button
              key={label}
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>
        <div className="example">
          <div className="example-title" aria-live="polite">
            {example.title}
            <small>Demo</small>
          </div>
          {example.rows.map(([Icon, name, value]) => (
            <div className="entry" key={name}>
              <span>
                <Icon size={18} />
              </span>
              <div>
                <small>{name}</small>
                {value}
              </div>
            </div>
          ))}
          {index === 0 && <SampleCode />}
        </div>
        <div className="note">
          {index === 2 ? <CheckCircle2 size={15} /> : <LockKeyhole size={14} />}
          {example.note}
        </div>
      </div>
    </section>
  );
}
