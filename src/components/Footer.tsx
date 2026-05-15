import React from "react";
import { NavLink } from "react-router-dom";
import { Github, Linkedin, FileText, Code2 } from "lucide-react";

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-charcoal-900 border-t border-gray-200 dark:border-charcoal-700">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Code2 className="w-5 h-5 text-accent-500" />
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                Dawit<span className="text-accent-500">.</span>dev
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
              Backend-focused software engineer building scalable systems and
              APIs. Open to interesting projects and collaborations.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              {[
                { to: "/", label: "About" },
                { to: "/skills", label: "Skills" },
                { to: "/projects", label: "Projects" },
                { to: "/articles", label: "Articles" },
                { to: "/resume", label: "Resume" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className="hover:text-accent-500 transition-colors"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
              Connect
            </h3>
            <div className="flex gap-4">
              <a
                href="https://github.com/dedawit"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-gray-500 dark:text-gray-400 hover:text-accent-500 transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com/in/dawit-girma-7b8867228/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-500 dark:text-gray-400 hover:text-accent-500 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://dev.to/dedawit"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dev.to"
                className="text-gray-500 dark:text-gray-400 hover:text-accent-500 transition-colors"
              >
                <FileText size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-charcoal-700 text-center text-sm text-gray-500 dark:text-gray-500">
          © {year} Dawit Girma. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
