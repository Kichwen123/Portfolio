import { projects, profile } from "../data";
import { Section } from "./Sections";

// Pictures in the public folder (capital letters must match)
const images = {
  "Coffee Management System": "/Coffee.jpg",
  "Student Management System": "/Students.jpg",
  SkillBridge: "/Skills.jpg",
};

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <article key={p.name} className="relative flex flex-col rounded-lg bg-white dark:bg-slate-800 p-5 shadow hover:ring-2 hover:ring-green-600">
            {images[p.name] && (
              <img src={images[p.name]} alt={`${p.name} preview`} className="mb-4 aspect-video w-full rounded-md object-cover" />
            )}
            <h3 className="font-bold">
              {/* after:inset-0 makes the whole card clickable */}
              <a href={p.repo} target="_blank" rel="noreferrer" className="after:absolute after:inset-0">{p.name}</a>
            </h3>
            <p className="mt-2 grow text-sm">{p.text}</p>
            <p className="mt-3 flex gap-2 text-xs font-semibold text-green-600">{p.tags.map((t) => <span key={t}>{t}</span>)}</p>
            <div className="mt-4 flex justify-between text-sm font-semibold">
              <span>View code on GitHub</span>
              {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="relative z-1 text-green-600">Live demo</a>}
            </div>
          </article>
        ))}
      </div>
      <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer" className="mt-8 mx-auto block w-fit rounded-md border border-green-600 px-5 py-2.5 font-semibold">View more projects on GitHub</a>
    </Section>
  );
}
