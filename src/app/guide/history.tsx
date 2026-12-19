"use client";
import { useState } from "react";
import { FileLock2 } from "lucide-react";
import styles from "./guide.module.css";

const edits = [
  "Save a login",
  "Change its password",
  "Add a note",
  "Update the username",
  "Delete the login",
];
const cases = {
  intact: [
    "Restore from the group",
    "The group combines five small batches for faster reading. Keyvault keeps the five numbered originals too. Never delete them to save space.",
  ],
  group: [
    "Rebuild from originals",
    "Keyvault can rebuild the group on sync when the five original batches match the signed history.",
  ],
  missing: [
    "Stop and protect the remaining copies",
    "A group can speed up reading, but a missing required original breaks the full history check. Preserve other copies and investigate before writing.",
  ],
  older: [
    "Stop at the checkpoint",
    "The provider returned a valid history ending at batch 3. Your separate receipt for batch 5 shows that this copy is older. Without independent evidence, a fresh browser could accept the older copy.",
  ],
};
export default function History() {
  const [n, setN] = useState(1);
  const [fault, setFault] = useState<keyof typeof cases>("intact");
  return (
    <section className={styles.lab} id="history">
      <p className="eyebrow">0.7.0 preview · GitHub simulation</p>
      <h2>Why are there still files after I delete a login?</h2>
      <p>
        Deleting a login removes it from your current vault. Earlier encrypted
        copies can remain in storage. If you want to stop someone using an old
        password, change it on the website too.
      </p>
      <p>
        Choose Next change to follow one login through five syncs. Each numbered
        file records what changed. At the last step, try removing a file.
      </p>
      <div className={styles.workspace}>
        <div className={styles.picker}>
          <label>
            Replay a fictional sync
            <select
              value={n}
              onChange={(e) => {
                setN(Number(e.target.value));
                setFault("intact");
              }}
            >
              {edits.map((edit, i) => (
                <option key={i} value={i + 1}>
                  {i + 1}. {edit}
                </option>
              ))}
            </select>
          </label>
          <button
            onClick={() => {
              setN(n === 5 ? 1 : n + 1);
              setFault("intact");
            }}
          >
            {n === 5 ? "Start again" : "Next change →"}
          </button>
          {n === 5 && (
            <label className={styles.scenario}>
              What does storage return?
              <select
                value={fault}
                onChange={(e) => setFault(e.target.value as keyof typeof cases)}
              >
                <option value="intact">Everything intact</option>
                <option value="group">Group missing</option>
                <option value="missing">Original 2.enc missing</option>
                <option value="older">Older signed history</option>
              </select>
            </label>
          )}
        </div>
        <div className={styles.steps} role="status" aria-atomic="true">
          <p className="eyebrow">Files returned · one small batch per sync</p>
          <div className={styles.files}>
            {edits.slice(0, fault === "older" ? 3 : n).map((_, i) => (
              <span key={i}>
                {fault === "missing" && i === 1 ? (
                  <s>2.enc missing</s>
                ) : (
                  <>
                    <FileLock2 size={16} />
                    {i + 1}.enc
                  </>
                )}
              </span>
            ))}
            {n === 5 && fault !== "older" && fault !== "group" && (
              <span>
                <FileLock2 size={16} />
                1-5.group.enc
              </span>
            )}
          </div>
          {n === 5 ? (
            <>
              <p>
                {fault === "older"
                  ? "This copy ends before the deletion. Restoring it could bring the old login back."
                  : "The fifth file records the deletion. Keep the numbered files so Keyvault can check the full history."}
              </p>
              <h3>{cases[fault][0]}</h3>
              <p>{cases[fault][1]}</p>
            </>
          ) : (
            <>
              <h3>One current login</h3>
              <p>
                {n === 1
                  ? "The file 1.enc holds the new login in encrypted form."
                  : "The newest file records the edit. The earlier files still describe the previous versions."}{" "}
                Continue to change 5 to test a missing file or an older copy.
              </p>
            </>
          )}
        </div>
      </div>
      <details>
        <summary>What can a storage provider see?</summary>
        <p>
          The example describes changes from your point of view. File names,
          sizes, timing and account activity can be visible to the provider. The
          login fields are encrypted. One batch can hold many edits, so counting
          files does not tell someone how many logins you have.
        </p>
        <p>
          A group speeds up reading. A separate checkpoint receipt helps spot an
          older copy. Neither replaces the vault key or an independent backup.
        </p>
      </details>
    </section>
  );
}
