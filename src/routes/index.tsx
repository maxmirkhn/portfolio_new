import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { registerHashScrolling, scrollToId, setLenis } from "@/lib/smooth-scroll";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Achievements } from "@/components/portfolio/Achievements";
import { Certifications } from "@/components/portfolio/Certifications";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Loader } from "@/components/portfolio/Loader";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";

const title = "Mohd Amir Khan — Full-Stack Developer";
const description =
  "Full-stack developer in Delhi building production-ready web applications with React, Next.js, Node.js, Express, PostgreSQL and Prisma. Projects, experience and case studies.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "Mohd Amir Khan, full-stack developer, React developer, Next.js, Node.js, Express, PostgreSQL, Prisma, portfolio, Delhi",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Mohd Amir Khan",
          jobTitle: "Full-Stack Developer",
          address: { "@type": "PostalAddress", addressLocality: "Delhi", addressCountry: "IN" },
          alumniOf: "B.Tech Computer Science Engineering",
          knowsAbout: [
            "React.js",
            "Next.js",
            "TypeScript",
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "MongoDB",
            "Prisma ORM",
            "Tailwind CSS",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(true);
  const hash = useRouterState({ select: (state) => state.location.hash });

  useEffect(() => {
    let lenis: { destroy: () => void } | null = null;
    let frame = 0;
    let cancelled = false;

    const unregister = registerHashScrolling();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return unregister;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const instance = new Lenis({ duration: 1.1, smoothWheel: true });
      lenis = instance;
      setLenis(instance);
      const raf = (time: number) => {
        instance.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelled = true;
      unregister();
      cancelAnimationFrame(frame);
      setLenis(null);
      lenis?.destroy();
    };
  }, []);

  // Smoothly scroll to the section when arriving with a hash (e.g. from a case study page).
  useEffect(() => {
    if (!hash) return;
    const id = hash.replace(/^#/, "");
    const timer = setTimeout(() => scrollToId(id), 120);
    return () => clearTimeout(timer);
  }, [hash]);


  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <ScrollProgress />
      <Navbar />
      <main
        className={ready ? "opacity-100 transition-opacity duration-700" : "opacity-0"}
        id="main"
      >
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
