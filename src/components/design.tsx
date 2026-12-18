"use client";

import { useState } from "react";
import { ArrowRight, KeyRound, GitMerge, Timer, ArrowDown } from "lucide-react";
import styles from "./design.module.css";

const examples = [
  [
    KeyRound,
    "Key derivation",
    "mathematics#2-a-portable-vault-has-a-separate-root",
    "Follow the derivation",
  ],
  [
    GitMerge,
    "Sync conflicts",
    "technical-paper#concurrent-edits-and-lost-replies",
    "Trace the merge algorithm",
  ],
  [
    Timer,
    "One-time codes",
    "mathematics#5-one-time-codes",
    "Work through the code",
  ],
] as const;

function Derivation() {
  return (
    <>
      <div>
        <h3>One secret, two keys</h3>
        <p>
          A new vault starts with 32 random bytes. HKDF turns them into separate
          keys for encrypting records and signing history. The label selects
          which key to derive.
        </p>
        <p className={styles.formula}>
          D(t) = HMAC<sub>SHA-256</sub>(P, t ∥ 0x01)
        </p>
        <p>
          Here P is the extracted key, t is the label and ∥ joins the bytes. The
          diagram shows abbreviated outputs for public test data.
        </p>
      </div>
      <div className={styles.diagram}>
        <small>Test secret · 32 bytes</small>
        <code>00 01 02 03 … 1e 1f</code>
        <ArrowDown size={17} />
        <small>Extract · HKDF-SHA-256</small>
        <code>P = 3f108af0…f4bfd47f</code>
        <div className={styles.fork}>
          <div>
            <small>master/aes-256-gcm</small>
            <strong>Encryption key</strong>
            <code>4dfd1e6d…bf22d30b</code>
          </div>
          <div>
            <small>master/ed25519</small>
            <strong>Signing seed</strong>
            <code>56746280…31f3a3a8</code>
          </div>
        </div>
      </div>
    </>
  );
}

function Merge() {
  const [choice, setChoice] = useState("");
  return (
    <>
      <div>
        <h3>Two browsers, one login</h3>
        <p>
          Both start at revision A. Your laptop saves B to GitHub while the
          desktop edits the same login offline. Desktop revision C has a later
          timestamp. Which password did the website actually accept?
        </p>
        <p>
          Keyvault asks you to choose. It keeps both edits in history and
          appends the decision as a new revision.
        </p>
      </div>
      <div className={styles.diagram}>
        <small>Last verified history</small>
        <code>[ A ]</code>
        <div className={styles.fork}>
          {["B", "C"].map((value, i) => (
            <div key={value}>
              <small>{i ? "Desktop" : "GitHub"}</small>
              <code>[ A, {value} ]</code>
              <button
                aria-pressed={choice === value}
                onClick={() => setChoice(value)}
              >
                Keep {value}
              </button>
            </div>
          ))}
        </div>
        <p aria-live="polite">
          {choice ? (
            <>
              Merged history <code>[ A, B, C, {choice}′ ]</code>
            </>
          ) : (
            "Choose a revision to resolve the conflict."
          )}
        </p>
      </div>
    </>
  );
}

// RFC 4226 Appendix D. The example never takes the user's own secret.
const digests = [
  "cc93cf18508d94934c64b65d8ba7667fb7cde4b0",
  "75a48a19d4cbe100644e8ac1397eea747a2d33ab",
  "0bacb7fa082fef30782211938bc1c5e70416ff44",
  "66c28227d03a2d5529262ff016a1e6ef76557ece",
];
function Codes() {
  const [seconds, setSeconds] = useState(59);
  const counter = Math.floor(seconds / 30);
  const digest = digests[counter];
  const offset = parseInt(digest.slice(-1), 16);
  const block = digest.slice(offset * 2, offset * 2 + 8);
  const integer = parseInt(block, 16) & 0x7fffffff;
  return (
    <>
      <div>
        <h3>Why the code changes</h3>
        <p>
          Move the clock across a 30-second boundary. TOTP uses the time step as
          the counter. The last digit of the hexadecimal HMAC selects four bytes
          from the digest.
        </p>
        <p className={styles.formula}>
          c = ⌊{seconds} / 30⌋ = {counter}
        </p>
        <label>
          Seconds since the Unix epoch · {seconds}
          <input
            type="range"
            min="0"
            max="119"
            value={seconds}
            onChange={(e) => setSeconds(Number(e.target.value))}
          />
        </label>
      </div>
      <div className={styles.diagram}>
        <small>HMAC-SHA-1 · RFC 4226 test secret</small>
        <code>
          {digest.slice(0, offset * 2)}
          <mark>{block}</mark>
          {digest.slice(offset * 2 + 8)}
        </code>
        <ArrowDown size={17} />
        <small>Byte offset {offset} · Clear the high bit</small>
        <code>{integer} mod 1,000,000</code>
        <strong className={styles.otp} aria-live="polite">
          {String(integer % 1000000).padStart(6, "0")}
        </strong>
      </div>
    </>
  );
}

export default function Design() {
  const [selected, setSelected] = useState(0);
  const [, , target, label] = examples[selected];
  return (
    <section id="design" className={"steps " + styles.section}>
      <p className="eyebrow">Math &amp; design</p>
      <h2>Inside the vault</h2>
      <div className={styles.tabs} role="group" aria-label="Design examples">
        {examples.map(([Icon, title], i) => (
          <button
            key={title}
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
          >
            <Icon size={17} />
            {title}
          </button>
        ))}
      </div>
      <div className={styles.body}>
        {selected === 0 ? (
          <Derivation />
        ) : selected === 1 ? (
          <Merge />
        ) : (
          <Codes />
        )}
        <a className="textlink" href={"/papers/" + target}>
          {label} <ArrowRight size={16} />
        </a>
      </div>
      <div className={styles.more}>
        <a href="#key-search">Try the AES key search estimate ↓</a>
        <a href="/papers/mathematics">Mathematics</a>
        <a href="/papers/technical-paper">Technical design</a>
        <a href="/papers/white-paper">White paper</a>
      </div>
    </section>
  );
}
