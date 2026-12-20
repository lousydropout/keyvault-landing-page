"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronRight, Search } from "lucide-react";
import Link from "next/link";
import tasks from "./tasks.json";
import styles from "./guide.module.css";
import { guide, releaseGuide, repo } from "@/components/links";

const versions = {
  preview: { name: "Extension · 0.7.0", manual: guide, first: "A01" },
  store: { name: "Extension · 0.5.0", manual: releaseGuide, first: "A01" },
  mobile: {
    name: "Mobile app · Preview",
    manual: repo + "/blob/main/mobile/docs/user-guide.md",
    first: "M01",
  },
  legacy: { name: "Extension · 0.2.0", manual: "/docs", first: "install" },
};
type Version = keyof typeof versions;
type Task = (typeof tasks)[number];
const legacy = [
  ["install", "Set up with a public wallet address", "encryption"],
  ["login", "Save, edit or fill a login", "logins"],
  ["sync", "Publish to Astar or Base", "sync"],
  ["restore", "Restore with the original key", "restore"],
  ["files", "Save files before upgrading", "files"],
  ["messages", "Exchange encrypted messages", "messages"],
];
const shared = ["A01", "A03", "A06", "B01", "G05"];
function available(v: Version) {
  return tasks.filter(({ ids: [id] }) => {
    if (v === "mobile") return id.startsWith("M") || id === "F05";
    if (v === "store") return id.startsWith("S") || shared.includes(id);
    return v === "preview" && !id.startsWith("S") && !id.startsWith("M");
  });
}
function route(v: Version, t: Task) {
  return "#" + v + "-" + t.ids[0];
}
function UpgradeNotice({ task, version }: { task: Task; version: Version }) {
  if (
    version !== "preview" ||
    !["B01", "B02", "B07", "B11", "B13", "C08", "C11", "C12"].includes(
      task.ids[0],
    )
  )
    return null;
  return (
    <p>
      <strong>Using an existing GitHub vault?</strong> The first 0.7.0 sync can
      upgrade its history automatically, even without edits or after restore.
      0.5.0 cannot read the upgraded history. Sync every browser first, save the
      vault key and encrypted JSON separately, then update all browsers before
      syncing again. Practice with a disposable repository.
    </p>
  );
}
function Steps({ task, version }: { task: Task; version: Version }) {
  const [done, setDone] = useState<boolean[]>([]);
  const count = done.filter(Boolean).length;
  return (
    <div className={styles.steps}>
      <p className="eyebrow">{versions[version].name}</p>
      <h2>{task.title}</h2>
      <UpgradeNotice task={task} version={version} />
      <div className={styles.progress}>
        <progress
          value={count}
          max={task.steps.length}
          aria-label="Steps marked done"
        />
        <span role="status">
          {count === task.steps.length
            ? "Checklist complete"
            : count + " of " + task.steps.length}
        </span>
      </div>
      <ol>
        {task.steps.map((step, i) => (
          <li key={step}>
            <label>
              <input
                type="checkbox"
                checked={!!done[i]}
                onChange={(e) => {
                  const next = [...done];
                  next[i] = e.target.checked;
                  setDone(next);
                }}
              />
              <span>
                <b>Step {i + 1}</b>
                {step}
              </span>
            </label>
          </li>
        ))}
      </ol>
      <div className={styles.row}>
        <button type="button" onClick={() => setDone([])} disabled={!count}>
          Reset steps
        </button>
        <a href={versions[version].manual}>Full guide ↗</a>
      </div>
      <small>
        Check steps yourself. Changing tasks or reloading clears progress.
      </small>
    </div>
  );
}
export default function Walkthrough() {
  const [ready, setReady] = useState(false);
  const [version, setVersion] = useState<Version>("preview");
  const [current, setCurrent] = useState("A01");
  const [query, setQuery] = useState("");
  const target = useRef<HTMLDivElement>(null);
  const options = available(version);

  const words = query.trim().toLowerCase().split(/\s+/);
  const matches = options.filter((t) =>
    words.every((w) =>
      [t.title, ...t.steps].join(" ").toLowerCase().includes(w),
    ),
  );
  const task = matches.find((t) => t.ids[0] === current) ?? matches[0];
  function showSteps() {
    requestAnimationFrame(() => {
      const node = target.current;
      if (!node) return;
      node.focus({ preventScroll: true });
      const top = node.getBoundingClientRect().top;
      if (innerWidth <= 760 || top < 85 || top > innerHeight / 2)
        node.scrollIntoView({ block: "start" });
    });
  }
  useEffect(() => {
    setReady(true);
    function read() {
      if (
        ["#history", "#recovery", "#scenarios", "#storage"].includes(
          location.hash,
        )
      ) {
        requestAnimationFrame(() => {
          const node = document.getElementById(location.hash.slice(1));
          if (node instanceof HTMLDetailsElement) node.open = true;
          node?.scrollIntoView();
        });
        return;
      }
      if (location.hash === "#wallet-guide") {
        setVersion("legacy");
        setCurrent("install");
        setQuery("");
        return;
      }
      const [v, id] = location.hash.slice(1).split("-");
      if (!location.hash) {
        setVersion("preview");
        setCurrent("A01");
        setQuery("");
        return;
      }
      if (
        !(
          Object.hasOwn(versions, v) &&
          available(v as Version).some((t) => t.ids[0] === id)
        )
      )
        return;
      setVersion(v as Version);
      setCurrent(id);
      setQuery("");
      showSteps();
    }
    read();
    window.addEventListener("hashchange", read);
    // A repeated fragment does not emit hashchange, and filtering may hide its anchor.
    function revisit(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      )
        return;
      const href = event.target.closest("a")?.getAttribute("href");
      if (
        href &&
        href === location.hash &&
        /^#(preview|store|mobile)-/.test(href)
      ) {
        event.preventDefault();
        read();
      }
    }
    document.addEventListener("click", revisit);
    return () => {
      document.removeEventListener("click", revisit);
      window.removeEventListener("hashchange", read);
    };
  }, []);
  function change(v: Version) {
    setVersion(v);
    setCurrent(versions[v].first);
    setQuery("");
    history.replaceState(
      null,
      "",
      v === "legacy" ? "#wallet-guide" : "#" + v + "-" + versions[v].first,
    );
  }
  if (!ready)
    return (
      <div className={styles.manuals}>
        {(["preview", "store", "mobile"] as const).map((v) => (
          <section key={v}>
            <h2>{versions[v].name}</h2>
            {available(v).map((t) => (
              <details key={t.ids[0]} id={route(v, t).slice(1)}>
                <summary>{t.title}</summary>
                <UpgradeNotice task={t} version={v} />
                <ol>
                  {t.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </details>
            ))}
          </section>
        ))}
      </div>
    );
  return (
    <div className={styles.workspace}>
      <div className={styles.picker}>
        <label>
          My version
          <select
            value={version}
            onChange={(e) => change(e.target.value as Version)}
          >
            {Object.entries(versions).map(([v, { name }]) => (
              <option key={v} value={v}>
                {name}
              </option>
            ))}
          </select>
        </label>
        {version === "legacy" ? (
          <nav aria-label="Extension 0.2.0 guide">
            {legacy.map(([id, name, anchor]) => (
              <Link key={id} href={"/docs#" + anchor}>
                {name} <ArrowRight size={16} />
              </Link>
            ))}
          </nav>
        ) : (
          <>
            <label className={styles.search}>
              <Search size={17} />
              <input
                aria-label="Find a task"
                placeholder="Find a task"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div className={styles.row}>
              <small role="status">
                {matches.length} {matches.length === 1 ? "task" : "tasks"}
              </small>
              {query && (
                <button onClick={() => setQuery("")}>Clear search</button>
              )}
            </div>
            <nav aria-label="Tasks" key={version}>
              {matches.map((t) => (
                <a
                  key={t.ids[0]}
                  href={route(version, t)}
                  id={route(version, t).slice(1)}
                  aria-current={t === task ? "step" : undefined}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
                      return;
                    e.preventDefault();
                    if (location.hash !== route(version, t))
                      history.pushState(null, "", route(version, t));
                    setCurrent(t.ids[0]);
                    showSteps();
                  }}
                >
                  {t.title}
                  {t === task ? (
                    <ChevronRight size={17} />
                  ) : (
                    <ArrowRight size={15} />
                  )}
                </a>
              ))}
            </nav>
            {!matches.length && (
              <p>
                No matching task for this version. Try a shorter search or check
                the version beside the Keyvault logo.
              </p>
            )}
          </>
        )}
      </div>
      <div ref={target} tabIndex={-1} className={styles.detail}>
        {version !== "legacy" && !matches.length ? (
          <div className={styles.steps}>
            <h2>No matching instructions</h2>
            <button onClick={() => setQuery("")}>
              Show all tasks for this version
            </button>
          </div>
        ) : task ? (
          <Steps task={task} version={version} key={version + task.ids[0]} />
        ) : (
          <div className={styles.steps}>
            <h2>Using Keyvault 0.2.0?</h2>
            <p>
              Before upgrading, keep the existing installation and save both the
              encryption key and an encrypted export. A public wallet address
              alone cannot restore passwords.
            </p>
            <Link href="/docs#files">Back up 0.2.0 first</Link>
          </div>
        )}
      </div>
    </div>
  );
}
