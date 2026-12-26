import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Award, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { label: 'Home', hash: '#home' },
  { label: 'About', hash: '#about' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Contact', hash: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (hash) => {
    setOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.querySelector(hash);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#E8D5C4]/80 bg-[#FAF3EB]/90 backdrop-blur-xl transition-colors duration-300 dark:border-slate-800/80 dark:bg-[#141622]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="font-display text-xl font-bold tracking-wider text-[#1F2E5C] transition hover:opacity-90 dark:text-[#F6EDE1]"
        >
          DHEERAJ
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.hash)}
              className="cursor-pointer text-sm font-medium tracking-wide text-[#1F2E5C]/80 transition hover:text-[#E27657] dark:text-[#F6EDE1]/80 dark:hover:text-[#E27657]"
            >
              {item.label}
            </button>
          ))}
          <Link
            to="/achievements"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E27657]/35 bg-[#E27657]/10 px-4 py-1.5 text-sm font-semibold text-[#C95232] transition hover:bg-[#E27657] hover:text-white dark:border-[#E27657]/40 dark:bg-[#E27657]/15 dark:text-[#F6EDE1] dark:hover:bg-[#E27657]"
          >
            <Award className="h-4 w-4" />
            Achievements
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E8D5C4] bg-[#FFFBF6] text-[#1F2E5C] transition hover:border-[#E27657] hover:text-[#E27657] dark:border-slate-700 dark:bg-[#1A1D2B] dark:text-[#E0A93B] dark:hover:border-[#E27657] dark:hover:bg-[#23273A]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E8D5C4] bg-[#FFFBF6] text-[#1F2E5C] transition hover:bg-[#F6EDE1] dark:border-slate-700 dark:bg-[#1A1D2B] dark:text-[#E0A93B] dark:hover:bg-[#23273A]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setOpen((prev) => !prev)}
            className="rounded-lg p-2 text-[#1F2E5C] transition hover:bg-[#F6EDE1] dark:text-[#F6EDE1] dark:hover:bg-[#1A1D2B]"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-[#E8D5C4] bg-[#FAF3EB]/95 px-6 py-4 backdrop-blur-xl dark:border-slate-800 dark:bg-[#141622]/95 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.hash)}
                className="py-2 text-left text-base font-medium text-[#1F2E5C] transition hover:text-[#E27657] dark:text-[#F6EDE1] dark:hover:text-[#E27657]"
              >
                {item.label}
              </button>
            ))}
            <Link
              to="/achievements"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#E27657] px-4 py-2 text-sm font-semibold text-white"
            >
              <Award className="h-4 w-4" />
              Achievements
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
