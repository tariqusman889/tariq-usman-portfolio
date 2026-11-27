import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import { experience } from "../data/portfolio";
import { Calendar, CheckCircle2 } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-12 sm:py-16 bg-bg-alt">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Work Experience"
          title={<>Professional <span className="gradient-text">Journey</span></>}
        />

        <div className="relative">
          <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary to-accent" />
          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <motion.div
                key={exp.role + exp.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative pl-12"
              >
                <span className="absolute left-2.5 top-6 w-3 h-3 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-bg" />
                <Card>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-heading">{exp.role}</h3>
                      <p className="text-sm font-medium text-primary">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {exp.current && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-success/15 text-success border border-success/30">
                          Current
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-bg-alt border border-border text-body">
                        <Calendar size={12} /> {exp.duration}
                      </span>
                    </div>
                  </div>
                  <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2">
                    {exp.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-body">
                        <CheckCircle2 size={14} className="mt-0.5 text-success shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
