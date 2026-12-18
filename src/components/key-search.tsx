"use client";

import { useState } from "react";
import {
  ArrowRight,
  RotateCcw,
  Timer,
  Gamepad2,
  Server,
  Building2,
  Map,
  Globe2,
} from "lucide-react";
import {
  electricityCost,
  regions,
  searchPresets,
  searchYears,
  universeYears,
} from "./search-time";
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

const icons = [Timer, Gamepad2, Server, Building2, Map, Globe2];
const whole = new Intl.NumberFormat("en-US");

function rateLabel(n: number) {
  if (n < 1e15) return compact.format(n);
  if (n < 1e18) return Number((n / 1e15).toPrecision(3)) + " quadrillion";
  return "1 quintillion";
}

function ScaleControl({
  label,
  value,
  limit,
  onChange,
}: {
  label: string;
  value: number;
  limit: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className={styles.control}>
      {label}
      <strong>{rateLabel(value)}</strong>
      <input
        type="range"
        min={0}
        max={limit}
        step="any"
        value={Math.log10(value)}
        aria-label={label}
        aria-valuetext={rateLabel(value)}
        onChange={(event) =>
          onChange(Math.round(10 ** event.currentTarget.valueAsNumber))
        }
        onKeyDown={(event) => {
          // At low counts the native fractional arrow step rounds back to 1.
          if (event.key === "ArrowRight" || event.key === "ArrowUp") {
            event.preventDefault();
            onChange(Math.min(10 ** limit, value * 10));
          } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
            event.preventDefault();
            onChange(Math.max(1, Math.round(value / 10)));
          }
        }}
      />
      <span aria-hidden="true">
        1 <span>{rateLabel(10 ** limit)}</span>
      </span>
    </label>
  );
}

function Scenario({ label }: { label?: string }) {
  const region = regions.find((item) => item.label === label);
  if (region)
    return (
      <>
        <strong>{region.label} electricity budget</strong>
        <span>
          All the electricity sold at retail{" "}
          {region.label === "Los Angeles"
            ? "by LADWP"
            : "in " +
              (region.label === "United States" ? "the US" : region.label)}{" "}
          in 2024 could run {whole.format(region.servers)} DGX H200 servers for
          that year. Count each GPU as a separate machine and you get{" "}
          {whole.format(region.machines)} machines.
        </span>
      </>
    );
  switch (label) {
    case "1 PS5":
      return (
        <>
          <strong>One PlayStation 5</strong>
          <span>
            Sony rates the original PS5 GPU at 10.3 trillion floating-point
            operations per second. Imagine each operation could check a whole
            key.
          </span>
        </>
      );
    case "8 × H200":
      return (
        <>
          <strong>One DGX H200 server</strong>
          <span>
            Eight GPUs at 67 trillion floating-point operations per second each.
            Giving each operation an entire key check yields 536 trillion checks
            per second.
          </span>
        </>
      );
    case "1 trillion":
      return (
        <>
          <strong>One step every picosecond</strong>
          <span>
            One trillion is about a tenth of the number of floating-point
            operations a PS5 GPU can perform in a second. Checking an AES key
            takes many operations.
          </span>
        </>
      );
    default:
      return (
        <>
          <strong>Custom estimate</strong>
          <span>
            Adjust either slider to explore a different speed or fleet. Moving
            halfway across a slider covers half the powers of ten.
          </span>
        </>
      );
  }
}

function Sources() {
  return (
    <details className={styles.sources}>
      <summary>
        How we calculated the presets and where the numbers come from
      </summary>
      <p>
        The{" "}
        <a href="https://blog.playstation.com/2020/11/09/ps5-the-ultimate-faq/">
          original PS5
        </a>{" "}
        peaks at 10.3 TFLOPS. The{" "}
        <a href="https://www.nvidia.com/en-us/data-center/h200/">H200 SXM</a>{" "}
        peaks at 67 TFLOPS in single precision. One TFLOPS means a trillion
        floating-point operations per second. There is no direct conversion to
        key checks or Grover iterations.
      </p>
      <p>
        For each region we imagine spending a full year’s electricity sales on
        <a href="https://resources.nvidia.com/en-us-dgx-systems/dgx-h200-datasheet">
          {" "}
          eight-GPU DGX H200 servers
        </a>{" "}
        running at 10.2 kW each for all 8,784 hours of 2024. Each consumes
        89.5968 MWh. Divide annual sales by that amount, round down to whole
        servers and multiply by eight.
      </p>
      <ul>
        {regions.map((r) => (
          <li key={r.label}>
            <a href={r.source}>
              {r.label === "Los Angeles" ? "Los Angeles (LADWP)" : r.label}
            </a>{" "}
            · {whole.format(r.salesMWh)} MWh
          </li>
        ))}
      </ul>
      <p>
        The U.S. Energy Information Administration reports bundled sales for
        LADWP and total retail sales for California and the US. These scenarios
        ignore cooling outside the servers, other uses of electricity and
        hardware availability. They illustrate scale and do not measure
        installed computing power.
      </p>
      <p>
        Power defaults to 200 W for the baseline and console, rounded from
        <a href="https://www.playstation.com/en-za/legal/ecodesign/">
          {" "}
          Sony’s active gaming measurements
        </a>
        . For H200 presets each GPU gets one eighth of the full server’s maximum
        draw, or 1,275 W. We use the 2024 average retail electricity price from
        each region’s source above. The first three presets use the US average.
        A year of running costs covers 8,766 hours, matching the 365.25-day year
        in the paper. Changing the power estimate changes the bill while keeping
        the chosen machine count fixed.
      </p>
    </details>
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

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

function money(value: number) {
  if (value > 0 && value < 0.001) return "< $0.001";
  if (value > 0 && value < 0.1) return "$" + value.toFixed(3);
  if (value < 1e6) return dollars.format(value);
  return <>${scaleLabel(value)}</>;
}

function CostRow({
  name,
  machines,
  years,
  watts,
  price,
}: {
  name: string;
  machines: number;
  years: number;
  watts: string;
  price: string;
}) {
  if (
    !watts ||
    !price ||
    +watts <= 0 ||
    +price < 0 ||
    !Number.isFinite(+watts * +price * machines * years)
  ) {
    return (
      <tr>
        <th scope="row">{name}</th>
        <td colSpan={3}>Enter positive watts and a nonnegative rate.</td>
      </tr>
    );
  }
  const cost = electricityCost(machines, years, +watts, +price);
  return (
    <tr>
      <th scope="row">{name}</th>
      <td>{money(cost.hourly)}</td>
      <td>{money(cost.annually)}</td>
      <td>{money(cost.total)}</td>
    </tr>
  );
}

export default function KeySearch() {
  const [{ machines, stepsPerSecond }, setInputs] = useState<{
    machines: number;
    stepsPerSecond: number;
  }>(searchPresets[0]);
  const [watts, setWatts] = useState(String(searchPresets[0].watts));
  const [price, setPrice] = useState(String(searchPresets[0].cents));
  const [quantumWatts, setQuantumWatts] = useState("");
  function choose(preset: (typeof searchPresets)[number]) {
    setInputs(preset);
    setWatts(String(preset.watts));
    setPrice(String(preset.cents));
  }
  const selected = searchPresets.find(
    (p) => p.machines === machines && p.stepsPerSecond === stepsPerSecond,
  );
  const { classical, grover } = searchYears(machines, stepsPerSecond);
  const ages = grover / universeYears;

  return (
    <section className={"steps " + styles.section} id="key-search">
      <p className="eyebrow">AES-256-GCM · Interactive estimate</p>
      <h2>Could you find one key in the age of the universe?</h2>
      <p>
        Pick a scale for the search. Imagine a machine could test a whole AES
        key in one floating-point operation. These deliberately generous rates
        are hypothetical. Real GPUs cannot run Grover’s quantum algorithm.
      </p>
      <div className={styles.presets} role="group" aria-label="Search presets">
        {searchPresets.map((preset, index) => {
          const Icon = icons[index];
          return (
            <button
              key={preset.label}
              aria-pressed={selected === preset}
              onClick={() => choose(preset)}
            >
              <Icon size={18} aria-hidden="true" />
              {preset.label}
            </button>
          );
        })}
      </div>
      <div className={styles.scenario} aria-live="polite">
        <Scenario label={selected?.label} />
      </div>
      <div className={styles.layout}>
        <div className={styles.controls}>
          <ScaleControl
            label="Steps per second per machine"
            value={stepsPerSecond}
            limit={18}
            onChange={(stepsPerSecond) =>
              setInputs({ machines, stepsPerSecond })
            }
          />
          <ScaleControl
            label="Machines working together"
            value={machines}
            limit={12}
            onChange={(machines) => setInputs({ machines, stepsPerSecond })}
          />
          <div>
            Logarithmic sliders
            <button
              onClick={() => {
                choose(searchPresets[0]);
                setQuantumWatts("");
              }}
            >
              <RotateCcw size={14} /> Reset
            </button>
          </div>
        </div>
        <div className={styles.chart} aria-live="polite" aria-atomic="true">
          <h3>Time to reach a 50% chance</h3>
          <div className={styles.total}>
            Combined classical rate{" "}
            <strong>{scaleLabel(machines * stepsPerSecond)} checks/s</strong>
          </div>
          <small>Reference line · 13.8 billion years</small>
          <Timeline label="Classical search" years={classical} />
          <Timeline label="Quantum · Grover" years={grover} />
          <small>
            Log scale · Each tick is 10× the previous one, starting at 1 year.
          </small>
          <p>
            If the same number of quantum machines each ran a full Grover
            iteration per step, the search would take{" "}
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
      <div className={styles.cost}>
        <h3>What would the electricity cost?</h3>
        <p>
          Change the power draw or local rate to estimate the bill for{" "}
          {whole.format(machines)} {machines === 1 ? "machine" : "machines"}.
          The last column assumes the search runs until it reaches a 50% chance.
        </p>
        <div className={styles.fields}>
          <label>
            US cents per kWh
            <input
              type="number"
              min="0"
              step="any"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </label>
          <label>
            Watts per classical machine
            <input
              type="number"
              min="0"
              step="any"
              value={watts}
              onChange={(e) => setWatts(e.target.value)}
            />
          </label>
          <label>
            Watts per quantum machine
            <input
              type="number"
              min="0"
              step="any"
              value={quantumWatts}
              placeholder="Optional"
              onChange={(e) => setQuantumWatts(e.target.value)}
            />
          </label>
        </div>
        <div className={styles.bill} aria-live="polite">
          <table aria-label="Estimated electricity costs in US dollars">
            <thead>
              <tr>
                <th scope="col">Search</th>
                <th scope="col">Per hour</th>
                <th scope="col">Per year</th>
                <th scope="col">To 50% chance</th>
              </tr>
            </thead>
            <tbody>
              <CostRow
                name="Classical"
                machines={machines}
                years={classical}
                watts={watts}
                price={price}
              />
              {quantumWatts && (
                <CostRow
                  name="Grover"
                  machines={machines}
                  years={grover}
                  watts={quantumWatts}
                  price={price}
                />
              )}
            </tbody>
          </table>
        </div>
        <p>
          Electricity only, at constant prices. Hardware, replacements and
          facility cooling are excluded. Enter your own hypothetical quantum
          wattage to compare Grover. GPU power figures cannot predict it.
        </p>
      </div>
      <p>
        Try moving the machine count from one to a million while keeping the
        speed, wattage and rate fixed. Classical search gets a million times
        faster. The hourly bill grows by the same factor, so the classical
        electricity cost to reach 50% stays the same. Grover gets only a
        thousand times faster.
      </p>
      <p>
        These are hypothetical speeds. The estimate covers direct key search. A
        stolen key file or a guessed browser passphrase can bypass that work.
      </p>
      <Sources />
      <a
        className="textlink"
        href="/papers/mathematics#10-how-long-would-a-key-search-take"
      >
        See the math and assumptions <ArrowRight size={16} />
      </a>
    </section>
  );
}
