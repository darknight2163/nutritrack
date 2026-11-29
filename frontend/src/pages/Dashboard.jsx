import { ArrowIcon, FlameIcon, FoodSearchIcon, GaugeIcon } from "../components/Icons.jsx";
import Photo from "../components/Photo.jsx";
import Hero from "../components/Hero.jsx";
import { IMAGES } from "../images.js";

const tools = [
  { to: "#/calories", title: "Daily Calories", icon: FlameIcon, live: true, image: IMAGES.calories,
    text: "Work out how much energy you burn in a day from your age, size and activity." },
  { to: "#/bmi", title: "BMI Calculator", icon: GaugeIcon, live: false, image: IMAGES.bmi,
    text: "Check your body mass index and see which category it falls into." },
  { to: "#/foods", title: "Food Explorer", icon: FoodSearchIcon, live: false, image: IMAGES.foods,
    text: "Look up calories, protein, carbs and fats for Indian and global foods." },
];

const habits = [
  { title: "Eat well", image: IMAGES.bowl,
    text: "Fill half your plate with vegetables and fruit, then split the rest between protein and whole grains." },
  { title: "Build strength", image: IMAGES.plank,
    text: "Strength training on two or more days a week helps keep your muscles and bones strong as you age." },
  { title: "Keep moving", image: IMAGES.cycling,
    text: "Aim for about 20 minutes of moderate activity a day. Small movement adds up." },
];

const statusText = {
  ok: ["Backend connected", "FastAPI service running on port 8000"],
  checking: ["Checking backend", "Looking for the API on port 8000"],
  down: ["Backend not reachable", "Start it inside /backend with: uvicorn app.main:app --reload"],
};

export default function Dashboard({ apiStatus }) {
  const [title, sub] = statusText[apiStatus];
  return (
    <section className="page" aria-labelledby="page-title">
      <Hero
        eyebrow="NutriTrack"
        title={<>Know what your <span className="accent">body needs.</span></>}
        lede="Plain formulas and a curated food database. Nothing is guessed and nothing is AI generated."
        image={IMAGES.hero}
        accents={[
          { at: "bl", image: IMAGES.running, label: "Move" },
          { at: "tr", image: IMAGES.water, label: "Hydrate" },
        ]}
      />

      <div className="tool-grid">
        {tools.map(({ to, title: t, icon: Icon, text, live, image }) => (
          <a key={to} href={to} className="glass tool-card">
            <div className="tool-media">
              <Photo image={image} className="tool-photo" sizes="(max-width: 880px) 92vw, 340px" />
              <span className={`pill ${live ? "pill-live" : "pill-soon"}`}>{live ? "Available" : "In development"}</span>
            </div>
            <div className="tool-body">
              <div className="tool-title">
                <span className="icon-bubble"><Icon size={22} /></span>
                <h2>{t}</h2>
              </div>
              <p>{text}</p>
              <span className="tool-link">{live ? "Open" : "Preview"} <ArrowIcon size={16} /></span>
            </div>
          </a>
        ))}
      </div>

      <section aria-labelledby="habits-title" className="habits">
        <div className="section-head">
          <p className="eyebrow">Live well</p>
          <h2 id="habits-title" className="section-title">Small habits, repeated daily</h2>
        </div>
        <div className="habit-grid">
          {habits.map((h) => (
            <article key={h.title} className="habit">
              <Photo image={h.image} sizes="(max-width: 720px) 92vw, 340px" />
              <div className="habit-body">
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </div>
            </article>
          ))}
          <article className="habit habit-wide">
            <Photo image={IMAGES.together} sizes="(max-width: 1080px) 92vw, 1032px" />
            <div className="habit-body">
              <h3>Healthier together</h3>
              <p>Time with friends and family is part of good health, not a break from it.</p>
            </div>
          </article>
        </div>
      </section>

      <div className="glass status-card" role="status">
        <span className={`dot dot-${apiStatus}`} aria-hidden="true" />
        <div>
          <strong>{title}</strong>
          <p>{sub}</p>
        </div>
      </div>
    </section>
  );
}
