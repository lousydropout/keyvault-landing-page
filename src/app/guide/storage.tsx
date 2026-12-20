"use client";
import { useState } from "react";
import styles from "./guide.module.css";

const options = [
  [
    "I want automatic sync without a wallet",
    "Private GitHub repository",
    "Available in 0.7.0 and 0.5.0. A repository is a private project on GitHub. Keyvault saves encrypted changes there while the panel is open and unlocked. GitHub can see when you sync. Save your vault key separately and renew the access token when it expires.",
    "preview-B01",
    "Set up GitHub",
  ],
  [
    "I want to approve each blockchain update",
    "Wallet and blockchain",
    "Available in 0.7.0 and 0.5.0. Keep edits local until you approve publication. You control when to pay a network fee. Wallet addresses, encrypted history and transaction times can remain public. Save your vault key independently of your wallet.",
    "preview-G01",
    "Set up wallet storage",
  ],
  [
    "I already manage a storage bucket",
    "S3 as your main storage",
    "New in 0.7.0. Devices sync against a bucket you manage. You handle permissions, access keys, service availability and storage charges. Let Keyvault check that the service can prevent one update from overwriting another. Save a checkpoint, a receipt for the latest verified version.",
    "preview-B05",
    "Set up S3 as your main storage",
  ],
  [
    "I want to keep GitHub and add a second copy",
    "Additional S3 backup",
    "New in 0.7.0. Keep GitHub as the place devices exchange changes. A configured browser copies verified edits to a separate bucket. A backup can lag behind, so use Verify backups to check that both copies have the same changes.",
    "preview-C02",
    "Add a backup",
  ],
] as const;

export default function Storage() {
  const [which, setWhich] = useState(0);
  const [, title, reason, task, label] = options[which];
  return (
    <details id="storage" className={styles.storage}>
      <summary>Help me choose where to store my vault</summary>
      <div className={styles.workspace}>
        <fieldset className={styles.picker}>
          <legend>What matters most?</legend>
          {options.map(([goal], i) => (
            <label className={styles.choice} key={goal}>
              <input
                type="radio"
                name="goal"
                checked={i === which}
                onChange={() => setWhich(i)}
              />
              {goal}
            </label>
          ))}
        </fieldset>
        <div className={styles.steps} role="status" aria-atomic="true">
          <h2>{title}</h2>
          <p>{reason}</p>
          <a href={"#" + task}>{label} →</a>
        </div>
      </div>
    </details>
  );
}
