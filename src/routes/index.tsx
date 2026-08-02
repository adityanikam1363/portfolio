import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  AnimatedBackground,
  CursorGlow,
  PageLoader,
  ScrollProgress,
  ScrollToTop,
} from "@/components/site/Ambient";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Skills } from "@/components/site/Skills";
import { Projects } from "@/components/site/Projects";
import { Journey } from "@/components/site/Journey";
import { Services } from "@/components/site/Services";
import { Contact, Footer } from "@/components/site/Contact";

const title = "Aditya Nikam — Frontend & React Developer Portfolio";
const description =
  "Portfolio of Aditya Nikam, a frontend and React developer crafting premium, animated and fully responsive web experiences with React, TypeScript and Tailwind CSS.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
      <PageLoader />
      <ScrollProgress />
      <AnimatedBackground />
      <CursorGlow />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <Services />
      <Contact />
      <Footer />
      <ScrollToTop />
    </motion.main>
  );
}
