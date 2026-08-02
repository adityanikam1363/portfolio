import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, Github, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { PROJECTS, type Project } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./Reveal";

const FILTERS = ["All", "Web", "AI", "IoT"] as const;

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setTilt({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 12,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * -12,
        });
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ perspective: 1200 }}
      className="group h-full"
    >
      <motion.div
        animate={{ rotateY: tilt.x, rotateX: tilt.y, scale: tilt.x || tilt.y ? 1.02 : 1 }}
        transition={{ type: "spring", stiffness: 140, damping: 18 }}
        className="glass relative h-full overflow-hidden rounded-3xl transition-shadow duration-500 group-hover:shadow-[var(--shadow-glow)]"
      >
        <span
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: "var(--gradient-brand)",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), black 0)",
          }}
        />
        <div className="relative overflow-hidden">
          <img
            src={project.image}
            alt={`${project.title} interface preview`}
            loading="lazy"
            width={1280}
            height={800}
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
          <span className="glass absolute top-4 left-4 rounded-full px-3 py-1 text-[11px] font-semibold text-accent">
            {project.category}
          </span>
        </div>

        <div className="relative p-6">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-glass-border bg-muted/50 px-2.5 py-1 text-[11px] text-muted-foreground"
              >
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-glass-border px-3.5 py-2 text-xs font-semibold"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </motion.a>
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="bg-brand-gradient inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-primary-foreground"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Live Demo
            </motion.a>
            <button
              type="button"
              onClick={onOpen}
              className="ml-auto text-xs font-semibold text-accent underline-offset-4 hover:underline"
            >
              Details
            </button>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(
    () =>
      PROJECTS.filter((p) => (filter === "All" ? true : p.category === filter)).filter((p) =>
        (p.title + p.description + p.tech.join(" ")).toLowerCase().includes(query.toLowerCase()),
      ),
    [filter, query],
  );

  return (
    <section id="projects" className="section-pad relative px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          subtitle="Products built end to end — from research and interface design to deployment."
        />

        <Reveal className="mb-10">
          <div className="grid gap-3 sm:flex sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    filter === f
                      ? "bg-brand-gradient text-primary-foreground"
                      : "glass text-muted-foreground hover:text-foreground"
                  }`}
                  style={filter === f ? { boxShadow: "var(--shadow-glow)" } : undefined}
                >
                  {f}
                </button>
              ))}
            </div>
            <label className="glass flex min-w-0 items-center gap-2 rounded-full px-4 py-2.5 sm:w-64">
              <Search className="h-4 w-4 shrink-0 text-accent" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects"
                aria-label="Search projects"
                className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground"
              />
            </label>
          </div>
        </Reveal>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                onOpen={() => setSelected(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="mt-10 text-center text-sm text-muted-foreground">
            No projects match that search.
          </p>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] grid place-items-center bg-background/80 p-5 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative max-h-[85vh] w-full max-w-2xl overflow-auto rounded-3xl"
            >
              <button
                type="button"
                aria-label="Close"
                onClick={() => setSelected(null)}
                className="glass absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={selected.image}
                alt={`${selected.title} preview`}
                width={1280}
                height={800}
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="p-7">
                <h3 className="text-2xl font-bold text-gradient">{selected.title}</h3>
                <p className="mt-1 text-sm text-accent">{selected.description}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {selected.detail}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {selected.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-glass-border bg-muted/50 px-3 py-1 text-[11px]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
