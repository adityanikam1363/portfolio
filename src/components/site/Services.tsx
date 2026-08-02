import { AnimatePresence, motion } from "motion/react";
import { Atom, Code2, Globe, PenTool, Plug, Quote, Smartphone } from "lucide-react";
import { useEffect, useState } from "react";
import { SERVICES, TESTIMONIALS } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./Reveal";

const icons = { Code2, PenTool, Globe, Smartphone, Plug, Atom } as const;

function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(id);
  }, []);

  const item = TESTIMONIALS[index]!;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="glass relative min-h-[15rem] overflow-hidden rounded-3xl p-8 sm:p-10">
        <Quote className="absolute top-6 right-6 h-12 w-12 text-accent/20" />
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-base leading-relaxed sm:text-lg">“{item.quote}”</p>
            <footer className="mt-6">
              <p className="font-semibold text-gradient">{item.name}</p>
              <p className="text-xs text-muted-foreground">{item.role}</p>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>
      <div className="mt-6 flex justify-center gap-2">
        {TESTIMONIALS.map((t, i) => (
          <button
            key={t.name}
            type="button"
            aria-label={`Show testimonial ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "bg-brand-gradient w-8" : "w-3 bg-muted"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="section-pad relative px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title="How I can help"
          subtitle="Focused engagements that ship polished, performant products."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = icons[service.icon as keyof typeof icons];
            return (
              <Reveal key={service.title} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="glass glow-hover group relative h-full overflow-hidden rounded-2xl p-7"
                >
                  <span
                    className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                    style={{ background: "var(--gradient-brand)" }}
                  />
                  <span className="bg-brand-gradient relative grid h-12 w-12 place-items-center rounded-xl text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="relative mt-5 text-lg font-semibold">{service.title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.text}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-24">
          <SectionHeading eyebrow="Testimonials" title="Kind words" />
          <Testimonials />
        </div>
      </div>
    </section>
  );
}
