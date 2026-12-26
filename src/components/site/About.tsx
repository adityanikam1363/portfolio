import { motion } from "motion/react";
import { Briefcase, Code2, GraduationCap, Sparkles } from "lucide-react";
import aboutImg from "@/assets/about.jpg";
import { ABOUT_CARDS, COUNTERS } from "@/lib/portfolio-data";
import { Counter, Reveal, SectionHeading } from "./Reveal";

const icons = { GraduationCap, Briefcase, Code2, Sparkles } as const;

export function About() {
  return (
    <section id="about" className="section-pad relative px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About me"
          title="Designing with intent, building with care"
          subtitle="A developer who treats interface craft and code quality as the same discipline."
        />

        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="relative">
              <div
                className="absolute -inset-3 rounded-[2rem] opacity-30 blur-2xl"
                style={{ background: "var(--gradient-brand)" }}
              />
              <div className="glass relative overflow-hidden rounded-[2rem] p-2">
                <img
                  src={aboutImg}
                  alt="Aditya Nikam coding at a multi-monitor desk setup"
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className="aspect-[4/5] w-full rounded-[1.6rem] object-cover"
                />
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {ABOUT_CARDS.map((card, i) => {
              const Icon = icons[card.icon as keyof typeof icons];
              return (
                <Reveal key={card.title} delay={i * 0.1}>
                  <motion.article
                    whileHover={{ rotateX: -5, rotateY: 5 }}
                    className="glass glow-hover h-full rounded-2xl p-6"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <span className="bg-brand-gradient grid h-11 w-11 place-items-center rounded-xl text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COUNTERS.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.08}>
              <div className="glass glow-hover rounded-2xl p-6 text-center">
                <p className="text-3xl font-bold text-gradient sm:text-4xl">
                  <Counter value={item.value} suffix={item.suffix} />
                </p>
                <p className="mt-2 text-xs tracking-wide text-muted-foreground uppercase">
                  {item.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
