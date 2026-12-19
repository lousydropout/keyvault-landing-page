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
        <b>What the file contains</b>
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
function ReviewChoice({ first, remove }: { first: boolean; remove: boolean }) {
  const [keep, setKeep] = useState("");
  const local = first ? "B" : "A";
  const remote = first ? "A" : "B";
  const action = (browser: string) =>
    browser === "B"
      ? "edited the note"
      : remove
        ? "deleted the login"
        : "changed the password";
  return (
    <>
      <h3>You choose which version to keep</h3>
      <p>
        Browser {remote} synced first. When browser {local} syncs, Keyvault asks
        you to review the conflict. Even the newer edit can lose.
      </p>
      <fieldset>
        <legend>Try a choice on browser {local}</legend>
        {[local, remote].map((browser) => (
          <label className={styles.choice} key={browser}>
            <input
              type="radio"
              name="conflict-choice"
              checked={keep === browser}
              onChange={() => setKeep(browser)}
            />
            <span>
              <strong>
                {browser === local ? "Keep this device" : "Keep GitHub version"}
              </strong>
              {" · "}
              {browser} {action(browser)}
            </span>
          </label>
        ))}
      </fieldset>
      <p role="status" aria-atomic="true">
        {!keep
          ? "Choose either version to preview the result. You can try both."
          : keep === "B"
            ? remove
              ? "The login survives with B’s updated note. A’s deletion is discarded."
              : "B’s updated note survives with the old password. A’s new password is lost from the vault."
            : remove
              ? "The login is deleted, including B’s updated note."
              : "A’s new password survives with the original note. B’s note edit is lost."}
      </p>
      <p>
        In Keyvault, open <strong>Needs review</strong> on browser {local}.
        Check for lost sign-in methods before choosing{" "}
        <strong>Resolve and sync</strong>.
      </p>
    </>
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
        <legend>Try different changes</legend>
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
        {chain && (
          <label>
            Browser B edits its note
            <select value={time} onChange={(e) => setTime(e.target.value)}>
              <option value="later">Later than A</option>
              <option value="earlier">Earlier than A</option>
              <option value="tie">Same timestamp</option>
            </select>
          </label>
        )}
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
      <div className={styles.steps}>
        {!chain ? (
          <ReviewChoice
            key={String(first) + String(remove)}
            first={first}
            remove={remove}
          />
        ) : (
          <div role="status" aria-atomic="true">
            <h3>
              {blocked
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
            {blocked ? (
              <p>
                Only browser {first ? "A" : "B"} published its changes.
                Everything in the rejected batch is still pending, including
                unrelated logins. Refresh from the chain, review and retry.
              </p>
            ) : (
              <>
                <p>
                  Both updates reached the chain.{" "}
                  {time === "tie"
                    ? "The timestamps match, so the second entry wins."
                    : "The newer edit wins, even if it was published first."}
                </p>
                <p>
                  {bWins
                    ? "B’s version keeps the updated note and the original password."
                    : remove
                      ? "A’s deletion removes the login and B’s updated note."
                      : "A’s version keeps the new password and loses B’s note edit."}{" "}
                  Changes to other logins in both batches still apply.
                </p>
              </>
            )}
          </div>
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
      <h2>What could go wrong?</h2>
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
        <p>
          Start with the encrypted records. Add the connections file, then the
          vault key. Which one lets someone read your logins? Keep the key
          separate from both files.
        </p>
        <Exposure />
      </details>
      <details>
        <summary>Two browsers change the same login</summary>
        <p>
          You open the same login in two browsers, then go offline. Browser A
          deletes it or changes its password. Browser B edits only the note.
          <strong> Keyvault saves the whole login.</strong> A note edit can
          bring back a deleted login or an old password.
        </p>
        <Changes />
      </details>
      <details>
        <summary>Compare exports and phone transfers</summary>
        <p>
          Moving to a new device? Compare the vault key with encrypted login
          JSON. The key opens the snapshot. You need both to restore from that
          file.
        </p>
        <Exports />
      </details>
    </section>
  );
}
