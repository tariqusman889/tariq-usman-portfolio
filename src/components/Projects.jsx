import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import Chip from "./ui/Chip";
import { projects } from "../data/portfolio";
import { FolderKanban, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";

export default function Projects() {
  const [expanded, setExpanded] = useState({});

  return (
    <section id="projects" className="py-12 sm:py-16 bg-bg">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Professional Projects"
          title={<>Featured <span className="gradient-text">Work</span></>}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p, i) => {
            const isOpen = expanded[i];
            const visible = isOpen ? p.activities : p.activities.slice(0, 4);
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="h-full"
              >
                <Card className="h-full flex flex-col">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${p.accent} flex items-center justify-center text-white mb-4`}
                  >
                    <FolderKanban size={20} />
                  </div>
                  <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                    {p.category}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-heading">{p.title}</h3>
                  <p className="mt-2 text-sm text-body leading-relaxed">{p.description}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>

                  <ul className="mt-4 space-y-1.5 flex-1">
                    {visible.map((a) => (
                      <li key={a} className="flex items-start gap-2 text-xs text-body">
                        <CheckCircle2 size={13} className="mt-0.5 text-success shrink-0" />
                        {a}
                      </li>
                    ))}
                  </ul>

                  {p.activities.length > 4 && (
                    <button
                      onClick={() => setExpanded((prev) => ({ ...prev, [i]: !prev[i] }))}
                      className="mt-3 inline-flex items-center gap-1 text-xs text-primary hover:underline"
                    >
                      {isOpen ? (
                        <>
                          Show less <ChevronUp size={12} />
                        </>
                      ) : (
                        <>
                          Show more <ChevronDown size={12} />
                        </>
                      )}
                    </button>
                  )}

                  {/* Future GitHub link placeholder:
                  <a href="#" className="mt-3 text-xs text-primary hover:underline">View on GitHub →</a>
                  */}
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
