import { useEffect, useState } from "react";
import { useTheme } from "../ThemeContext";

const links = ["Home", "About", "Education", "Skills", "Experience", "Projects", "Contact"];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-10 bg-white/95 dark:bg-slate-900/95 shadow-sm">
      <nav className="max-w-6xl mx-auto flex flex-wrap items-center justify-between px-6 py-4">
        <a href="#home" className="text-xl font-bold">Victor <span className="text-green-600">K.</span></a>
        <div className="flex gap-4 md:order-last">
          <button onClick={toggle} aria-label="Switch between dark and light mode">{theme === "dark" ? "☀️" : "🌙"}</button>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>☰</button>
        </div>
        <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 pt-4 md:flex md:w-auto md:flex-row md:gap-6 md:pt-0`}>
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
                className={`text-sm font-semibold pb-1 border-b-2 ${active === l.toLowerCase() ? "text-green-600 border-green-600" : "border-transparent hover:text-green-600"}`}>
                {l}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
