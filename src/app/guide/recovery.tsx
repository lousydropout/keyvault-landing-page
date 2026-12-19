"use client";
import { useState } from "react";
import styles from "./guide.module.css";

const choices = {
  key: "I have the original vault key file",
  browser: "I can still unlock the original browser",
  access: "I have separate credentials for the primary",
  records: "The primary history is reachable",
  receipt: "I saved a checkpoint for the primary",
  connections: "I have a connections file with valid credentials",
  destinations: "Every backup in the file is reachable",
  backup: "I can access an S3 backup with separate credentials",
};
type Answer = Record<keyof typeof choices, boolean>;
const initial: Answer = {
  key: true,
  browser: false,
  access: true,
  records: true,
  receipt: true,
  connections: false,
  destinations: true,
  backup: false,
};
function plan(a: Answer, source: string) {
  const newer = source !== "github";
  const s3 = source === "s3";
  if (!a.key)
    return a.browser
      ? [
          "Save the key first",
          "Use Settings → " +
            (newer ? "Vault backup → " : "") +
            "Download vault backup in the working browser. A recovery code resets a local passphrase only while the profile still exists.",
          newer ? "preview-C01" : "store-S04",
        ]
      : [
          "Find the original key",
          "Your storage provider holds encrypted records. A token grants access to those records but cannot open them. Look for a protected key backup. Creating a new key cannot unlock the old vault.",
        ];
  const file = newer && a.connections && a.destinations;
  if (newer && a.backup && (!a.records || (!file && !a.access)))
    return [
      "Recover the surviving S3 backup",
      "Pause sync on other devices. Restore directly in a fresh profile with the original key, backup credentials and that backup’s checkpoint if available. S3 becomes primary there. Compare recent changes before writing. A connections file requires the primary and every listed backup.",
      "preview-C13",
    ];
  if (!a.records)
    return [
      "Locate another copy",
      "The key contains no logins. Check another backup or a dated encrypted export. " +
        (a.browser
          ? "Export encrypted JSON from the working browser before changing anything."
          : "Keep the original key for whichever copy you recover."),
      newer ? "preview-F03" : "store-S04",
    ];

  if (!file && !a.access)
    return [
      "Restore storage access",
      "The key decrypts the records once you have them. Get fresh credentials for the original " +
        (s3 ? "bucket and prefix." : "private repository.") +
        " If that fails, check another copy.",
      newer ? "preview-B11" : "store-S06",
    ];
  if (file)
    return [
      "Review both files",
      "In a fresh profile, pair the original key with the same vault’s connections file. It contains credentials and checkpoints. Keyvault verifies every destination and loads logins from the primary. Check the latest edits before syncing.",
      "preview-C11",
    ];
  if (newer && !a.receipt)
    return [
      "Check how recent the copy is",
      "An older history can still be authentic. Look for the latest checkpoint for this location. " +
        (a.browser
          ? "Compare revisions and download it from the original browser."
          : "If restoring without one, check recent changes against an independent record before writing."),
      s3 ? "preview-C13" : "preview-C12",
    ];
  return [
    s3 ? "Try restoring from S3" : "Try restoring from GitHub",
    "Test in a fresh browser profile while keeping your originals. " +
      (newer
        ? "A checkpoint warns you if storage returns a copy older than the one you verified. It cannot tell you whether later edits are missing."
        : "Compare recent entries with your last known changes.") +
      " Check the newest records before relying on the copy.",
    s3 ? "preview-C13" : newer ? "preview-C12" : "store-S05",
  ];
}
export default function Recovery() {
  const [source, setSource] = useState("github");
  const [answers, setAnswers] = useState(initial);
  const [title, why, link] = plan(answers, source);
  return (
    <div className={styles.workspace}>
      <fieldset className={styles.picker}>
        <legend>What do you still have?</legend>
        <select
          aria-label="Example storage"
          value={source}
          onChange={(e) => {
            setSource(e.target.value);
            setAnswers(initial);
          }}
        >
          <option value="github">GitHub · 0.5.0</option>
          <option value="next">GitHub · 0.7.0 preview</option>
          <option value="s3">S3 · 0.7.0 preview</option>
        </select>
        {(Object.keys(choices) as (keyof Answer)[])
          .filter(
            (k) =>
              (source !== "github" ||
                !["receipt", "connections", "destinations", "backup"].includes(
                  k,
                )) &&
              (k !== "destinations" || answers.connections),
          )
          .map((k) => (
            <label className={styles.choice} key={k}>
              <input
                type="checkbox"
                checked={answers[k]}
                onChange={(e) =>
                  setAnswers({ ...answers, [k]: e.target.checked })
                }
              />
              {choices[k]}
            </label>
          ))}
        <button
          onClick={() => {
            setSource("github");
            setAnswers(initial);
          }}
        >
          Reset scenario
        </button>
      </fieldset>
      <div className={styles.steps}>
        <div role="status" aria-atomic="true">
          <h3>{title}</h3>
          {source !== "github" &&
            answers.connections &&
            !answers.destinations && (
              <p>
                A backup is unavailable. Restore directly from a reachable
                provider or reconnect every destination before using the file.
              </p>
            )}
          <p>{why}</p>
          {link && <a href={"#" + link}>Open the matching walkthrough ↑</a>}
        </div>
        <details>
          <summary>What do these files do?</summary>
          <p>
            The vault key opens your encrypted logins. A recovery code only
            resets a passphrase in a browser that still has its local vault.
          </p>
          {source !== "github" && (
            <p>
              The primary is where devices exchange changes. A connections file
              saves access details. A checkpoint records the last version you
              verified. Neither contains your logins.
            </p>
          )}
        </details>
        <details>
          <summary>Why keep the files separate?</summary>
          <p>
            A provider can go offline or return old records. Your key lets you
            open a copy independently. Anyone who obtains both the key and the
            records may also read them. A local passphrase protects that
            browser’s copy, not a downloaded key.
          </p>
        </details>
      </div>
    </div>
  );
}
