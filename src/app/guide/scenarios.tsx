"use client";
import { useState } from "react";
import styles from "./guide.module.css";

const exportsList = [
  [
    "Encrypted login JSON",
    "A dated login snapshot",
    "Websites, usernames, passwords, login notes, linked sites, extra fields, passkeys and authenticator secrets with counters.",
    "History, standalone notes, site icons, earlier messaging records and sync connections stay out. Keep the matching vault key separately. Selecting JSON starts import immediately in the extension.",
    "F03",
  ],
  [
    "Vault key",
    "The key that opens your records",
    "The secret needed to decrypt matching vault data. Protect this download separately from every encrypted copy.",
    "No login records. You still need a recent encrypted export or access to storage. The browser passphrase does not protect a downloaded key.",
    "C01",
  ],
  [
    "Sync connections",
    "Access to existing storage",
    "Encrypted connection credentials and checkpoints. Use the same vault key and verify every destination.",
    "No login records. Restore reads them from the primary. A disconnected backup can block this route.",
    "C11",
  ],
  [
    "Checkpoint",
    "Evidence of a known revision",
    "A reference for detecting a history older than the one you saved for that location.",
    "No passwords or decryption key. It cannot tell you about later edits. Save another after sync.",
    "C01",
  ],
  [
    "Plaintext CSV",
    "Readable passwords",
    "Primary websites, usernames, passwords and notes. Anyone with the file can read them.",
    "Omits linked sites, extra sign-in mappings, authenticator secrets and passkeys. Delete temporary copies and empty the trash after checking the transfer.",
    "F03",
  ],
  [
    "Phone transfer",
    "A manual copy between devices",
    "Websites, usernames, passwords and notes. With 0.7.0 the phone also preserves linked sites, field mappings, authenticator secrets, HOTP counters and passkeys for backup only.",
    "Use the extension for codes and passkeys. Check counters before use. Favorites and Android links stay in the phone backup. An app-only login or multiline field blocks the whole export to the browser. Keep a phone backup. Mobile has no GitHub or S3 sync.",
    "F05",
  ],
  [
    "Authenticator backup",
    "Code generators only",
    "Encrypted account labels, secrets, code settings and next HOTP counters. Restore authenticators lets you review accounts with the same vault key.",
    "Excludes passwords, notes and passkeys. Check the latest counter before use. Keep the key separate and generate counter codes on only one device at a time.",
    "E06",
  ],
] as const;
function Exports() {
  const [index, setIndex] = useState(0);
  const [, title, inside, limits, task] = exportsList[index];
  return (
    <div className={styles.workspace}>
      <label className={styles.picker}>
        File to compare
        <select
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
        >
          {exportsList.map(([name], i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <div className={styles.steps} role="status" aria-atomic="true">
        <h3>{title}</h3>
        <b>What travels</b>
        <p>{inside}</p>
        <b>What to watch for</b>
        <p>{limits}</p>
        <a href={"#preview-" + task}>Open the walkthrough ↑</a>
      </div>
    </div>
  );
}
function Exposure() {
  const [key, setKey] = useState(false);
  const [records, setRecords] = useState(true);
  const [file, setFile] = useState(false);
  const [session, setSession] = useState(false);
  const exposed = key && (records || file);
  return (
    <div className={styles.workspace}>
      <fieldset className={styles.picker}>
        <legend>Someone has access to</legend>
        <label className={styles.choice}>
          <input
            type="checkbox"
            checked={records}
            onChange={(e) => setRecords(e.target.checked)}
          />
          Stored encrypted records
        </label>
        <label className={styles.choice}>
          <input
            type="checkbox"
            checked={file}
            onChange={(e) => setFile(e.target.checked)}
          />
          Encrypted connections file
        </label>
        <label className={styles.choice}>
          <input
            type="checkbox"
            checked={key}
            onChange={(e) => setKey(e.target.checked)}
          />
          Downloaded vault key
        </label>
        <label className={styles.choice}>
          <input
            type="checkbox"
            checked={session}
            onChange={(e) => setSession(e.target.checked)}
          />
          Unlocked Keyvault session
        </label>
      </fieldset>
      <div className={styles.steps} role="status" aria-atomic="true">
        <h3>
          {session
            ? "The open vault is at risk"
            : exposed
              ? "Treat matching logins as exposed"
              : key
                ? "The key needs protection"
                : "The login contents remain encrypted"}
        </h3>
        {session && (
          <p>
            Someone using the unlocked extension could reveal or fill logins.
            Lock it when stepping away. Clipboard copies and downloaded files
            can survive a lock.
          </p>
        )}
        {key && (
          <p>
            A local passphrase cannot protect a downloaded key. Anyone with that
            key can read matching encrypted copies, including old copies.
          </p>
        )}
        {file && (
          <p>
            {key
              ? "The key also opens the connection settings. Valid credentials could grant access to the remote vault."
              : "The connections file holds encrypted provider credentials. Opening it requires the matching key."}
          </p>
        )}
        {records && (
          <p>
            The provider can see file sizes and update times. A storage token
            can grant read or write access but cannot decrypt the logins by
            itself.
          </p>
        )}
        {!records && !key && !file && !session && (
          <p>
            Select an item to see what changes. Keep the vault key separate from
            backups.
          </p>
        )}
        {exposed && (
          <p>
            From a trusted device, revoke exposed access and replace affected
            passwords, passkeys and authenticator secrets.
          </p>
        )}
      </div>
    </div>
  );
}
function Changes() {
  const [chain, setChain] = useState(false);
  const [remove, setRemove] = useState(true);
  const [first, setFirst] = useState(true);
  const [time, setTime] = useState("later");
  const [blocked, setBlocked] = useState(false);
  const bWins = time === "later" || (time === "tie" && first);
  return (
    <div className={styles.workspace}>
      <fieldset className={styles.picker}>
        <legend>Two offline browsers</legend>
        <label>
          Storage
          <select
            value={chain ? "chain" : "github"}
            onChange={(e) => setChain(e.target.value === "chain")}
          >
            <option value="github">GitHub</option>
            <option value="chain">Wallet · blockchain</option>
          </select>
        </label>
        <label>
          Browser A
          <select
            value={String(remove)}
            onChange={(e) => setRemove(e.target.value === "true")}
          >
            <option value="true">Deletes the login</option>
            <option value="false">Changes its password</option>
          </select>
        </label>
        <label>
          Browser B edits its note
          <select value={time} onChange={(e) => setTime(e.target.value)}>
            <option value="later">Later than A</option>
            <option value="earlier">Earlier than A</option>
            <option value="tie">Same timestamp</option>
          </select>
        </label>
        <label>
          First to sync
          <select
            value={first ? "A" : "B"}
            onChange={(e) => setFirst(e.target.value === "A")}
          >
            <option>A</option>
            <option>B</option>
          </select>
        </label>
        {chain && (
          <label className={styles.choice}>
            <input
              type="checkbox"
              checked={blocked}
              onChange={(e) => setBlocked(e.target.checked)}
            />
            Second write rejected
          </label>
        )}
      </fieldset>
      <div className={styles.steps} role="status" aria-atomic="true">
        <h3>
          {!chain
            ? "Review both versions"
            : blocked
              ? "Second batch still pending"
              : bWins
                ? remove
                  ? first
                    ? "The login returns"
                    : "The edit survives deletion"
                  : "B’s version wins"
                : remove
                  ? "The login stays deleted"
                  : "A’s version wins"}
        </h3>
        <p>
          {first ? "A" : "B"} synced first.{" "}
          {!chain
            ? "On " +
              (first ? "B" : "A") +
              ", open Needs review. Keep this device chooses " +
              (first ? "B" : "A") +
              ". Keep GitHub version chooses " +
              (first ? "A" : "B") +
              ". " +
              (remove
                ? "Choosing A deletes the login. Choosing B retains it."
                : "Choose the whole login carefully. B’s note comes with the old password.") +
              " Select Resolve and sync, then verify unrelated changes on both browsers."
            : blocked
              ? "Only the first batch reached the chain. Preserve the other browser’s pending edits, including unrelated changes. Refresh, reconcile and retry before relying on them."
              : "Both writes succeeded. The latest timestamp wins for the entire login. A tie goes to the later chain entry. " +
                (bWins
                  ? "B’s note and original password survive."
                  : "B’s note is lost.") +
                " Accepted changes to other logins still count."}
        </p>
        {!chain && (
          <p>
            Even a later edit can need review. Check whether your choice removes
            a passkey or replaces an authenticator. For the same login and
            unchanged HOTP settings, either version keeps the highest verified
            next counter.
          </p>
        )}
        <a href={chain ? "#preview-G07" : "#preview-B10"}>
          Review sync steps ↑
        </a>
      </div>
    </div>
  );
}
export default function Scenarios() {
  return (
    <section className={styles.lab} id="scenarios">
      <p className="eyebrow">0.7.0 · Unreleased preview</p>
      <h2>What happens if…?</h2>
      <p>
        Change a fictional example to see the outcome. No files or account
        details required.
      </p>
      <noscript>
        <p>
          With scripts off, read the walkthroughs for{" "}
          <a href="#preview-C01">keeping your key safe</a>,{" "}
          <a href="#preview-B10">sync conflicts</a> and{" "}
          <a href="#preview-F03">login exports</a>.
        </p>
      </noscript>
      <details>
        <summary>Someone gets a copy of my vault</summary>
        <Exposure />
      </details>
      <details>
        <summary>Two browsers change the same login</summary>
        <Changes />
      </details>
      <details>
        <summary>Compare exports and phone transfers</summary>
        <Exports />
      </details>
    </section>
  );
}
