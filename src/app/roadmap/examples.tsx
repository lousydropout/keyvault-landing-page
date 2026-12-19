"use client";
import Curve from "./curve";
import { useEffect, useState } from "react";
import { Share2 } from "lucide-react";

export function Draft() {
  const [mail, setMail] = useState<boolean | null>(null);
  return (
    <aside>
      <fieldset>
        <legend className="font-semibold text-white">
          Where should you type out the door code before encrypting?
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
      <div role="status" aria-atomic="true">
        {mail !== null && (
          <div className="border-t border-[var(--line)] pt-4 mt-2">
            <strong>
              {mail
                ? "Try again. Gmail may have saved the draft."
                : "Correct. Only paste encrypted text into Gmail."}
            </strong>
            <p>
              {mail
                ? "Gmail can save the readable code before you press Send. Encrypting it later won’t erase an earlier draft."
                : "Write the code in Keyvault and encrypt it for your friend. Paste only the encrypted block into the email. Your friend uses their private key to read it."}
            </p>
          </div>
        )}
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
function ShareDemo({
  required,
  available,
}: {
  required: number;
  available: string;
}) {
  const [feedback, setFeedback] = useState("");
  async function copyLink() {
    const url = new URL(location.pathname, location.origin);
    url.searchParams.set("required", String(required));
    url.searchParams.set("available", available);
    url.hash = "share-demo";
    try {
      await navigator.clipboard.writeText(url.href);
      setFeedback("copied");
    } catch {
      setFeedback(url.href);
    }
  }
  return (
    <div className="mt-4">
      <button
        type="button"
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#8888a7] px-4 text-[var(--iris)] hover:text-[var(--mint)]"
        onClick={copyLink}
      >
        <Share2 size={17} aria-hidden="true" /> Share demo
      </button>
      <div role="status" aria-atomic="true" className="mt-2 text-sm">
        {feedback === "copied" ? (
          "Link copied. Paste it to share this example."
        ) : feedback ? (
          <label>
            Copy this demo link
            <input
              className="block w-full bg-[var(--paper)] rounded-lg p-2"
              readOnly
              value={feedback}
              onFocus={(e) => e.target.select()}
            />
          </label>
        ) : (
          "Copy a link to these numbers and the fictional holders you selected."
        )}
      </div>
    </div>
  );
}

export function Shares() {
  const [total, setTotal] = useState(3);
  const [required, setRequired] = useState(2);
  const [missing, setMissing] = useState<number[]>([]);
  useEffect(() => {
    if (location.hash !== "#share-demo") return;
    const params = new URLSearchParams(location.search);
    const threshold = params.get("required") ?? "";
    const bits = params.get("available") ?? "";
    if (
      !/^[2-7]$/.test(threshold) ||
      !/^[01]{2,7}$/.test(bits) ||
      Number(threshold) > bits.length
    )
      return;
    setTotal(bits.length);
    setRequired(Number(threshold));
    setMissing(Array.from(bits).flatMap((bit, i) => (bit === "0" ? [i] : [])));
  }, []);
  const available = holders
    .slice(0, total)
    .map((_, i) => (missing.includes(i) ? "0" : "1"))
    .join("");
  const toggle = (i: number) =>
    setMissing((current) =>
      current.includes(i) ? current.filter((j) => j !== i) : [...current, i],
    );
  const count = total - missing.length;
  const need = required - count;
  const loss = total - required;
  return (
    <aside id="share-demo" tabIndex={-1}>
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
      <ShareDemo
        key={required + "-" + available}
        required={required}
        available={available}
      />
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
