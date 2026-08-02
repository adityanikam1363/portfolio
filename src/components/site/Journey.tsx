import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Award, X } from "lucide-react";
import { useRef, useState } from "react";
import { ACHIEVEMENTS, CERTIFICATES, TIMELINE } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./Reveal";

function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });

  return (
    <div ref={ref} className="relative mx-auto max-w-3xl pl-8 sm:pl-0">
      <div className="absolute top-0 bottom-0 left-2 w-px bg-border sm:left-1/2" />
      <motion.div
        style={{ scaleY }}
        className="bg-brand-gradient absolute top-0 bottom-0 left-2 w-px origin-top sm:left-1/2"
      />
      <div className="space-y-10">
        {TIMELINE.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.05}>
            <div
              className={`relative sm:grid sm:grid-cols-2 sm:gap-10 ${
                i % 2 ? "" : "sm:[&>*:first-child]:col-start-1"
              }`}
            >
              <span className="bg-brand-gradient absolute top-6 -left-[26px] h-3.5 w-3.5 rounded-full sm:left-1/2 sm:-ml-[7px]" />
              <div className={i % 2 ? "sm:col-start-2" : ""}>
                <motion.div whileHover={{ y: -5 }} className="glass glow-hover rounded-2xl p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-muted/60 px-2.5 py-1 text-[11px] font-semibold text-accent">
                      {item.tag}
                    </span>
                    <span className="text-xs text-muted-foreground">{item.year}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </motion.div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function Journey() {
  const [selectedCertificate, setSelectedCertificate] = useState<number | null>(null);

  return (
    <section id="journey" className="section-pad relative px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Journey"
          title="Experience & milestones"
          subtitle="Education, internships, projects and the wins along the way."
        />
        <Timeline />

        <div className="mt-24">
          <SectionHeading eyebrow="Certificates" title="Learning, certified" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATES.map((certificate, i) => (
              <Reveal key={certificate.title} delay={i * 0.08}>
                <button
                  type="button"
                  onClick={() => setSelectedCertificate(i)}
                  className="glass glow-hover h-full w-full rounded-2xl p-6 text-left"
                >
                  <div className="flex items-center justify-between">
                    <span className="bg-brand-gradient grid h-10 w-10 place-items-center rounded-xl text-primary-foreground">
                      <Award className="h-5 w-5" />
                    </span>
                    <span className="text-xs text-muted-foreground">{certificate.year}</span>
                  </div>
                  <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                    {certificate.issuer}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold">{certificate.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Click to view details
                  </p>
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {selectedCertificate !== null && CERTIFICATES[selectedCertificate] && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCertificate(null)}
              className="fixed inset-0 z-[80] grid place-items-center bg-background/80 p-5 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.92, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0 }}
                onClick={(event) => event.stopPropagation()}
                className="glass relative w-full max-w-lg rounded-3xl p-8"
              >
                <button
                  type="button"
                  aria-label="Close certificate details"
                  onClick={() => setSelectedCertificate(null)}
                  className="glass absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full"
                >
                  <X className="h-4 w-4" />
                </button>
                <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                  {CERTIFICATES[selectedCertificate].issuer}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-gradient">
                  {CERTIFICATES[selectedCertificate].title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Issued {CERTIFICATES[selectedCertificate].year}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  {CERTIFICATES[selectedCertificate].detail}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-24">
          <SectionHeading eyebrow="Achievements" title="Recognition" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -8, rotate: -1 }}
                  className="glass glow-hover h-full rounded-2xl p-6 text-center"
                >
                  <span className="text-3xl">{item.emoji}</span>
                  <h3 className="mt-3 text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
