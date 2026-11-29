import { useEffect, useMemo, useRef, useState } from "react";
import { TIPS } from "../tips.js";
import {
  BowlIcon, BulbIcon, CheckCircleIcon, CloseIcon, HeartIcon,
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

const SHOW_MS = 10000;   // how long a tip stays on screen
const HIDE_MS = 4000;    // gap before the next tip slides in
const FIRST_MS = 1800;   // delay before the very first tip

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function TipsPanel() {
  const tips = useMemo(() => shuffle(TIPS), []);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [cycle, setCycle] = useState(0);
  const first = useRef(true);

  useEffect(() => {
    if (dismissed || paused) return;
    const wait = visible ? SHOW_MS : first.current ? FIRST_MS : HIDE_MS;
    const t = setTimeout(() => {
      if (visible) {
        setVisible(false);
      } else {
        if (!first.current) setIndex((i) => (i + 1) % tips.length);
        first.current = false;
        setCycle((c) => c + 1);
        setVisible(true);
      }
    }, wait);
    return () => clearTimeout(t);
  }, [visible, paused, dismissed, tips.length]);

  const pause = () => visible && setPaused(true);
  const resume = () => { if (paused) { setPaused(false); setCycle((c) => c + 1); } };

  const tip = tips[index];
  const cat = CATEGORY[tip.cat];
  const Icon = cat.icon;

  if (dismissed) {
    return (
      <button
        className="tip-fab glass" aria-label="Show health tips"
        onClick={() => { setDismissed(false); setVisible(true); setCycle((c) => c + 1); }}
      >
        <BulbIcon size={20} />
      </button>
    );
  }

  return (
    <aside
      className={`glass tip-panel ${visible ? "show" : ""}`}
      aria-label="Health tip"
      aria-hidden={!visible}
      onMouseEnter={pause} onMouseLeave={resume}
      onFocus={pause} onBlur={resume}
    >
      <div className="tip-head">
        <span className="icon-bubble small"><Icon size={16} /></span>
        <span className="tip-cat">{cat.label}</span>
        <button className="tip-close" aria-label="Hide tips" onClick={() => { setDismissed(true); setVisible(false); }}>
          <CloseIcon size={16} />
        </button>
      </div>

      {tip.cat === "myth" ? (
        <>
          <p className="tip-text"><span className="tip-tag">Myth</span>{tip.text}</p>
          <p className="tip-fact"><strong>Reality:</strong> {tip.fact}</p>
        </>
      ) : (
        <p className="tip-text">{tip.text}</p>
      )}

      <p className="tip-foot">General wellness information, not medical advice.</p>
      <span key={cycle} className="tip-progress" style={{ animationDuration: `${SHOW_MS}ms`, animationPlayState: paused ? "paused" : "running" }} />
    </aside>
  );
}
