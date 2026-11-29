import { ArrowIcon } from "./Icons.jsx";
import Hero from "./Hero.jsx";

export default function ComingSoon({ title, icon: Icon, summary, features = [], image, accent }) {
  return (
    <section className="page" aria-labelledby="page-title">
      <Hero eyebrow="In development" title={title} lede={summary} image={image}
        accents={accent ? [{ at: "bl", ...accent }] : []} />

      <div className="glass soon-card">
        <span className="icon-bubble xl"><Icon size={34} /></span>
        <div className="soon-body">
          <h2>What to expect</h2>
          <ul className="chips">
            {features.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <a href="#/calories" className="btn-ghost">
            Try the calorie calculator <ArrowIcon size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
