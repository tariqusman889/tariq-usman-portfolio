import { motion } from "framer-motion";
import { Download, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import Button from "./ui/Button";
import { site } from "../data/portfolio";

const techIcons = {
  Playwright: "PW",
  JavaScript: "JS",
  Postman: "PM",
  SQL: "SQL",
  JIRA: "JR",
  Git: "GT",
};

const testRows = [
  { file: "login.spec.js", test: "user can log in", tag: "chromium" },
  { file: "dashboard.spec.js", test: "loads widgets", tag: "firefox" },
  { file: "users.spec.js", test: "create user", tag: "webkit" },
  { file: "api.spec.js", test: "GET /api/users", tag: "chromium" },
  { file: "billing.spec.js", test: "update plan", tag: "firefox" },
];

export default function Hero() {
  return (
    <section id="home" className="relative pt-24 pb-12 lg:pt-28 lg:pb-16 overflow-hidden bg-bg">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 border border-success/30 mb-5">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-sm font-semibold text-success">Available for SQA opportunities</span>
          </div>

          <p className="text-sm font-semibold text-primary tracking-wide uppercase mb-2">Hi, I'm</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-heading leading-tight">
            Tariq <span className="gradient-text">Usman</span>
          </h1>
          <h2 className="mt-3 text-xl sm:text-2xl font-semibold text-body">
            <span className="text-primary">SQA Engineer</span> | Manual &amp;{" "}
            <span className="text-accent">Automation Testing</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-body max-w-xl">{site.tagline}</p>
          <p className="mt-3 text-sm sm:text-base text-muted max-w-xl">{site.intro}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button as="a" href={site.links.cv} download icon={Download}>
              Download CV
            </Button>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white bg-[#0A66C2] hover:bg-[#004182] shadow-lg shadow-[#0A66C2]/25 hover:-translate-y-0.5 transition-all"
            >
              <LinkedinIcon size={18} /> LinkedIn
            </a>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-heading bg-card border border-border hover:border-primary hover:text-primary hover:-translate-y-0.5 transition-all"
            >
              <GithubIcon size={18} /> GitHub
            </a>
            <Button
              variant="outlined"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              icon={Mail}
            >
              Contact Me
            </Button>
          </div>
          <button
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
            className="mt-4 inline-flex items-center gap-1 text-sm text-primary hover:underline"
          >
            View my projects <ArrowRight size={14} />
          </button>

          <div className="mt-8 flex flex-wrap gap-2">
            {site.techBadges.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-card border border-border text-body"
              >
                <span className="w-4 h-4 rounded-md bg-primary/15 text-primary text-[10px] font-bold flex items-center justify-center">
                  {techIcons[b]}
                </span>
                {b}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative hidden lg:block"
        >
          <div className="relative mx-auto w-full max-w-md [perspective:1000px]">
            <div className="relative rounded-2xl bg-card border border-border shadow-2xl shadow-primary/10 overflow-hidden [transform:rotateY(-6deg)_rotateX(4deg)] hover:[transform:rotateY(-2deg)_rotateX(2deg)] transition-transform duration-500">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-bg-alt">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-3 text-xs text-muted font-mono">Playwright Test Report</span>
              </div>
              <div className="p-4 space-y-2">
                {testRows.map((r) => (
                  <div
                    key={r.test}
                    className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-bg-alt border border-border"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <CheckCircle2 size={16} className="text-success shrink-0" />
                      <span className="text-xs font-mono text-body truncate">
                        {r.file} <span className="text-muted">›</span> {r.test}
                      </span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary font-medium shrink-0">
                      {r.tag}
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-2 text-xs">
                  <span className="text-muted">5 passed</span>
                  <span className="text-success font-semibold">100%</span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 w-64 rounded-xl bg-card border border-border shadow-xl p-3 [transform:rotate(-2deg)]">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">GET</span>
                <span className="text-xs font-mono text-body">/api/users/42</span>
                <span className="ml-auto text-[10px] font-semibold text-success">200 OK</span>
              </div>
              <pre className="text-[10px] font-mono text-muted leading-relaxed overflow-hidden">
{`{
  "id": 42,
  "name": "Tariq Usman",
  "role": "SQA Engineer"
}`}
              </pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function LinkedinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}
