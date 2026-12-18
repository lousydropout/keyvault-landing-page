"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { searchYears, universeYears } from "./search-time";
import styles from "./key-search.module.css";

const compact = new Intl.NumberFormat("en-US", {
  notation: "compact",
  compactDisplay: "long",
  maximumSignificantDigits: 3,
});

function scaleLabel(n: number) {
  if (n < 1e15) return compact.format(n);
  const [base, exponent] = n.toExponential(2).split("e+");
  return (
    <>
      {base} × 10<sup>{exponent}</sup>
    </>
  );
}

function powerLabel(exponent: number) {
  if (exponent < 15) return compact.format(10 ** exponent);
  return (
    10 ** (exponent % 3) + (exponent === 18 ? " quintillion" : " quadrillion")
  );
}

function ScaleControl({
  label,
  exponent,
  limit,
  setExponent,
}: {
  label: string;
  exponent: number;
  limit: number;
  setExponent: (n: number) => void;
}) {
  return (
    <label className={styles.control}>
      {label}
      <strong>{powerLabel(exponent)}</strong>
      <input
        type="range"
        min={0}
        max={limit}
        value={exponent}
        aria-label={label}
        aria-valuetext={powerLabel(exponent)}
        onChange={(event) => setExponent(event.currentTarget.valueAsNumber)}
      />
      <span aria-hidden="true">
        1 <span>{powerLabel(limit)}</span>
      </span>
    </label>
  );
}

// Both controls span powers of ten. A fixed axis keeps scenarios comparable.
const position = (years: number) => (Math.log10(years) / 70) * 100 + "%";

function Timeline({ label, years }: { label: string; years: number }) {
  const [coefficient, exponent] = years.toExponential(2).split("e+");
  return (
    <div className={styles.row}>
      <div>
        {label}
        <strong>
          {coefficient} × 10<sup>{exponent}</sup> years
        </strong>
      </div>
      <div className={styles.track} aria-hidden="true">
        <span style={{ width: position(years) }} />
        <i style={{ left: position(universeYears) }} />
      </div>
    </div>
  );
}

export default function KeySearch() {
  const [power, setPower] = useState(12);
  const [fleet, setFleet] = useState(0);
  const { classical, grover } = searchYears(10 ** fleet, 10 ** power);
  const ages = grover / universeYears;

  return (
    <section className={"steps " + styles.section} id="key-search">
      <p className="eyebrow">AES-256-GCM · Interactive estimate</p>
      <h2>Could you find one key in the age of the universe?</h2>
      <p>
        Imagine searching for one random 256-bit key. Give each machine the same
        number of steps per second. A classical step tests one key. A quantum
        step completes one full Grover iteration. Matching those speeds is a
        generous assumption for quantum computers.
      </p>
      <div className={styles.layout}>
        <div className={styles.controls}>
          <ScaleControl
            label="Steps per second per machine"
            exponent={power}
            limit={18}
            setExponent={setPower}
          />
          <ScaleControl
            label="Machines working together"
            exponent={fleet}
            limit={12}
            setExponent={setFleet}
          />
          <div>
            Each step right multiplies by 10.
            <button
              onClick={() => {
                setPower(12);
                setFleet(0);
              }}
            >
              <RotateCcw size={14} /> Reset
            </button>
          </div>
        </div>
        <div className={styles.chart} aria-live="polite" aria-atomic="true">
          <h3>Time to reach a 50% chance</h3>
          <small>Reference line · 13.8 billion years</small>
          <Timeline label="Classical search" years={classical} />
          <Timeline label="Quantum · Grover" years={grover} />
          <small>
            Log scale · Each tick is 10× the previous one, starting at 1 year.
          </small>
          <p>
            At this speed, Grover would take{" "}
            <strong>
              {ages >= 1 ? (
                <>{scaleLabel(ages)} times the age of the universe</>
              ) : (
                compact.format(grover) + " years"
              )}
            </strong>
            .{ages < 1 && " That’s less than 13.8 billion years."}
          </p>
        </div>
      </div>
      <p>
        Try moving the machine count from one to a million. Classical search
        gets a million times faster. Grover gets only a thousand times faster
        because each machine still has to finish its own sequence of steps.
      </p>
      <p>
        These are hypothetical speeds. The estimate covers direct key search. A
        stolen key file or a guessed browser passphrase can bypass that work.
      </p>
      <a
        className="textlink"
        href="/papers/mathematics#10-how-long-would-a-key-search-take"
      >
        See the math and assumptions <ArrowRight size={16} />
      </a>
    </section>
  );
}
