import { useEffect, useState } from "react";
import { profile } from "../data";

function useTypewriter(words) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    let delay = deleting ? 50 : 100;
    if (!deleting && text === word) delay = 1500; // pause on full word

    const timer = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return text;
}

export default function Hero() {
  const role = useTypewriter(profile.roles);
  const [noPhoto, setNoPhoto] = useState(false);

  return (
    <section id="home" className="bg-green-50 dark:bg-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        <div>
          <p className="font-bold text-green-600">Hello, I'm</p>
          <h1 className="text-4xl md:text-5xl font-extrabold">{profile.name}</h1>
          <h2 className="mt-3 h-8 text-2xl font-bold text-green-600">{role}<span className="animate-pulse">|</span></h2>
          <p className="mt-4 max-w-lg">I build modern, responsive and user-friendly web applications using React, Tailwind CSS, Node.js and MongoDB.</p>
          <div className="mt-6 flex gap-4">
            <a href="/cv.pdf" download className="rounded-md bg-green-600 px-5 py-2.5 font-semibold text-white hover:bg-green-700">Download CV</a>
            <a href="#contact" className="rounded-md border border-green-600 px-5 py-2.5 font-semibold hover:bg-green-600 hover:text-white">Contact Me</a>
          </div>
          <div className="mt-5 flex gap-4 text-sm font-semibold">
            {profile.socials.map(([label, url]) => (
              <a key={label} href={url} target="_blank" rel="noreferrer" className="hover:text-green-600">{label}</a>
            ))}
          </div>
        </div>
        {/* Your photo: save it as public/profile.jpg */}
        <div className="size-64 md:size-72 shrink-0 overflow-hidden rounded-full border-4 border-green-600 flex items-center justify-center text-center">
          {noPhoto ? <span className="px-6 text-sm">Add your photo as public/profile.jpg</span>
            : <img src="/victor.jpeg" alt={profile.name} onError={() => setNoPhoto(true)} className="size-full object-cover" />}
        </div>
      </div>
    </section>
  );
}
