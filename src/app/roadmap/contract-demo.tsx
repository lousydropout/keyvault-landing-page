"use client";
import { useState } from "react";
import styles from "./contract-demo.module.css";

const stages = {
  local: [
    "1 · Edit in Keyvault",
    "You change a password. The extension encrypts the change with your AES-256-GCM vault key before you push it.",
  ],
  review: [
    "2 · Review in your wallet",
    "The signing page receives the encrypted batch. Your wallet signs the transaction without the vault key. Check the account, network, destination and fee.",
  ],
  rejected: [
    "Approval declined",
    "The edit stays pending. The signing page already received the encrypted data. No transaction was broadcast.",
  ],
  mismatch: [
    "Destination mismatch",
    "In the proposed flow, the extension and signing page must agree on a contract. Stop before signing and check the deployment record.",
  ],
  sent: [
    "3 · Transaction broadcast",
    "The wallet sends the signed transaction to the network. Its contents can become visible before confirmation. Keep the transaction hash and check its status before retrying.",
  ],
  confirmed: [
    "4 · Finalized and checked",
    "The signing page checks the receipt, destination and transaction input. It reads the stored entries back and compares them with the batch.",
  ],
  reverted: [
    "3 · Transaction reverted",
    "The network recorded a failed call. The contract kept no new entry, but the transaction input is public and the wallet still paid a fee.",
  ],
} as const;
type Stage = keyof typeof stages;
export default function ContractDemo() {
  const [stage, setStage] = useState<Stage>("local");
  const [own, setOwn] = useState(false);
  const [base, setBase] = useState(true);
  const destination = own ? "Your copy · 0xB…92" : "Shared · 0xA…31";
  const network = base ? "Base" : "Astar";
  const broadcast = ["sent", "confirmed", "reverted"].includes(stage);
  const recorded = stage === "confirmed" || stage === "reverted";
  const [title, description] = stages[stage];
  return (
    <aside className={styles.demo}>
      <h3>Follow one password update</h3>
      <p>
        Simulation only. All addresses and values are fictional. No wallet
        connection or real fee.
      </p>
      <div className={styles.setup}>
        <label>
          Network
          <select
            value={network}
            onChange={(e) => {
              setBase(e.target.value === "Base");
              setStage("local");
            }}
          >
            <option>Base</option>
            <option>Astar</option>
          </select>
        </label>
        <label>
          Destination
          <select
            value={own ? "own" : "shared"}
            onChange={(e) => {
              setOwn(e.target.value === "own");
              setStage("local");
            }}
          >
            <option value="shared">Shared contract</option>
            <option value="own">Your own · proposed</option>
          </select>
        </label>
      </div>
      <small>Changing either setting starts a fresh example.</small>
      <div role="status" aria-atomic="true">
        <h4>{title}</h4>
        <p>{description}</p>
        <dl>
          <dt>Unlocked extension</dt>
          <dd>
            garden.example · alex · <code>violet-sample</code>
          </dd>
          <dt>Signing page</dt>
          <dd>
            {stage === "local"
              ? "No batch received."
              : network +
                " · wallet 0xC…18 → " +
                (stage === "mismatch"
                  ? "unexpected address 0xD…60"
                  : destination) +
                " · encrypted entry 7fA…Q2"}
          </dd>
          <dt>Public observer</dt>
          <dd>
            {broadcast ? (
              <>
                {network} · 0xC…18 → {destination}
                <br />
                storeEntries · 1 entry · AES-256-GCM ciphertext 7fA…Q2
                <br />
                {recorded
                  ? "Block time 14:06 UTC · fee paid in " +
                    (base ? "ETH" : "ASTR")
                  : "Awaiting inclusion in a block."}
              </>
            ) : (
              "No public transaction for this edit."
            )}
          </dd>
          <dt>Contract entry count for this wallet</dt>
          <dd>{stage === "confirmed" ? "8 → 9 entries" : "8 entries"}</dd>
        </dl>
      </div>
      <div className={styles.actions}>
        {stage === "local" && (
          <button onClick={() => setStage("review")}>Simulate Push</button>
        )}
        {stage === "review" && (
          <>
            <button onClick={() => setStage("sent")}>Simulate approval</button>
            <button onClick={() => setStage("rejected")}>Decline</button>
            {own && (
              <button onClick={() => setStage("mismatch")}>
                Try a wrong address
              </button>
            )}
          </>
        )}
        {stage === "sent" && (
          <>
            <button onClick={() => setStage("confirmed")}>
              Confirm and verify
            </button>
            <button onClick={() => setStage("reverted")}>
              Simulate failure
            </button>
          </>
        )}
        {stage !== "local" && (
          <button onClick={() => setStage("local")}>Restart example</button>
        )}
      </div>
    </aside>
  );
}
