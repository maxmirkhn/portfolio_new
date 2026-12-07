import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiCheck, FiCopy, FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";
import { profile } from "../data/profile";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import Magnetic from "./ui/Magnetic";

// Web3Forms access key (safe to expose; it only allows sending to your inbox).
// Set VITE_WEB3FORMS_KEY in .env.local and in Vercel → Settings → Environment Variables.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

function Field({ label, as = "input", ...props }) {
  const Tag = as;
  return (
    <label className="group block">
      <span className="label transition-colors group-focus-within:text-bone">{label}</span>
      <Tag
        {...props}
        className="mt-2 w-full resize-none border-b border-white/15 bg-transparent pb-3 text-lg text-bone placeholder:text-ash focus:border-bone focus:outline-none focus-visible:outline-none transition-colors"
      />
    </label>
  );
}

export default function Contact() {
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // No key configured yet → open the visitor's mail app instead.
    if (!WEB3FORMS_KEY) {
      const body = `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
        "Portfolio enquiry from " + data.get("name"),
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    setState("sending");
    data.append("access_key", WEB3FORMS_KEY);
    data.append("subject", `Portfolio: new message from ${data.get("name")}`);
    data.append("from_name", "Portfolio contact form");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  };

  const channels = [
    { icon: FiMail, label: "Email", value: profile.email, href: `mailto:${profile.email}`, copy: true },
    { icon: FiPhone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: FiLinkedin, label: "LinkedIn", value: "in/mohd-amir-khan", href: profile.socials.linkedin },
    { icon: FiGithub, label: "GitHub", value: "@maxmirkhn", href: profile.socials.github },
  ];

  return (
    <section id="contact" className="container-x py-28 md:py-36">
      <SectionHeading index="06" label="Contact" title={<>Let&rsquo;s build something <span className="font-serif italic">good</span></>}>
        Hiring for an internship or fresher role, or have a project in mind? I usually reply within a day.
      </SectionHeading>

      <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* channels */}
        <div className="border-t border-white/[0.08]">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.06}>
              <div className="group flex items-center gap-4 border-b border-white/[0.08] py-5">
                <c.icon className="shrink-0 text-smoke transition-colors group-hover:text-bone" />
                <span className="label w-20 shrink-0">{c.label}</span>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="min-w-0 flex-1 truncate text-base text-bone transition-transform duration-500 group-hover:translate-x-1 sm:text-lg"
                >
                  {c.value}
                </a>
                {c.copy ? (
                  <button
                    onClick={copyEmail}
                    className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 text-smoke transition-colors hover:border-white/40 hover:text-bone"
                    aria-label="Copy email address"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copied ? "ok" : "copy"}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        {copied ? <FiCheck className="text-signal" /> : <FiCopy />}
                      </motion.span>
                    </AnimatePresence>
                  </button>
                ) : (
                  <FiArrowUpRight className="shrink-0 text-ash transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bone" />
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {/* form */}
        <Reveal delay={0.1}>
          <div className="relative rounded-3xl border border-white/[0.08] bg-ink-900 p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {state === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[380px] flex-col items-start justify-center"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-bone text-ink-950">
                    <FiCheck size={20} />
                  </span>
                  <h3 className="mt-6 text-3xl font-medium tracking-tight">Message received.</h3>
                  <p className="mt-2 text-smoke">Thanks for reaching out. I&rsquo;ll get back to you soon.</p>
                  <button onClick={() => setState("idle")} className="label mt-8 text-bone underline-offset-4 hover:underline">
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  {/* honeypot for bots */}
                  <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
                  <div className="grid gap-8 sm:grid-cols-2">
                    <Field label="Name" name="name" required placeholder="Your name" autoComplete="name" />
                    <Field label="Email" name="email" type="email" required placeholder="you@company.com" autoComplete="email" />
                  </div>
                  <Field label="Message" as="textarea" name="message" rows={4} required placeholder="Tell me about the role or project…" />

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <Magnetic>
                      <button
                        type="submit"
                        disabled={state === "sending"}
                        className="group inline-flex items-center gap-2 rounded-full bg-bone px-7 py-3.5 text-sm font-medium text-ink-950 transition-transform duration-300 hover:scale-[1.03] disabled:opacity-60"
                      >
                        {state === "sending" ? "Sending…" : "Send message"}
                        <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </button>
                    </Magnetic>
                    {state === "error" && (
                      <p className="text-sm text-smoke">
                        Something went wrong.{" "}
                        <a href={`mailto:${profile.email}`} className="text-bone underline underline-offset-4">
                          Email me directly
                        </a>
                        .
                      </p>
                    )}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
