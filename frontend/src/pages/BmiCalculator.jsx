import { useId, useState } from "react";
import { ApiError, calculateBmi } from "../api.js";
import Hero from "../components/Hero.jsx";
import { IMAGES } from "../images.js";

const LIMITS = {
  height_cm: [100, 250, "Height must be between 100 and 250 cm."],
  weight_kg: [25, 300, "Weight must be between 25 and 300 kg."],
};

const initial = { height_cm: "", weight_kg: "" };

// Visual range of the scale bar (BMI values outside this are clamped to the ends).
const SCALE_MIN = 10;
const SCALE_MAX = 40;

function validate(form) {
  const errors = {};
  for (const [key, [min, max, msg]] of Object.entries(LIMITS)) {
    const n = Number(form[key]);
    if (form[key] === "" || Number.isNaN(n) || n < min || n > max) errors[key] = msg;
  }
  return errors;
}

function NumberField({ id, label, unit, value, onChange, error, min, max, step }) {
  const errId = `${id}-err`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={`input-wrap ${error ? "has-error" : ""}`}>
        <input
          id={id} type="number" inputMode="decimal" value={value} min={min} max={max} step={step}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error} aria-describedby={error ? errId : undefined}
          placeholder="0"
        />
        <span className="unit">{unit}</span>
      </div>
      {error && <p className="field-error" id={errId}>{error}</p>}
    </div>
  );
}

const pct = (bmi) => {
  const clamped = Math.min(Math.max(bmi, SCALE_MIN), SCALE_MAX);
  return ((clamped - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;
};

function Scale({ scale, bmi, category }) {
  // Band widths come from the backend thresholds so the UI never duplicates them.
  const edges = scale.map((b) => ({
    ...b,
    from: Math.max(b.min, SCALE_MIN),
    to: Math.min(b.max ?? SCALE_MAX, SCALE_MAX),
  }));
  return (
    <div className="bmi-scale">
      <div className="bmi-track" role="img" aria-label={`BMI ${bmi} is in the ${category} range`}>
        {edges.map((b) => (
          <span
            key={b.category}
            className={`bmi-band bmi-${b.category} ${b.category === category ? "on" : ""}`}
            style={{ flexGrow: b.to - b.from }}
          />
        ))}
        <span className="bmi-marker" style={{ left: `${pct(bmi)}%` }} aria-hidden="true" />
      </div>
      <div className="bmi-ticks" aria-hidden="true">
        {scale.slice(1).map((b) => (
          <span key={b.category} style={{ left: `${pct(b.min)}%` }}>{b.min}</span>
        ))}
      </div>
    </div>
  );
}

function Result({ data }) {
  if (!data) {
    return (
      <div className="result-empty">
        <p className="eyebrow">Your results</p>
        <h2>Enter your details to begin</h2>
        <p className="muted">Your body mass index and weight category will show up here.</p>
        <div className="ghost-list" aria-hidden="true">
          <span className="ghost big" /><span className="ghost" /><span className="ghost" />
        </div>
      </div>
    );
  }
  const { min_kg, max_kg } = data.healthy_weight_range;
  return (
    <div className="result" aria-live="polite">
      <p className="eyebrow">Your BMI</p>
      <p className="big-number">{data.bmi.toFixed(1)}<span> kg/m²</span></p>
      <p><span className={`bmi-badge bmi-${data.category}`}>{data.label}</span></p>

      <Scale scale={data.scale} bmi={data.bmi} category={data.category} />

      <ul className="goal-list">
        <li className="goal goal-main bmi-fact">
          <span className="goal-label">Healthy weight for your height</span>
          <strong className="goal-val">{min_kg} to {max_kg} kg</strong>
        </li>
      </ul>

      {data.notes.map((n) => <p key={n} className="note">{n}</p>)}
      <p className="fine-print">
        Calculated as {data.formula}, using WHO adult categories. A screening guide only, not medical advice.
        It does not apply to children or teens under 18, and it can misjudge very muscular people.
      </p>
    </div>
  );
}

export default function BmiCalculator() {
  const uid = useId();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const set = (key) => (value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    setFormError("");
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length) return;

    setLoading(true);
    try {
      const data = await calculateBmi({
        height_cm: Number(form.height_cm),
        weight_kg: Number(form.weight_kg),
      });
      setResult(data);
    } catch (err) {
      if (err instanceof ApiError) {
        setErrors((cur) => ({ ...cur, ...err.fieldErrors }));
        setFormError(err.message);
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="page" aria-labelledby="page-title">
      <Hero
        eyebrow="Calculator"
        title="BMI Calculator"
        lede="Enter your height and weight to see your body mass index and category."
        image={IMAGES.bmi}
        accents={[{ at: "bl", image: IMAGES.weight, label: "Know your numbers" }]}
      />

      <div className="calc-grid">
        <form className="glass card-pad" onSubmit={onSubmit} noValidate>
          <div className="row-2">
            <NumberField id={`${uid}-h`} label="Height" unit="cm" value={form.height_cm}
              onChange={set("height_cm")} error={errors.height_cm} min="100" max="250" step="0.1" />
            <NumberField id={`${uid}-w`} label="Weight" unit="kg" value={form.weight_kg}
              onChange={set("weight_kg")} error={errors.weight_kg} min="25" max="300" step="0.1" />
          </div>

          {formError && <p className="form-error" role="alert">{formError}</p>}

          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? <><span className="spinner" aria-hidden="true" /> Calculating</> : "Calculate"}
          </button>
        </form>

        <div className="glass card-pad result-card">
          <Result data={result} />
        </div>
      </div>
    </section>
  );
}
