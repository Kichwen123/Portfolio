import { skills, education, experience } from "../data";

export function Section({ id, title, children }) {
  return (
    <section id={id} className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="mb-6 text-2xl font-bold after:mt-2 after:block after:h-1 after:w-10 after:bg-green-600">{title}</h2>
      {children}
    </section>
  );
}

const card = "rounded-lg bg-white dark:bg-slate-800 p-5 shadow";

export function About() {
  return (
    <Section id="about" title="About Me">
      <p className="max-w-2xl">I am a passionate software developer with a strong foundation in web development. I enjoy building user-friendly applications that solve real problems. I am also interested in data science, new technologies and continuous self-improvement.</p>
      <div className="mt-6 flex gap-10">
        {[["10+", "Projects"], ["2+", "Years learning"], ["5+", "Technologies"]].map(([n, label]) => (
          <div key={label}><p className="text-2xl font-bold text-green-600">{n}</p><p className="text-sm">{label}</p></div>
        ))}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="space-y-4">
        {education.map((e) => (
          <div key={e.title} className={`${card} flex flex-wrap justify-between gap-2`}>
            <div><h3 className="font-bold">{e.title}</h3><p className="text-sm">{e.school}</p></div>
            <span className="text-sm font-semibold text-green-600">{e.date}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

const ICONS = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";

// [icon name, your level in %]. Change the numbers to match your own ability.
const details = {
  React: ["react", 70], "Tailwind CSS": ["tailwindcss", 70], JavaScript: ["javascript", 70],
  "Node.js": ["nodejs", 50], MongoDB: ["mongodb", 50], HTML: ["html5", 80],
  CSS: ["css3", 75], Git: ["git", 65], GitHub: ["github", 65], Docker: ["docker", 30],
};

// small glowing dots on the background
const dots = {
  backgroundImage: "radial-gradient(#60a5fa 1.5px, transparent 2px), radial-gradient(#93c5fd 1px, transparent 1.5px)",
  backgroundSize: "130px 110px, 70px 90px",
  backgroundPosition: "0 0, 35px 45px",
};

export function Skills() {
  return (
    <section id="skills" className="relative bg-gradient-to-b from-slate-950 to-blue-950 py-16 font-mono text-white">
      <div className="absolute inset-0 opacity-40" style={dots} aria-hidden="true" />
      <div className="relative max-w-6xl mx-auto px-6">
        <h2 className="mb-8 text-2xl font-bold">Skills</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s) => {
            const [icon, level] = details[s] || [];
            return (
              <li key={s} className="rounded-xl border border-blue-300/30 bg-white/5 p-5 backdrop-blur-sm transition hover:border-sky-400 hover:bg-blue-500/20">
                <div className="flex items-center gap-3">
                  {icon && (
                    <img src={`${ICONS}/${icon}/${icon}-original.svg`} alt=""
                      className={`size-9 ${icon === "github" ? "invert" : ""}`} />
                  )}
                  <span className="font-bold">{s}</span>
                  {level && <span className="ml-auto text-sm text-emerald-400">{level}%</span>}
                </div>
                {level && (
                  <div className="mt-4 h-1.5 rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-300" style={{ width: `${level}%` }} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.map((job) => (
        <div key={job.title} className={card}>
          <div className="flex flex-wrap justify-between gap-2">
            <h3 className="font-bold">{job.title}, {job.company}</h3>
            <span className="text-sm font-semibold text-green-600">{job.date}</span>
          </div>
          <ul className="mt-3 list-disc pl-5 text-sm">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      ))}
    </Section>
  );
}