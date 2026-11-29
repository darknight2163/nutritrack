import Photo from "./Photo.jsx";
import TipsTicker from "./TipsTicker.jsx";

/**
 * Shared page hero: heading + the typing tips area on the left, a lively photo composition on the right.
 * `accents` are small photos that float over the corners of the main photo.
 * accent.at: "bl" (bottom left) or "tr" (top right).
 */
export default function Hero({ eyebrow, title, lede, image, accents = [] }) {
  return (
    <div className="hero">
      <div className="hero-copy">
        <header className="page-head">
          <p className="eyebrow">{eyebrow}</p>
          <h1 id="page-title">{title}</h1>
          <p className="lede">{lede}</p>
        </header>
        <TipsTicker />
      </div>

      <div className="hero-media">
        <Photo image={image} eager live sizes="(max-width: 880px) 92vw, 520px" />
        {accents.map((a) => (
          <Photo key={a.at} image={a.image} eager className={`hero-accent at-${a.at}`} sizes="200px">
            {a.label && <span className="accent-chip">{a.label}</span>}
          </Photo>
        ))}
      </div>
    </div>
  );
}
