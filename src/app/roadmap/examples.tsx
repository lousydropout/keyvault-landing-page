"use client";
import Curve from "./curve";
import { useState } from "react";

export function Draft() {
  const [mail, setMail] = useState(false);
  return (
    <aside>
      <fieldset>
        <legend className="font-semibold text-white">
          Where do you write the door code?
        </legend>
        {["In Keyvault first", "In a Gmail draft first"].map((label, i) => (
          <label
            className="flex items-center gap-3 min-h-11 cursor-pointer"
            key={label}
          >
            <input
              type="radio"
              className="accent-[var(--mint)] size-5"
              name="draft"
              checked={mail === Boolean(i)}
              onChange={() => setMail(Boolean(i))}
            />
            {label}
          </label>
        ))}
      </fieldset>
      <div
        role="status"
        aria-atomic="true"
        className="border-t border-[var(--line)] pt-4 mt-2"
      >
        <strong>
          {mail
            ? "The draft may already be saved"
            : "Gmail receives encrypted text"}
        </strong>
        <p>
          {mail
            ? "Encrypting later cannot undo exposure of an earlier draft. Start with a blank message inside Keyvault."
            : "If you paste only the encrypted block, Gmail receives no readable door code. Your friend needs the matching private key to read it."}
        </p>
      </div>
    </aside>
  );
}
const holders = [
  "Paper copy in a safe",
  "Separately protected phone",
  "Trusted friend’s copy",
  "Second trusted friend",
  "Offline drive at another location",
  "Family member’s copy",
  "Separate lockbox",
];
export function Shares() {
  const [total, setTotal] = useState(3);
  const [required, setRequired] = useState(2);
  const [missing, setMissing] = useState<number[]>([]);
  const toggle = (i: number) =>
    setMissing((current) =>
      current.includes(i) ? current.filter((j) => j !== i) : [...current, i],
    );
  const count = total - missing.length;
  const need = required - count;
  const loss = total - required;
  return (
    <aside>
      <fieldset>
        <legend className="font-semibold text-white">
          Try your own recovery plan
        </legend>
        <p>
          Start with 2 of 3 or change both numbers. This simulator uses up to
          seven fictional holders and creates no real shares.
        </p>
        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2 sm:gap-4">
          <label>
            Shares required
            <select
              className="block w-full rounded-lg bg-[var(--paper)] p-2 border border-[#8888a7]"
              value={required}
              onChange={(e) => setRequired(Number(e.target.value))}
            >
              {holders.slice(1, total).map((_, i) => (
                <option key={i} value={i + 2}>
                  {i + 2}
                </option>
              ))}
            </select>
          </label>
          <span className="pb-2">of</span>
          <label>
            Total shares
            <select
              className="block w-full rounded-lg bg-[var(--paper)] p-2 border border-[#8888a7]"
              value={total}
              onChange={(e) => {
                const n = Number(e.target.value);
                setTotal(n);
                setRequired(Math.min(n, required));
                setMissing(missing.filter((i) => i < n));
              }}
            >
              {holders.slice(1).map((_, i) => (
                <option key={i} value={i + 2}>
                  {i + 2}
                </option>
              ))}
            </select>
          </label>
        </div>
      </fieldset>
      <div className="my-5" role="status" aria-atomic="true">
        <strong>
          {required} of {total} ·{" "}
          {need > 0 ? "Recovery blocked" : "Vault key recoverable"}
        </strong>
        <p>
          {count} available.{" "}
          {need > 0
            ? "Find " +
              need +
              " more distinct " +
              (need === 1 ? "share." : "shares.")
            : "You still need a copy of your encrypted records."}
        </p>
        <p>
          {loss === 0
            ? "Every share is essential. Losing even one blocks this route."
            : "You can lose up to " +
              loss +
              (loss === 1 ? " share" : " shares") +
              " in total."}{" "}
          Anyone with {required} shares can recover the key without further
          approval.
        </p>
      </div>
      <Curve
        total={total}
        required={required}
        missing={missing}
        toggle={toggle}
      />
      <fieldset>
        <legend className="font-semibold text-white">
          Uncheck any copies you lose
        </legend>
        {holders.slice(0, total).map((label, i) => (
          <label
            className="flex items-center gap-3 min-h-11 cursor-pointer"
            key={label}
          >
            <input
              type="checkbox"
              className="accent-[var(--mint)] size-5 shrink-0"
              checked={!missing.includes(i)}
              onChange={() => toggle(i)}
            />
            {i + 1}. {label}
          </label>
        ))}
      </fieldset>
      <button
        className="text-[var(--iris)] underline min-h-11"
        onClick={() => {
          setTotal(3);
          setRequired(2);
          setMissing([]);
        }}
      >
        Reset to 2 of 3
      </button>
    </aside>
  );
}
