import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import { strengths } from "../data/portfolio";
import { Eye, Brain, Puzzle, Target, FileText, MessageSquare, Users, Zap } from "lucide-react";

const iconMap = { Eye, Brain, Puzzle, Target, FileText, MessageSquare, Users, Zap };

export default function Strengths() {
  return (
    <section id="strengths" className="py-12 sm:py-16 bg-bg-alt">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Key Strengths"
          title={<>What Sets Me <span className="gradient-text">Apart</span></>}
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {strengths.map((s, i) => {
            const Icon = iconMap[s.icon];
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
              >
                <Card className="text-center">
                  <Icon size={24} className="mx-auto text-primary mb-2" />
                  <p className="text-sm font-medium text-heading">{s.label}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
