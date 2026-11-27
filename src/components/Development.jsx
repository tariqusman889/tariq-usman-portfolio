import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import Chip from "./ui/Chip";
import { development } from "../data/portfolio";
import { Code2, Server, Database, Braces, ArrowRight } from "lucide-react";

export default function Development() {
  return (
    <section id="development" className="py-12 sm:py-16 bg-bg-alt">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Development Knowledge"
          title={
            <>
              Development <span className="gradient-text">Knowledge</span>{" "}
              <span className="ml-2 align-middle px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-500 border border-amber-500/30">
                Basic Knowledge
              </span>
            </>
          }
        />

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-body leading-relaxed">{development.description}</p>
            <p className="mt-4 text-sm text-muted italic">{development.note}</p>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Code2, label: "Frontend" },
                { icon: Server, label: "Backend" },
                { icon: Database, label: "Database" },
                { icon: Braces, label: "APIs" },
              ].map((c) => (
                <div
                  key={c.label}
                  className="p-3 rounded-xl bg-card border border-border text-center"
                >
                  <c.icon size={20} className="mx-auto text-primary mb-1" />
                  <p className="text-xs font-medium text-body">{c.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card>
              <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-4">Request Flow</p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {development.flow.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <div className="px-3 py-2 rounded-lg bg-bg-alt border border-border text-sm font-medium text-heading group-hover:border-primary transition-colors">
                      {step}
                    </div>
                    {i < development.flow.length - 1 && (
                      <ArrowRight size={16} className="text-primary" />
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {development.items.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
