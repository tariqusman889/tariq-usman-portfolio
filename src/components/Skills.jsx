import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import Chip from "./ui/Chip";
import { skills } from "../data/portfolio";
import {
  ClipboardCheck,
  Bot,
  Globe2,
  Database,
  Workflow,
  Wrench,
} from "lucide-react";

const iconMap = {
  ClipboardCheck,
  Bot,
  Globe2,
  Database,
  Workflow,
  Wrench,
};

const tabs = ["All", ...skills.categories.map((c) => c.tab)];

export default function Skills() {
  const [active, setActive] = useState("All");
  const [expanded, setExpanded] = useState(new Set());

  const toggleExpand = (id) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const activeCategory = skills.categories.find((c) => c.tab === active);

  return (
    <section id="skills" className="py-12 sm:py-16 bg-bg">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title={<>What I <span className="gradient-text">Work With</span></>}
          description="A complete overview of my QA skill set across testing types, automation, APIs, databases and tooling."
        />

        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                active === t
                  ? "bg-primary text-white border-primary"
                  : "bg-card text-body border-border hover:border-primary/50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {active === "All" ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.categories.map((c, i) => {
              const Icon = iconMap[c.icon];
              const isExpanded = expanded.has(c.id);
              const visible = isExpanded ? c.items : c.items.slice(0, 6);
              const remaining = c.items.length - 6;
              return (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <Card>
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-white`}
                      >
                        <Icon size={18} />
                      </div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-heading">{c.label}</h3>
                        {c.basic && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase bg-amber-500/15 text-amber-500">
                            Basic
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-muted mb-3">{c.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {visible.map((item) => (
                        <Chip key={item}>{item}</Chip>
                      ))}
                      {remaining > 0 && !isExpanded && (
                        <button
                          onClick={() => toggleExpand(c.id)}
                          className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20"
                        >
                          +{remaining} more
                        </button>
                      )}
                      {isExpanded && remaining > 0 && (
                        <button
                          onClick={() => toggleExpand(c.id)}
                          className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium text-muted hover:text-body"
                        >
                          Show less
                        </button>
                      )}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        ) : (
          activeCategory && (
            <Card>
              <div className="flex items-center gap-3 mb-2">
                {(() => {
                  const Icon = iconMap[activeCategory.icon];
                  return (
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activeCategory.color} flex items-center justify-center text-white`}
                    >
                      <Icon size={18} />
                    </div>
                  );
                })()}
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-heading">{activeCategory.label}</h3>
                  {activeCategory.basic && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase bg-amber-500/15 text-amber-500">
                      Basic
                    </span>
                  )}
                </div>
              </div>
              <p className="text-sm text-muted mb-4">{activeCategory.description}</p>
              <div className="flex flex-wrap gap-2">
                {activeCategory.items.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </div>
            </Card>
          )
        )}
      </div>
    </section>
  );
}
