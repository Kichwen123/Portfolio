import { ThemeProvider } from "./ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { About, Education, Skills, Experience } from "./components/Sections";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-100">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Education />
          <Skills />
          <Experience />
          <Projects />
        </main>
        <Contact />
      </div>
    </ThemeProvider>
  );
}
