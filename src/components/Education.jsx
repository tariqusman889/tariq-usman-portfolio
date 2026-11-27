import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import { education } from "../data/portfolio";
import { GraduationCap, Award } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-12 sm:py-16 bg-bg">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title={<>Academic <span className="gradient-text">Background</span></>}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white shrink-0">
              <GraduationCap size={28} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-heading">{education.degree}</h3>
              <p className="text-sm font-medium text-primary">{education.university}</p>
              <p className="mt-1 text-sm text-muted flex items-center gap-1.5">
                <Award size={14} /> {education.duration}
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
