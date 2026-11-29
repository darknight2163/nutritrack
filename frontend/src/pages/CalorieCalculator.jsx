import { useId, useState } from "react";
import { ApiError, calculateCalories } from "../api.js";
import useCountUp from "../hooks/useCountUp.js";
import Photo from "../components/Photo.jsx";
import Hero from "../components/Hero.jsx";
import { IMAGES } from "../images.js";
import { FlameIcon, TargetIcon, TrendDownIcon, TrendUpIcon } from "../components/Icons.jsx";

const LIMITS = {
  age: [15, 100, "Age must be between 15 and 100."],
  height_cm: [100, 250, "Height must be between 100 and 250 cm."],
  weight_kg: [25, 300, "Weight must be between 25 and 300 kg."],
};

const GENDERS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

const ACTIVITIES = [
  { value: "sedentary", label: "Sedentary", hint: "Little or no exercise" },
  { value: "light", label: "Lightly active", hint: "Exercise 1 to 3 days a week" },
  { value: "moderate", label: "Moderately active", hint: "Exercise 3 to 5 days a week" },
  { value: "active", label: "Very active", hint: "Exercise 6 to 7 days a week" },
  { value: "very_active", label: "Extremely active", hint: "Hard training or physical job" },
];

const GOAL_ICON = { lose: TrendDownIcon, maintain: TargetIcon, gain: TrendUpIcon };
const GOAL_PHOTO = { lose: IMAGES.weightLost, maintain: IMAGES.weight, gain: IMAGES.plank };

const initial = { age: "", gender: "male", height_cm: "", weight_kg: "", activity_level: "moderate" };

function validate(form) {
  const errors = {};
  for (const [key, [min, max, msg]] of Object.entries(LIMITS)) {
    const n = Number(form[key]);
    if (form[key] === "" || Number.isNaN(n) || n < min || n > max) errors[key] = msg;
  }
  if (!errors.age && !Number.isInteger(Number(form.age))) errors.age = "Age must be a whole number.";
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

function Result({ data }) {
  const tdee = useCountUp(data?.tdee);
  if (!data) {
    return (
      <div className="result-empty">
        <p className="eyebrow">Your results</p>
        <h2>Enter your details to begin</h2>
        <p className="muted">Your maintenance calories and weight goal targets will show up here.</p>
        <div className="ghost-list" aria-hidden="true">
          <span className="ghost big" /><span className="ghost" /><span className="ghost" /><span className="ghost" />
        </div>
      </div>
    );
  }
  return (
    <div className="result" aria-live="polite">
      <p className="eyebrow">Daily maintenance</p>
      <p className="big-number">{tdee.toLocaleString()}<span> kcal / day</span></p>
      <p className="muted">
        Resting rate <strong>{data.bmr.toLocaleString()} kcal</strong>, activity factor {data.activity_multiplier}
      </p>

      <ul className="goal-list">
        {data.targets.map((t) => {
          const Icon = GOAL_ICON[t.goal];
          return (
            <li key={t.goal} className={`goal ${t.goal === "maintain" ? "goal-main" : ""}`}>
              <span className="goal-thumb">
                <Photo image={GOAL_PHOTO[t.goal]} sizes="48px" />
                <span className="goal-badge"><Icon size={12} /></span>
              </span>
              <span className="goal-label">{t.label}</span>
              <span className="goal-adj">
                {t.adjustment === 0 ? "No change" : `${t.adjustment > 0 ? "+" : "-"}${Math.abs(t.adjustment)}`}
              </span>
              <strong className="goal-val">{t.daily_calories.toLocaleString()}</strong>
            </li>
          );
        })}
      </ul>

      {data.notes.map((n) => <p key={n} className="note">{n}</p>)}
      <p className="fine-print">
        Estimated with the {data.formula} equation. A guide only, not medical advice.
      </p>
    </div>
  );
}

export default function CalorieCalculator() {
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
      const data = await calculateCalories({
        age: Number(form.age),
        gender: form.gender,
        height_cm: Number(form.height_cm),
        weight_kg: Number(form.weight_kg),
        activity_level: form.activity_level,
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
        title="Daily Calories"
        lede="Find out how much energy your body uses in a day."
        image={IMAGES.calories}
        accents={[{ at: "bl", image: IMAGES.plank, label: "Stay active" }]}
      />

      <div className="calc-grid">
        <form className="glass card-pad" onSubmit={onSubmit} noValidate>
          <div className="row-2">
            <NumberField id={`${uid}-age`} label="Age" unit="yrs" value={form.age}
              onChange={set("age")} error={errors.age} min="15" max="100" step="1" />
            <fieldset className="field">
              <legend>Sex</legend>
              <div className="segmented" role="radiogroup">
                {GENDERS.map((g) => (
                  <label key={g.value} className={form.gender === g.value ? "on" : ""}>
                    <input type="radio" name="gender" value={g.value}
                      checked={form.gender === g.value} onChange={() => set("gender")(g.value)} />
                    {g.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="row-2">
            <NumberField id={`${uid}-h`} label="Height" unit="cm" value={form.height_cm}
              onChange={set("height_cm")} error={errors.height_cm} min="100" max="250" step="0.1" />
            <NumberField id={`${uid}-w`} label="Weight" unit="kg" value={form.weight_kg}
              onChange={set("weight_kg")} error={errors.weight_kg} min="25" max="300" step="0.1" />
          </div>

          <fieldset className="field">
            <legend>Activity level</legend>
            <div className="activity-list" role="radiogroup">
              {ACTIVITIES.map((a) => (
                <label key={a.value} className={`activity ${form.activity_level === a.value ? "on" : ""}`}>
                  <input type="radio" name="activity" value={a.value}
                    checked={form.activity_level === a.value} onChange={() => set("activity_level")(a.value)} />
                  <span className="activity-text">
                    <strong>{a.label}</strong>
                    <small>{a.hint}</small>
                  </span>
                  <span className="check" aria-hidden="true" />
                </label>
              ))}
            </div>
          </fieldset>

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
