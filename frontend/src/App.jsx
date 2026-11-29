import { useEffect, useState } from "react";
import { getHealth } from "./api.js";
import { FlameIcon, FoodSearchIcon, GaugeIcon, HomeIcon, LeafIcon } from "./components/Icons.jsx";
import ComingSoon from "./components/ComingSoon.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import { IMAGES } from "./images.js";
import CalorieCalculator from "./pages/CalorieCalculator.jsx";
import BmiCalculator from "./pages/BmiCalculator.jsx";

const NAV = [
  { path: "/", label: "Home", icon: HomeIcon },
  { path: "/calories", label: "Calories", icon: FlameIcon },
  { path: "/bmi", label: "BMI", icon: GaugeIcon },
  { path: "/foods", label: "Foods", icon: FoodSearchIcon },
];

const currentPath = () => window.location.hash.replace(/^#/, "") || "/";

export default function App() {
  const [path, setPath] = useState(currentPath());
  const [apiStatus, setApiStatus] = useState("checking");

  useEffect(() => {
    const onHash = () => { setPath(currentPath()); window.scrollTo({ top: 0 }); };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    getHealth().then(() => setApiStatus("ok")).catch(() => setApiStatus("down"));
  }, []);

  let page;
  if (path === "/calories") page = <CalorieCalculator />;
  else if (path === "/bmi") page = <BmiCalculator />;
  else if (path === "/foods")
    page = <ComingSoon title="Food Explorer" icon={FoodSearchIcon} image={IMAGES.foods} accent={{ image: IMAGES.bowl, label: "Eat the rainbow" }}
      summary="Search Indian and popular international foods in a curated, verified dataset."
      features={["Calories, protein, carbs, fats", "Indian and global foods", "Unknown foods return no result"]} />;
  else page = <Dashboard apiStatus={apiStatus} />;

  return (
    <>
      <div className="bg" aria-hidden="true">
        <span className="shape s1" /><span className="shape s2" /><span className="shape s3" />
        <span className="shape s4" /><span className="shape s5" />
      </div>
      <a className="skip" href="#main">Skip to content</a>

      <header className="topbar">
        <a href="#/" className="brand"><span className="brand-mark"><LeafIcon size={18} /></span>NutriTrack</a>
        <nav className="nav glass" aria-label="Primary">
          {NAV.map(({ path: p, label, icon: Icon }) => (
            <a key={p} href={`#${p}`} className={path === p ? "active" : ""} aria-current={path === p ? "page" : undefined}>
              <Icon size={18} /><span>{label}</span>
            </a>
          ))}
        </nav>
      </header>

      <main id="main" key={path}>{page}</main>
      <footer className="footer">All nutrition values are calculated or curated, never AI generated.</footer>
    </>
  );
}
