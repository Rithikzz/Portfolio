import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Globe, RotateCcw, ScanLine } from "lucide-react";
import useReducedMotion from "../hooks/useReducedMotion";

const SAMPLE_LEADS = [
  { id: 1, name: "Sample lead A", source: "Website enquiry", status: "New" },
  { id: 2, name: "Sample lead B", source: "Referral", status: "Contacted" },
  { id: 3, name: "Sample lead C", source: "Campaign", status: "Won" },
];
const STATUS_CYCLE = ["New", "Contacted", "Won"];
const SCAN_MS = 1900;

const AI_SUMMARIES = [
  "Sample scan complete — objects flagged: laptop, cup, book and chair (from the project's YOLO output).",
  "Sample frame loaded — clause view with high, medium and low severity filters.",
  "Sample frame loaded — NEO dashboard with close approaches, hazardous count and filters.",
  "Sample frame loaded — Sahayak kiosk, step 1 of 8 in the guided form.",
];

export default function ServiceDemo({ service }) {
  const reduced = useReducedMotion();
  const isAi = service.id === "ai";
  const previews = service.previews;
  const [tab, setTab] = useState(0);
  const [broken, setBroken] = useState({});
  const [leads, setLeads] = useState(SAMPLE_LEADS);
  const [scanning, setScanning] = useState(false);
  const [scanDone, setScanDone] = useState(false);
  const timerRef = useRef(0);
  const tabsRef = useRef([]);

  const active = previews[tab] || previews[0];
  const activeLabel = useMemo(() => active.label.split(" — ")[0], [active]);
  const isBroken = Boolean(broken[active.src]);

  useEffect(
    () => () => {
      window.clearTimeout(timerRef.current);
    },
    []
  );

  const selectTab = useCallback(
    (index) => {
      window.clearTimeout(timerRef.current);
      setScanning(false);
      setScanDone(false);
      setTab(((index % previews.length) + previews.length) % previews.length);
    },
    [previews.length]
  );

  const onTabKey = (event, index) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % previews.length;
    if (event.key === "ArrowLeft") next = (index - 1 + previews.length) % previews.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = previews.length - 1;
    selectTab(next);
    tabsRef.current[next]?.focus();
  };

  const cycleLead = (id) => {
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== id) return lead;
        const at = STATUS_CYCLE.indexOf(lead.status);
        return { ...lead, status: STATUS_CYCLE[(at + 1) % STATUS_CYCLE.length] };
      })
    );
  };

  const runScan = () => {
    if (scanning) return;
    window.clearTimeout(timerRef.current);
    if (reduced) {
      setScanning(false);
      setScanDone(true);
      return;
    }
    setScanDone(false);
    setScanning(true);
    timerRef.current = window.setTimeout(() => {
      setScanning(false);
      setScanDone(true);
    }, SCAN_MS);
  };

  const resetScan = () => {
    window.clearTimeout(timerRef.current);
    setScanning(false);
    setScanDone(false);
  };

  return (
    <div className={`demo demo-${service.id}`}>
      <div className="demo-frame">
        <div className="demo-chrome">
          <span className="demo-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="demo-url">
            <Globe aria-hidden="true" /> {active.url}
          </span>
          <span className="demo-live">
            <i aria-hidden="true" /> Interactive
          </span>
        </div>

        <div
          className={`demo-screen ${scanning ? "is-scanning" : ""}`}
          id={`demo-panel-${service.id}`}
          role="tabpanel"
          aria-label={`${activeLabel} preview`}
        >
          {isBroken ? (
            <div className="demo-broken">
              <span>Preview unavailable</span>
              <small>{active.label}</small>
            </div>
          ) : (
            <img
              key={active.src + tab}
              src={active.src}
              alt={active.label}
              loading="lazy"
              decoding="async"
              draggable="false"
              onError={() => setBroken((prev) => ({ ...prev, [active.src]: true }))}
            />
          )}
          {scanning ? <span className="demo-scanline" aria-hidden="true" /> : null}
          <span className="demo-sample-tag">Sample preview · real project screenshot</span>
        </div>

        <div className="demo-tabs" role="tablist" aria-label={`${service.kicker} demo screens`}>
          {previews.map((preview, index) => {
            const short = preview.label.split(" — ")[0];
            return (
              <button
                key={preview.src + preview.label}
                ref={(node) => {
                  tabsRef.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`demo-tab-${service.id}-${index}`}
                aria-selected={tab === index}
                aria-controls={`demo-panel-${service.id}`}
                tabIndex={tab === index ? 0 : -1}
                className={`demo-tab ${tab === index ? "is-active" : ""}`}
                onClick={() => selectTab(index)}
                onKeyDown={(event) => onTabKey(event, index)}
              >
                <em>{String(index + 1).padStart(2, "0")}</em>
                <span>{short}</span>
              </button>
            );
          })}
        </div>
      </div>

      {isAi ? (
        <aside className="demo-widget demo-widget-ai" aria-label="Interactive sample scan">
          <div className="demo-widget-head">
            <span className="demo-widget-dot" aria-hidden="true" />
            Interactive sample
            <em>{scanning ? "Scanning" : scanDone ? "Complete" : "Ready"}</em>
          </div>
          <p className="demo-scan-status" role="status" aria-live="polite">
            {scanDone
              ? AI_SUMMARIES[tab]
              : scanning
                ? "Scanning sample frame…"
                : "Run a simulated scan over this project screenshot."}
          </p>
          <div className="demo-widget-foot">
            <button
              type="button"
              className="demo-run"
              onClick={runScan}
              disabled={scanning}
            >
              {scanning ? "Scanning…" : scanDone ? "Scan again" : "Run sample scan"}
              <ScanLine aria-hidden="true" />
            </button>
            {scanDone ? (
              <button type="button" className="demo-reset" onClick={resetScan}>
                <RotateCcw aria-hidden="true" /> Reset
              </button>
            ) : null}
          </div>
          <p className="demo-widget-note">
            Interactive sample over a real project screenshot — not live inference.
          </p>
        </aside>
      ) : (
        <aside className="demo-widget demo-widget-web" aria-label="Sample lead pipeline widget">
          <div className="demo-widget-head">
            <span className="demo-widget-dot" aria-hidden="true" />
            Pipeline widget
            <em>Interactive</em>
          </div>
          <ul className="demo-leads">
            {leads.map((lead) => (
              <li key={lead.id}>
                <span className="lead-name">
                  {lead.name}
                  <small>{lead.source}</small>
                </span>
                <button
                  type="button"
                  className={`lead-status is-${lead.status.toLowerCase()}`}
                  onClick={() => cycleLead(lead.id)}
                  aria-label={`${lead.name}: ${lead.status}. Change sample status`}
                >
                  {lead.status}
                </button>
              </li>
            ))}
          </ul>
          <p className="demo-widget-note">
            Sample data — not real customer records. Click a status to advance it.
          </p>
        </aside>
      )}
    </div>
  );
}
