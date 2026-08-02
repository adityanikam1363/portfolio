import { motion } from "motion/react";
import { Database, MonitorSmartphone, Server, Terminal, Wrench } from "lucide-react";
import { SKILL_GROUPS } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./Reveal";

const icons = { MonitorSmartphone, Server, Terminal, Database, Wrench } as const;

export function Skills() {
  return (
    <section id="skills" className="section-pad relative px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="The toolkit behind the work"
          subtitle="From pixel-perfect frontends to APIs, databases and the tools that tie them together."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, gi) => {
            const Icon = icons[group.icon as keyof typeof icons];
            return (
              <Reveal key={group.group} delay={gi * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="glass glow-hover h-full rounded-2xl p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="bg-brand-gradient grid h-10 w-10 shrink-0 place-items-center rounded-xl text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="truncate text-lg font-semibold">{group.group}</h3>
                  </div>

                  <ul className="mt-5 space-y-4">
                    {group.skills.map((skill, si) => (
                      <li key={skill.name}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium">{skill.name}</span>
                          <span className="text-accent">{skill.level}%</span>
                        </div>
                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted/70">
                          <motion.div
                            className="bg-brand-gradient h-full rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{
                              duration: 1.1,
                              delay: si * 0.06,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
