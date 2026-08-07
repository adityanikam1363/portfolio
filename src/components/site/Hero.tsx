import { motion } from "motion/react";
import { Download, FolderOpen, Github, Instagram, Linkedin, Mail, Send } from "lucide-react";
import { useEffect, useState } from "react";
import profile from "@/assets/profile.png";
import { ROLES } from "@/lib/portfolio-data";

const socialIcons = { Github, Linkedin, Instagram, Mail } as const;

const socials = [
  { label: "GitHub", icon: "Github" as const, href: "https://github.com" },
  { label: "LinkedIn", icon: "Linkedin" as const, href: "https://www.linkedin.com/in/adityanikam24?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
  { label: "Instagram", icon: "Instagram" as const, href: "https://instagram.com" },
  { label: "Email", icon: "Mail" as const, href: "mailto:nikama235@gmail.com" },
];

function Typewriter() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = ROLES[index % ROLES.length] ?? "";
    const done = text === full;
    const delay = deleting ? 45 : done ? 1500 : 85;

    const id = setTimeout(() => {
      if (!deleting && done) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % ROLES.length);
      } else {
        setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(id);
  }, [text, deleting, index]);

  return (
    <span className="text-gradient font-display font-semibold">
      {text}
      <span className="animate-caret text-accent">|</span>
    </span>
  );
}

export function Hero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: PointerEvent) => {
      setTilt({
        x: (e.clientX / window.innerWidth - 0.5) * 22,
        y: (e.clientY / window.innerHeight - 0.5) * 22,
      });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pt-32 pb-20 sm:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-accent"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for freelance & internships
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-4xl leading-[1.05] font-bold sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m <span className="text-gradient">Aditya Nikam</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-5 text-xl font-medium sm:text-3xl"
          >
            <Typewriter />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            I craft fast, accessible and beautifully animated web experiences — blending clean
            engineering with a designer&apos;s eye for detail.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <motion.a
              href="https://drive.google.com/file/d/1sq0wwC1MlR1FrzrVuDzhELKaCgHQPYRS/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="bg-brand-gradient inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-primary-foreground"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              <Download className="h-4 w-4" /> Download Resume
            </motion.a>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              <FolderOpen className="h-4 w-4 text-accent" /> View Projects
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-xl border border-accent/40 px-5 py-3 text-sm font-semibold text-accent"
            >
              <Send className="h-4 w-4" /> Contact Me
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-9 flex items-center gap-3"
          >
            {socials.map((s) => {
              const Icon = socialIcons[s.icon];
              return (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  whileHover={{ y: -5, scale: 1.12 }}
                  whileTap={{ scale: 0.94 }}
                  className="glass grid h-11 w-11 place-items-center rounded-xl text-muted-foreground transition-colors hover:text-accent"
                >
                  <Icon className="h-4.5 w-4.5" />
                </motion.a>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
          style={{ perspective: 1000 }}
        >
          <motion.div
            animate={{ rotateY: tilt.x, rotateX: -tilt.y }}
            transition={{ type: "spring", stiffness: 60, damping: 18 }}
            className="relative"
          >
            <div
              className="animate-spin-slow absolute -inset-4 rounded-[2.5rem] opacity-70 blur-[2px]"
              style={{
                background: "var(--gradient-brand)",
                mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), black 0)",
              }}
            />
            <div className="animate-float-slow glass relative overflow-hidden rounded-[2.25rem] p-2">
              <img
                src={profile}
                alt="Portrait of Aditya Nikam, frontend developer"
                width={1024}
                height={1024}
                className="aspect-square w-full rounded-[1.9rem] object-cover"
              />
            </div>
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="glass absolute -bottom-6 -left-4 rounded-2xl px-4 py-3"
            >
              <p className="text-lg font-bold text-gradient">0 yrs</p>
              <p className="text-[11px] text-muted-foreground">Fresher building for the web</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="glass absolute -top-5 -right-3 rounded-2xl px-4 py-3"
            >
              <p className="text-lg font-bold text-gradient">5+</p>
              <p className="text-[11px] text-muted-foreground">Projects shipped</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
