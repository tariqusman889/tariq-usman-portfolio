import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import Card from "./ui/Card";
import Button from "./ui/Button";
import { site } from "../data/portfolio";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailto = `mailto:${site.links.email}?subject=${encodeURIComponent(
      form.subject || "Portfolio Contact"
    )}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )}`;
    window.location.href = mailto;
  };

  const info = [
    { icon: Mail, label: "Email", value: site.links.email, href: `mailto:${site.links.email}` },
    { icon: Phone, label: "Phone", value: site.links.phone, href: site.links.phoneHref },
    { icon: MapPin, label: "Location", value: site.links.location, href: null },
    { icon: LinkedinIcon, label: "LinkedIn", value: "linkedin.com/in/tariq-usman-qa", href: site.links.linkedin },
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 bg-bg">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Let's Connect"
          title={<>Get In <span className="gradient-text">Touch</span></>}
          description="Have an opportunity or project in mind? Feel free to get in touch. I am open to SQA Engineer opportunities and professional collaborations."
        />

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {info.map((c) => (
              <Card key={c.label} hover={false} className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white shrink-0">
                  <c.icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted uppercase">{c.label}</p>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.label === "LinkedIn" ? "_blank" : undefined}
                      rel={c.label === "LinkedIn" ? "noopener noreferrer" : undefined}
                      className="text-sm font-semibold text-heading hover:text-primary break-all"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-heading">{c.value}</p>
                  )}
                </div>
              </Card>
            ))}

            <div className="flex flex-wrap gap-3 pt-2">
              <Button as="a" href={`mailto:${site.links.email}`} icon={Mail}>
                Email Me
              </Button>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white bg-[#0A66C2] hover:bg-[#004182] shadow-lg shadow-[#0A66C2]/25 hover:-translate-y-0.5 transition-all"
              >
                <LinkedinIcon size={18} /> LinkedIn
              </a>
              <Button as="a" href={site.links.cv} download variant="outlined" icon={DownloadIcon}>
                Download CV
              </Button>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <Card hover={false}>
              <div className="space-y-4">
                <Field label="Name" name="name" value={form.name} onChange={handleChange} required />
                <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
                <Field label="Subject" name="subject" value={form.subject} onChange={handleChange} />
                <div>
                  <label className="block text-sm font-medium text-heading mb-1.5">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-lg bg-bg border border-border text-heading placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  />
                </div>
                <Button type="submit" className="w-full" icon={Send}>
                  Send Message
                </Button>
                <p className="text-xs text-muted">
                  This opens your email app – messages are not stored on this website.
                </p>
              </div>
            </Card>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", value, onChange, required }) {
  return (
    <div>
      <label className="block text-sm font-medium text-heading mb-1.5">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-4 py-2.5 rounded-lg bg-bg border border-border text-heading placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50"
      />
    </div>
  );
}

function LinkedinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function DownloadIcon({ size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>;
}
