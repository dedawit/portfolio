import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Sun, Moon, Code2 } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const navLinks = [
  { to: "/", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/articles", label: "Articles" },
  { to: "/resume", label: "Resume" },
  { to: "/contact", label: "Contact" },
];

const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    const onResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `transition-colors duration-200 font-medium text-sm ${
      isActive
        ? "text-accent-500"
        : "text-gray-600 dark:text-gray-300 hover:text-accent-500 dark:hover:text-accent-400"
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block py-2 px-3 rounded transition-colors duration-200 font-medium ${
      isActive
        ? "text-accent-500 bg-amber-50 dark:bg-charcoal-800"
        : "text-gray-600 dark:text-gray-300 hover:text-accent-500 hover:bg-amber-50 dark:hover:bg-charcoal-800"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-charcoal-900/90 backdrop-blur-md shadow-md"
          : "bg-white dark:bg-charcoal-900"
      } border-b border-gray-200 dark:border-charcoal-700`}
    >
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <NavLink
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-gray-900 dark:text-white"
        >
          <Code2 className="w-6 h-6 text-accent-500" />
          <span>
            Dawit<span className="text-accent-500">.</span>dev
          </span>
        </NavLink>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={linkClass}
            >
              {link.label}
            </NavLink>
          ))}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="ml-2 p-2 rounded-full text-gray-600 dark:text-gray-300 hover:text-accent-500 dark:hover:text-accent-400 hover:bg-gray-100 dark:hover:bg-charcoal-800 transition-colors"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>

        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:text-accent-500 transition-colors"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setIsMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            className="p-2 text-gray-600 dark:text-gray-300 hover:text-accent-500 transition-colors"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="md:hidden border-t border-gray-200 dark:border-charcoal-700 bg-white dark:bg-charcoal-900">
          <ul className="container mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={mobileLinkClass}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
