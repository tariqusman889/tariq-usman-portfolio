import { motion } from "framer-motion";
import Card from "./ui/Card";
import SectionHeading from "./ui/SectionHeading";
import { site } from "../data/portfolio";
import { Clock, TestTube2, Database, Globe, CheckCircle2 } from "lucide-react";

const iconMap = { Clock, TestTube2, Database, Globe };

export default function About() {
  return (
    <section id="about" className="py-12 sm:py-16 bg-bg-alt">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="About Me" title="Who I Am" />
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {site.about.map((p, i) => (
              <p key={i} className="text-body leading-relaxed">{p}</p>
            ))}
            <ul className="mt-4 space-y-2">
              {site.aboutPoints.map((item) => (
                <li key={item} className="flex items-center gap-2 text-body">
                  <CheckCircle2 size={18} className="text-success shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
          >
            {site.highlights.map((h) => {
              const Icon = iconMap[h.icon];
              return (
                <Card key={h.label}>
                  <Icon size={26} className="text-primary mb-3" />
                  <p className="text-sm font-semibold text-heading">{h.label}</p>
                </Card>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
