import { profile } from "../data";

const field = "w-full rounded-md border border-slate-600 bg-slate-800 p-3 text-white";

export default function Contact() {
  // No backend: opens the visitor's email app with the message filled in
  function handleSubmit(e) {
    e.preventDefault();
    const { name, email, message } = Object.fromEntries(new FormData(e.target));
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=Portfolio message&body=${body}`;
  }

  return (
    <footer id="contact" className="bg-slate-900 dark:bg-black text-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-10">
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-white">Contact Me</h2>
          <p>I'm open to job opportunities, internships and freelance projects.</p>
          <p>✉️ {profile.email}</p>
          <p>📞 {profile.phone}</p>
          <p>📍 {profile.location}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input name="name" placeholder="Your name" aria-label="Your name" required className={field} />
          <input name="email" type="email" placeholder="Your email" aria-label="Your email" required className={field} />
          <textarea name="message" rows="4" placeholder="Your message" aria-label="Your message" required className={field} />
          <button className="rounded-md bg-green-600 px-5 py-2.5 font-semibold text-white hover:bg-green-700">Send message</button>
        </form>
      </div>
    </footer>
  );
}
