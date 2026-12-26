import { motion } from "motion/react";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { NAV_LINKS } from "@/lib/portfolio-data";
import { sendContactMessage } from "@/lib/send-contact-message";
import { Reveal, SectionHeading } from "./Reveal";

const socials = [
  { label: "GitHub", Icon: Github, href: "https://github.com/adityanikam1363" },
  {
    label: "LinkedIn",
    Icon: Linkedin,
    href: "https://www.linkedin.com/in/adityanikam24?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  { label: "Email", Icon: Mail, href: "mailto:nikama235@gmail.com" },
];

type Fields = { name: string; email: string; subject: string; message: string; website: string };
const empty: Fields = { name: "", email: "", subject: "", message: "", website: "" };

function validate(values: Fields) {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = "Enter a valid email address.";
  if (values.subject.trim().length < 3) errors.subject = "Add a short subject.";
  if (values.message.trim().length < 12) errors.message = "Tell me a bit more (12+ characters).";
  return errors;
}

const inputClass =
  "w-full rounded-xl border border-glass-border bg-muted/40 px-4 py-3 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-primary/60 focus:shadow-[var(--shadow-glow)]";

export function Contact() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sending, setSending] = useState(false);

  const update = (key: keyof Fields, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setSending(true);

    try {
      await sendContactMessage({ data: values });
      setValues(empty);
      toast.success("Message sent — I'll get back to you soon!");
    } catch {
      toast.error("Unable to send your message. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section-pad relative px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great"
          subtitle="Have a project, role or idea in mind? Send a note and I'll reply within a day."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <form onSubmit={submit} className="glass rounded-3xl p-6 sm:p-8" noValidate>
              <div className="absolute -left-[10000px]" aria-hidden="true">
                <label htmlFor="website">Leave this field empty</label>
                <input
                  id="website"
                  name="website"
                  value={values.website}
                  onChange={(e) => update("website", e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-semibold">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    value={values.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Your full name"
                    className={inputClass}
                    autoComplete="name"
                    required
                    maxLength={100}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-semibold">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                    autoComplete="email"
                    required
                    maxLength={254}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>
                  )}
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="subject" className="mb-2 block text-xs font-semibold">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  value={values.subject}
                  onChange={(e) => update("subject", e.target.value)}
                  placeholder="What is this about?"
                  className={inputClass}
                  required
                  maxLength={200}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-destructive">{errors.subject}</p>
                )}
              </div>
              <div className="mt-4">
                <label htmlFor="message" className="mb-2 block text-xs font-semibold">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Tell me about your project..."
                  className={`${inputClass} resize-none`}
                  required
                  maxLength={5000}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>
                )}
              </div>
              <motion.button
                type="submit"
                disabled={sending}
                aria-busy={sending}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="bg-brand-gradient mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-primary-foreground disabled:opacity-70"
                style={{ boxShadow: "var(--shadow-glow)" }}
              >
                {sending ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                {sending ? "Sending..." : "Send Message"}
              </motion.button>
            </form>
          </Reveal>

          <div className="grid gap-6">
            <Reveal delay={0.1}>
              <div className="glass rounded-3xl p-6 sm:p-8">
                <h3 className="text-lg font-semibold">Contact information</h3>
                <ul className="mt-5 space-y-4 text-sm">
                  <li className="flex min-w-0 items-center gap-3">
                    <span className="bg-brand-gradient grid h-10 w-10 shrink-0 place-items-center rounded-xl text-primary-foreground">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 truncate text-muted-foreground">
                      nikama235@gmail.com
                    </span>
                  </li>
                  <li className="flex min-w-0 items-center gap-3">
                    <span className="bg-brand-gradient grid h-10 w-10 shrink-0 place-items-center rounded-xl text-primary-foreground">
                      <Phone className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 truncate text-muted-foreground">+91 97666 51363</span>
                  </li>
                  <li className="flex min-w-0 items-center gap-3">
                    <span className="bg-brand-gradient grid h-10 w-10 shrink-0 place-items-center rounded-xl text-primary-foreground">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 truncate text-muted-foreground">
                      Kolhapur, Maharashtra, India
                    </span>
                  </li>
                </ul>
                <div className="mt-6 flex gap-3">
                  {socials.map(({ label, Icon, href }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      whileHover={{ y: -5, scale: 1.12 }}
                      className="glass grid h-11 w-11 place-items-center rounded-xl text-muted-foreground transition-colors hover:text-accent"
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="glass overflow-hidden rounded-3xl p-2">
                <iframe
                  title="Location map — Kolhapur, India"
                  src="https://maps.google.com/maps?q=Kolhapur%2C%20Maharashtra%2C%20India&z=11&output=embed"
                  loading="lazy"
                  className="h-64 w-full rounded-[1.4rem] border-0 grayscale-[35%]"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-10 px-5 pb-10 sm:px-8">
      <div className="glass mx-auto max-w-6xl rounded-3xl p-8 sm:p-10">
        <div className="grid gap-8 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="bg-brand-gradient grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-bold text-primary-foreground">
                AN
              </span>
              <span className="font-semibold">Aditya Nikam</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Frontend developer and UI designer building premium, performant web experiences.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Quick links</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Elsewhere</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {socials.map(({ label, Icon, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ y: -4, scale: 1.1 }}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-glass-border text-muted-foreground transition-colors hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-glass-border pt-6 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Aditya Nikam. All rights reserved.</p>
          <p>Designed & built with React, Tailwind and Motion.</p>
        </div>
      </div>
    </footer>
  );
}
