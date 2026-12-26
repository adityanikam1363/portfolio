import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      style={{ scaleX }}
      className="bg-brand-gradient fixed inset-x-0 top-0 z-[60] h-[3px] origin-left"
    />
  );
}

export function AnimatedBackground() {
  const [dots, setDots] = useState<
    { left: number; top: number; size: number; delay: number; duration: number }[]
  >([]);

  useEffect(() => {
    setDots(
      Array.from({ length: 46 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 3 + 1.2,
        delay: Math.random() * 6,
        duration: Math.random() * 8 + 7,
      })),
    );
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="animate-float-slow bg-brand-gradient absolute -top-40 -left-32 h-[30rem] w-[30rem] rounded-full opacity-12 blur-[120px]" />
      <div
        className="animate-float-slow absolute top-1/3 -right-40 h-[34rem] w-[34rem] rounded-full opacity-10 blur-[130px]"
        style={{ background: "var(--gradient-brand)", animationDelay: "2.5s" }}
      />
      <div
        className="animate-float-slow absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full opacity-[0.07] blur-[120px]"
        style={{ background: "var(--gradient-brand)", animationDelay: "4.5s" }}
      />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in oklab, var(--foreground) 6%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--foreground) 6%, transparent) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at 50% 0%, black, transparent 75%)",
        }}
      />
      {dots.map((dot, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-accent/70"
          style={{
            left: `${dot.left}%`,
            top: `${dot.top}%`,
            width: dot.size,
            height: dot.size,
          }}
          animate={{ y: [0, -60, 0], opacity: [0, 0.9, 0] }}
          transition={{
            duration: dot.duration,
            delay: dot.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export function CursorGlow() {
  const [pos, setPos] = useState({ x: -300, y: -300 });
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: PointerEvent) => setPos({ x: e.clientX, y: e.clientY });
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[70] hidden h-2.5 w-2.5 rounded-full bg-accent md:block"
        animate={{ x: pos.x - 5, y: pos.y - 5, scale: pressed ? 0.5 : 1 }}
        transition={{ type: "spring", stiffness: 900, damping: 40 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[69] hidden h-10 w-10 rounded-full border border-accent/50 md:block"
        animate={{ x: pos.x - 20, y: pos.y - 20, scale: pressed ? 1.35 : 1 }}
        transition={{ type: "spring", stiffness: 190, damping: 22 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-0 hidden h-[26rem] w-[26rem] rounded-full opacity-10 blur-[110px] md:block"
        style={{ background: "var(--gradient-brand)" }}
        animate={{ x: pos.x - 208, y: pos.y - 208 }}
        transition={{ type: "spring", stiffness: 40, damping: 24 }}
      />
    </>
  );
}

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 24, pointerEvents: visible ? "auto" : "none" }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.94 }}
      className="glass fixed right-5 bottom-5 z-50 grid h-12 w-12 place-items-center rounded-full text-accent"
      style={{ boxShadow: "var(--shadow-glow-accent)" }}
    >
      <ArrowUp className="h-5 w-5" />
    </motion.button>
  );
}

export function PageLoader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setDone(true), 900);
    return () => clearTimeout(id);
  }, []);

  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 1 }}
      animate={{ opacity: done ? 0 : 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] grid place-items-center bg-background"
      style={{ pointerEvents: done ? "none" : "auto" }}
    >
      <div className="relative grid h-24 w-24 place-items-center">
        <span
          className="animate-spin-slow absolute inset-0 rounded-full opacity-80"
          style={{
            background: "var(--gradient-brand)",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 4px), black 0)",
          }}
        />
        <span className="text-lg font-bold text-gradient">AN</span>
      </div>
    </motion.div>
  );
}
