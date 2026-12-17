"use client";
import { useState } from "react";
import {
  KeyRound,
  RefreshCw,
  Settings,
  Mail,
  Cloud,
  Layers,
  LockKeyhole,
  Check,
  FileKey2,
  FileLock2,
} from "lucide-react";

const tabs = [
  ["Creds", KeyRound],
  ["Sync", RefreshCw],
  ["Settings", Settings],
] as const;
const examples = [
  {
    title: "Credentials",
    rows: [
      [Mail, "Mail", "alex@mail.example", "••••••••"],
      [Cloud, "Cloud drive", "alex@drive.example", "••••••••"],
      [Layers, "Workspace", "alex@work.example", "••••••••"],
    ],
    note: "Passwords stay masked in this demo",
  },
  {
    title: "Network status",
    rows: [
      [Check, "Astar", "Last update confirmed", "Synced"],
      [RefreshCw, "Base", "One change to back up", "Pending"],
    ],
    note: "Your wallet approves each transaction",
  },
  {
    title: "Backups",
    rows: [
      [FileKey2, "Encryption key", "Keep this file private", "JSON"],
      [FileLock2, "Password export", "Encrypted with your key", "JSON"],
    ],
    note: "Store the two files separately",
  },
] as const;

export default function Preview() {
  const [index, select] = useState(0);
  const example = examples[index];
  return (
    <section
      className="stage"
      aria-label="Interactive example with fictional data"
    >
      <div className="panel">
        <div className="rail">
          <i />
          <i />
          <i />
          <span>Keyvault preview</span>
        </div>
        <div className="switcher" role="group" aria-label="Preview section">
          {tabs.map(([label, Icon], i) => (
            <button
              key={label}
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>
        <div className="example" aria-live="polite">
          <div className="example-title">
            {example.title}
            <small>Sample data</small>
          </div>
          {example.rows.map(([Icon, name, detail, value]) => (
            <div className="entry" key={name}>
              <span>
                <Icon size={19} />
              </span>
              <div>
                {name}
                <small>{detail}</small>
              </div>
              <b>{value}</b>
            </div>
          ))}
        </div>
        <div className="note">
          <LockKeyhole size={14} />
          {example.note}
        </div>
      </div>
    </section>
  );
}
