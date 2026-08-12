import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Download, Github, Linkedin, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { Magnetic } from "./motion-primitives";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "glass-nav border-b border-border py-3" : "py-5",
        )}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8"
        >
          <a href="#home" className="group flex items-center gap-2.5" aria-label="Home">
            <span
              className="grid h-8 w-8 place-items-center rounded-lg font-display text-sm font-bold text-primary-foreground"
              style={{ background: "var(--gradient-brand)" }}
            >
              A
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight sm:block">
              Mohd Amir Khan
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const id = link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={active === id ? "true" : undefined}
                    className={cn(
                      "relative rounded-full px-3 py-2 text-[13px] font-medium transition-colors",
                      active === id
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {link.label}
                    {active === id ? (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3 -bottom-0.5 h-px"
                        style={{ background: "var(--gradient-brand)" }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-all hover:border-brand hover:text-foreground"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-all hover:border-brand hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <Magnetic strength={6} className="hidden sm:inline-block">
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-2 text-[13px] font-medium transition-all hover:border-brand hover:shadow-[var(--shadow-brand)]"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid h-9 w-9 place-items-center rounded-full border border-border lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass-nav fixed inset-x-0 top-[64px] z-40 border-b border-border px-5 pb-6 pt-2 lg:hidden"
          >
            <ul className="grid gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={profile.resume}
              download
              className="mt-3 flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-primary-foreground"
              style={{ background: "var(--gradient-brand)" }}
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
