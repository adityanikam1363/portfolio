import { AnimatePresence, motion } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/portfolio-data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const shouldUseLight = window.localStorage.getItem("portfolio-theme") === "light";
    document.documentElement.classList.toggle("light", shouldUseLight);
    setLight(shouldUseLight);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const current = NAV_LINKS.map((l) => l.href).find((href) => {
        const el = document.querySelector(href);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 140 && rect.bottom > 140;
      });
      if (current) setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    setLight((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("light", next);
      window.localStorage.setItem("portfolio-theme", next ? "light" : "dark");
      return next;
    });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5"
    >
      <nav
        className={`mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl px-4 py-3 transition-all duration-500 lg:grid-cols-[auto_1fr_auto] ${
          scrolled ? "glass" : "border border-transparent"
        }`}
      >
        <a href="#home" className="flex min-w-0 items-center gap-2.5">
          <span className="icon-tile grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-bold">
            AN
          </span>
          <span className="truncate text-sm font-semibold tracking-tight sm:text-base">
            Aditya Nikam
          </span>
        </a>

        <ul className="hidden items-center justify-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                  active === link.href
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {active === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-muted/60"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-end gap-2">
          <motion.button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            whileHover={{ scale: 1.08, rotate: 12 }}
            whileTap={{ scale: 0.92 }}
            className="glass grid h-10 w-10 shrink-0 place-items-center rounded-xl text-accent"
          >
            {light ? <Moon className="h-4.5 w-4.5" /> : <Sun className="h-4.5 w-4.5" />}
          </motion.button>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="bg-brand-gradient hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-primary-foreground sm:inline-flex"
            style={{ boxShadow: "var(--shadow-glow)" }}
          >
            Hire Me
          </motion.a>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="glass grid h-10 w-10 shrink-0 place-items-center rounded-xl lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="col-span-full overflow-hidden lg:hidden"
            >
              <div className="mt-2 grid gap-1 border-t border-glass-border pt-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li className="px-3 pt-1 sm:hidden">
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="bg-brand-gradient block rounded-xl px-3 py-2.5 text-center text-sm font-semibold text-primary-foreground"
                  >
                    Hire Me
                  </a>
                </li>
              </div>
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
