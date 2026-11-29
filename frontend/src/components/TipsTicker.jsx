import { useEffect, useMemo, useState } from "react";
import { TIPS } from "../tips.js";
import {
  BowlIcon, BulbIcon, CheckCircleIcon, HeartIcon,
  MoonIcon, PostureIcon, PulseIcon, ShieldIcon,
} from "./Icons.jsx";

const CATEGORY = {
  habit:   { label: "Daily habit",  icon: CheckCircleIcon },
  food:    { label: "Eat well",     icon: BowlIcon },
  move:    { label: "Move",         icon: PulseIcon },
  rest:    { label: "Rest",         icon: MoonIcon },
  mind:    { label: "Mind",         icon: HeartIcon },
  posture: { label: "Alignment",    icon: PostureIcon },
  fact:    { label: "Good to know", icon: BulbIcon },
  myth:    { label: "Myth buster",  icon: ShieldIcon },
};

const TYPE_MS = 24;        // delay per typed character
const ERASE_MS = 12;       // delay per erase step
const ERASE_STEP = 3;      // characters removed per erase step
const GAP_MS = 500;        // empty pause before the next tip starts
const HOLD_MIN = 3200;     // how long a finished tip stays readable ...
const HOLD_PER_CHAR = 24;  // ... plus this much per character

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Module level, so the sequence carries on across page changes instead of restarting.
const ORDER = shuffle(TIPS);
let cursor = 0;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Fixed-size area that types wellness tips one after another, forever. */
export default function TipsTicker() {
  const reduce = useMemo(prefersReducedMotion, []);
  const [idx, setIdx] = useState(cursor);
  const [n, setN] = useState(0);              // characters currently shown
  const [phase, setPhase] = useState("typing"); // typing | holding | erasing | gap
  const [paused, setPaused] = useState(false);

  const tip = ORDER[idx];
  const isMyth = tip.cat === "myth";
  const len1 = tip.text.length;
  const total = len1 + (isMyth ? tip.fact.length : 0);
  const cat = CATEGORY[tip.cat];
  const Icon = cat.icon;

  const advance = () => {
    cursor = (idx + 1) % ORDER.length;
    setIdx(cursor);
  };
  const holdFor = HOLD_MIN + total * HOLD_PER_CHAR;

  // Reduced motion: no typing, just swap whole tips calmly.
  useEffect(() => {
    if (!reduce || paused) return;
    const t = setTimeout(advance, holdFor);
    return () => clearTimeout(t);
  }, [reduce, paused, idx]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (reduce || paused) return;
    let t;
    if (phase === "typing") {
      if (n < total) {
        const ch = (n < len1 ? tip.text : tip.fact)[n < len1 ? n : n - len1];
        const extra = ch === "." || ch === "," ? 140 : 0;
        t = setTimeout(() => setN(n + 1), TYPE_MS + extra);
      } else {
        t = setTimeout(() => setPhase("holding"), 0);
      }
    } else if (phase === "holding") {
      t = setTimeout(() => setPhase("erasing"), holdFor);
    } else if (phase === "erasing") {
      if (n > 0) t = setTimeout(() => setN(Math.max(0, n - ERASE_STEP)), ERASE_MS);
      else t = setTimeout(() => setPhase("gap"), 0);
    } else {
      t = setTimeout(() => { advance(); setPhase("typing"); }, GAP_MS);
    }
    return () => clearTimeout(t);
  }, [phase, n, idx, paused, reduce]); // eslint-disable-line react-hooks/exhaustive-deps

  const shown = reduce ? total : n;
  const part1 = tip.text.slice(0, shown);
  const part2 = isMyth ? tip.fact.slice(0, Math.max(0, shown - len1)) : "";
  const caretInSecond = isMyth && shown > len1;

  return (
    <aside
      className="glass tip-ticker"
      aria-label="Wellness tip"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      tabIndex={0}
    >
      <div className="ticker-head">
        <span className="icon-bubble small"><Icon size={16} /></span>
        <span className="tip-cat">{cat.label}</span>
        <span className="ticker-live" aria-hidden="true" />
      </div>

      {/* The typing animation is decorative; screen readers get the whole tip at once. */}
      <span className="sr-only">
        {isMyth ? `Myth: ${tip.text} Reality: ${tip.fact}` : tip.text}
      </span>

      <div className="ticker-body" aria-hidden="true">
        <p className="ticker-text">
          {isMyth && <span className="tip-tag">Myth</span>}
          {part1}
          {!caretInSecond && <span className="caret" />}
        </p>
        {isMyth && part2.length > 0 && (
          <p className="ticker-fact">
            <strong>Reality:</strong> {part2}
            <span className="caret" />
          </p>
        )}
      </div>

      <p className="tip-foot">General wellness information, not medical advice.</p>
    </aside>
  );
}
