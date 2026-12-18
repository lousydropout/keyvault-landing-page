"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Github,
  Layers,
  LockKeyhole,
  Monitor,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Laptop,
} from "lucide-react";
import styles from "./demo.module.css";

const steps = ["Save", "Sync", "Restore"] as const;
const sample = {
  site: "studio.example",
  username: "alex@studio.example",
  password: "Sample-orbit-27",
};
type Sample = typeof sample;
type Sealed = {
  key: CryptoKey;
  iv: Uint8Array<ArrayBuffer>;
  bytes: ArrayBuffer;
};
const newKey = () =>
  crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, [
    "encrypt",
    "decrypt",
  ]);
const encode = (data: Uint8Array) =>
  btoa(String.fromCharCode(...Array.from(data)));

function Login({ login }: { login: Sample }) {
  return (
    <dl className={styles.login}>
      <dt>Website</dt>
      <dd>{login.site}</dd>
      <dt>Username</dt>
      <dd>{login.username}</dd>
      <dt>Sample password</dt>
      <dd>{login.password}</dd>
    </dl>
  );
}

export default function VaultDemo() {
  const [login, setLogin] = useState(sample);
  const [sealed, setSealed] = useState<Sealed>();
  const [destination, setDestination] = useState<"GitHub" | "Blockchain">(
    "GitHub",
  );
  const [access, setAccess] = useState(false);
  const [synced, setSynced] = useState(false);
  const [restored, setRestored] = useState<Sample>();
  const [attempt, setAttempt] = useState("original");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const github = destination === "GitHub";
  const needsAccess = github && synced && !access;
  const stage = synced ? 2 : sealed ? 1 : 0;
  const demo = useRef<HTMLElement>(null);
  const view = restored ? "restored" : needsAccess ? "access" : steps[stage];
  const previousView = useRef(view);
  useEffect(() => {
    if (view === previousView.current) return;
    previousView.current = view;
    // Keep the new instructions visible beneath the sticky mobile header.
    const top = demo.current?.getBoundingClientRect().top;
    if (
      top !== undefined &&
      top < 76 &&
      window.matchMedia("(max-width: 780px)").matches
    ) {
      demo.current?.scrollIntoView({ block: "start" });
    }
  }, [view]);

  const Icon = restored
    ? ShieldCheck
    : synced
      ? Laptop
      : sealed
        ? github
          ? Github
          : Layers
        : Monitor;
  const title = restored
    ? "Login restored"
    : synced
      ? "Browser B"
      : sealed
        ? github
          ? "Private repository"
          : "Public blockchain"
        : "Browser A";
  const action = needsAccess
    ? "Simulate repository access"
    : synced
      ? "Try restore"
      : sealed
        ? github
          ? "Simulate GitHub sync"
          : "Simulate wallet approval"
        : "Save and encrypt";

  function reset() {
    setSealed(undefined);
    setAccess(false);
    setSynced(false);
    setLogin(sample);
    setRestored(undefined);
    setAttempt("original");
    setError("");
    setDestination("GitHub");
  }

  async function encrypt() {
    setBusy(true);
    setError("");
    try {
      const key = sealed?.key ?? (await newKey());
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const bytes = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        key,
        new TextEncoder().encode(JSON.stringify(login)),
      );
      setSealed({ key, iv, bytes });
    } catch {
      setError(
        "Encryption is unavailable. Open this page over HTTPS in a browser with Web Crypto enabled.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function restore() {
    if (!sealed) return;
    if (needsAccess) {
      setAccess(true);
      return;
    }
    setBusy(true);
    setError("");
    try {
      const key = attempt === "wrong" ? await newKey() : sealed.key;
      const copy = new Uint8Array(sealed.bytes.slice(0));
      if (attempt === "tamper") copy[0] ^= 1;
      const plain = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: sealed.iv },
        key,
        copy,
      );
      setRestored(JSON.parse(new TextDecoder().decode(plain)));
    } catch {
      setError(
        attempt === "wrong"
          ? "Restore blocked. A different key can’t open this copy. Try the original key."
          : attempt === "tamper"
            ? "Restore blocked. Changing one bit broke the authentication check. Try the unchanged copy."
            : "Couldn’t open this copy. Restart the demo to try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section ref={demo} className={styles.demo} aria-label="Interactive vault">
      <ol className={styles.path} aria-label="Progress">
        {steps.map((name, index) => (
          <li
            key={name}
            aria-current={index === stage ? "step" : undefined}
            className={index < stage || restored ? styles.done : ""}
          >
            <span>
              {index < stage || restored ? <Check size={16} /> : index + 1}
            </span>
            {name}
          </li>
        ))}
      </ol>
      <div className={styles.grid}>
        <div className={styles.copy}>
          <h2 aria-live="polite">
            {restored
              ? "Back on a second device."
              : needsAccess
                ? "Get the private file."
                : synced
                  ? "Can you open this copy?"
                  : sealed
                    ? "Choose where it goes."
                    : "Start with a login."}
          </h2>
          {restored ? (
            <p>
              Browser B decrypted the record with the original key. Compare the
              sample password with the one you saved. The storage service only
              handled encrypted bytes.
            </p>
          ) : needsAccess ? (
            <p>
              Browser B needs permission to read the private repository. In
              Keyvault, a GitHub token lets it download the encrypted file. The
              token alone can’t unlock it.
            </p>
          ) : synced ? (
            <>
              <p>
                {github
                  ? "Repository access granted. Browser B has the encrypted copy."
                  : "Anyone can fetch the encrypted copy from the blockchain."}{" "}
                Now try opening it with the original key, a different key or one
                altered bit.
              </p>
              <label>
                Restore with
                <select
                  value={attempt}
                  disabled={busy}
                  onChange={(e) => {
                    setError("");
                    setAttempt(e.target.value);
                  }}
                >
                  <option value="original">
                    Original key and unchanged copy
                  </option>
                  <option value="wrong">Different key</option>
                  <option value="tamper">Original key and altered copy</option>
                </select>
              </label>
            </>
          ) : sealed ? (
            <>
              <div
                className={styles.options}
                role="group"
                aria-label="Storage choice"
              >
                {(["GitHub", "Blockchain"] as const).map((name) => (
                  <button
                    key={name}
                    aria-pressed={destination === name}
                    onClick={() => setDestination(name)}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <p>
                {github
                  ? "An unlocked panel can sync to a private repository you own. GitHub can see repository metadata, file sizes and timing. No wallet is needed."
                  : "A wallet approves publication on Astar or Base for a network fee. Your wallet address, transaction details and encrypted records become public."}
              </p>
            </>
          ) : (
            <p>
              Change the fictional password or keep the example. Your browser
              will create a temporary key, then encrypt the login before it
              leaves Browser A.
            </p>
          )}
        </div>
        <div className={styles.record}>
          <h3>
            <Icon size={20} />
            {title}
            <small>Demo</small>
          </h3>
          {restored ? (
            <Login login={restored} />
          ) : needsAccess ? (
            <div className={styles.bytes}>
              <b>Private repository · alex/keyvault</b>
              <code>keyvault-v1.json</code>
              <p>Waiting for GitHub access</p>
            </div>
          ) : sealed ? (
            <>
              <div className={styles.bytes}>
                <b>Encrypted login · {sealed.bytes.byteLength} bytes</b>
                <code>{encode(new Uint8Array(sealed.bytes))}</code>
                <b>Initialization vector (IV)</b>
                <code>{encode(sealed.iv)}</code>
              </div>
              {!synced && (
                <button
                  className={styles.change}
                  disabled={busy}
                  onClick={encrypt}
                >
                  <RefreshCw size={15} /> Encrypt again with a fresh IV
                </button>
              )}
            </>
          ) : (
            <>
              <Login login={login} />
              <button
                className={styles.change}
                disabled={busy}
                onClick={() =>
                  setLogin({
                    ...login,
                    password:
                      login.password === sample.password
                        ? "Demo-river-83"
                        : sample.password,
                  })
                }
              >
                <RefreshCw size={15} /> Change sample password
              </button>
            </>
          )}
        </div>
        <div className={styles.controls}>
          {error && <p role="alert">{error}</p>}
          <div>
            <button
              className="primary"
              disabled={busy}
              onClick={
                restored
                  ? reset
                  : synced
                    ? restore
                    : sealed
                      ? () => setSynced(true)
                      : encrypt
              }
            >
              {restored ? "Try another route" : action}
              <ArrowRight size={17} />
            </button>
            {!restored && (sealed || error || login !== sample) && (
              <button className="textlink" disabled={busy} onClick={reset}>
                <RotateCcw size={15} /> Reset
              </button>
            )}
          </div>
          <small>
            <LockKeyhole size={14} />
            {sealed && !synced
              ? "Same key and login, fresh IV, different ciphertext."
              : "Demo data stays in this tab."}
          </small>
        </div>
      </div>
    </section>
  );
}
