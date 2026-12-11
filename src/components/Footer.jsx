import { useEffect, useState } from "react";
import { Mail, Download, ArrowUp, GitBranch } from "lucide-react";
import { site } from "../data/portfolio";

const navLinks = ["Home", "About", "Skills", "Experience", "Projects", "Education", "Contact"];

const FOOTER_YEAR = new Date().getFullYear();

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const year = FOOTER_YEAR;

  return (
    <footer className="py-12 bg-bg-alt border-t border-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <p className="font-bold text-heading">Tariq Usman | SQA Engineer</p>
            <p className="text-sm text-muted mt-1">Building Quality Software Through Effective Testing.</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-3">Quick Links</p>
            <ul className="grid grid-cols-2 gap-1.5">
              {navLinks.map((l) => (
                <li key={l}>
                  <button
                    onClick={() => document.querySelector(`#${l.toLowerCase()}`)?.scrollIntoView({ behavior: "smooth" })}
                    className="text-sm text-body hover:text-primary transition-colors"
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-3">Connect</p>
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${site.links.email}`}
                aria-label="Email"
                className="p-2 rounded-lg border border-border text-body hover:text-primary hover:border-primary transition-colors"
              >
                <Mail size={18} />
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg border border-border text-body hover:text-primary hover:border-primary transition-colors"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg border border-border text-body hover:text-primary hover:border-primary transition-colors"
              >
                <GitBranch size={18} />
              </a>
              <a
                href={site.links.cv}
                download
                aria-label="Download CV"
                className="p-2 rounded-lg border border-border text-body hover:text-primary hover:border-primary transition-colors"
              >
                <Download size={18} />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <p>© {year} Tariq Usman. All rights reserved.</p>
          <p>Built with React + Vite</p>
        </div>
      </div>

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-lg hover:-translate-y-1 transition-transform"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </footer>
  );
}

function LinkedinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
