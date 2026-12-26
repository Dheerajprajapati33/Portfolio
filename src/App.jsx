import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Achievements from './pages/Achievements';
import { GitHubIcon, LinkedInIcon } from './components/BrandIcons';
import { profile } from './data/portfolioData';

function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen overflow-x-hidden bg-[#FAF3EB] text-[#1F2E5C] transition-colors duration-300 dark:bg-[#141622] dark:text-[#F6EDE1]">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/achievements" element={<Achievements />} />
          </Routes>

          <footer className="border-t border-[#E8D5C4] bg-[#FFFBF6] py-10 px-4 transition-colors duration-300 dark:border-slate-800 dark:bg-[#1A1D2B] sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
              <div className="text-center sm:text-left">
                <Link to="/" className="font-display text-lg font-bold tracking-wider text-[#1F2E5C] dark:text-[#F6EDE1]">
                  DHEERAJ
                </Link>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {profile.role} • {profile.location}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-xs font-medium text-slate-600 dark:text-slate-400 sm:gap-6">
                <a href="/#home" className="transition hover:text-[#E27657]">Home</a>
                <a href="/#about" className="transition hover:text-[#E27657]">About</a>
                <a href="/#experience" className="transition hover:text-[#E27657]">Experience</a>
                <a href="/#skills" className="transition hover:text-[#E27657]">Skills</a>
                <a href="/#projects" className="transition hover:text-[#E27657]">Projects</a>
                <a href="/#contact" className="transition hover:text-[#E27657]">Contact</a>
                <Link to="/achievements" className="transition hover:text-[#E27657]">
                  Achievements
                </Link>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-lg border border-[#E8D5C4] bg-[#FAF3EB] p-2 text-[#1F2E5C] transition hover:border-[#E27657] hover:bg-[#E27657] hover:text-white dark:border-slate-700 dark:bg-[#141622] dark:text-[#F6EDE1] dark:hover:border-[#E27657] dark:hover:bg-[#E27657]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-lg border border-[#E8D5C4] bg-[#FAF3EB] p-2 text-[#1F2E5C] transition hover:border-[#E27657] hover:bg-[#E27657] hover:text-white dark:border-slate-700 dark:bg-[#141622] dark:text-[#F6EDE1] dark:hover:border-[#E27657] dark:hover:bg-[#E27657]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="rounded-lg border border-[#E8D5C4] bg-[#FAF3EB] p-2 text-[#1F2E5C] transition hover:border-[#E27657] hover:bg-[#E27657] hover:text-white dark:border-slate-700 dark:bg-[#141622] dark:text-[#F6EDE1] dark:hover:border-[#E27657] dark:hover:bg-[#E27657]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="mx-auto mt-8 max-w-7xl border-t border-[#E8D5C4]/70 pt-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              © {new Date().getFullYear()} {profile.name}. All rights reserved.
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
