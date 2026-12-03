// client/src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Github, BookOpen, ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-paper-footer border-t border-ink-12">
      <div className="shell py-12 md:py-14">
        <div className="grid md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-baseline gap-2">
              <span className="font-display text-2xl font-extrabold tracking-[-0.05em] text-ink">
                ImageLore
              </span>
            </Link>
            <p className="mt-4 text-ink-70 max-w-sm leading-relaxed">
              Describe a picture and get one back. Or hand us a picture and get
              words, narration, and a study session out of it.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://github.com/harysri/Imagelore"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-ink-12 flex items-center justify-center text-ink-60 hover:text-ink hover:border-ink-50 transition-colors duration-200"
                aria-label="ImageLore on GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/harysri/Imagelore/blob/main/README.md"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-ink-12 flex items-center justify-center text-ink-60 hover:text-ink hover:border-ink-50 transition-colors duration-200"
                aria-label="Read the documentation"
              >
                <BookOpen className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shortcuts */}
          <div className="md:col-span-3 md:col-start-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-50 mb-4">
              Shortcuts
            </p>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-ink-70 hover:text-ink text-sm transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="text-ink-70 hover:text-ink text-sm transition-colors"
                >
                  Studio
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="text-ink-70 hover:text-ink text-sm transition-colors"
                >
                  Askademia
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-50 mb-4">
              Account
            </p>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/login"
                  className="text-ink-70 hover:text-ink text-sm transition-colors"
                >
                  Log in
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="text-ink-70 hover:text-ink text-sm transition-colors"
                >
                  Create an account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-10 pt-6 border-t border-ink-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-50">
            © {new Date().getFullYear()} ImageLore
          </p>
          <a
            href="https://github.com/harysri"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-50 hover:text-ink transition-colors"
          >
            Built by Harysri
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
