import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowUpRight,
  CircleCheck,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { Magnetic, Reveal, SectionHeading } from "./motion-primitives";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", value: profile.phoneDisplay, href: `tel:${profile.phone}`, icon: Phone },
  { label: "GitHub", value: profile.githubHandle, href: profile.github, icon: Github },
  { label: "LinkedIn", value: profile.linkedinHandle, href: profile.linkedin, icon: Linkedin },
];

export function Contact() {
  const [sending, setSending] = useState(false);

  return (
    <section id="contact" className="relative border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
       <SectionHeading
        label="Contact"
        title="Let's build something together."
        description="I'm open to full-stack opportunities, internships and freelance work. Feel free to reach out."
      />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <div className="surface-card flex h-full flex-col rounded-3xl p-7 md:p-8">
              <div className="flex items-center gap-2 text-sm text-brand">
                <CircleCheck className="h-4 w-4" />
                {profile.availability}
              </div>
              <p className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-brand" />
                {profile.location} · Open to remote
              </p>

              <ul className="mt-8 space-y-2.5">
                {channels.map((channel) => (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      target={channel.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer noopener"
                      className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-surface-2/50 px-4 py-3.5 transition-all hover:border-brand/50"
                    >
                      <span className="flex items-center gap-3">
                        <channel.icon className="h-4 w-4 text-brand" />
                        <span className="text-sm">
                          <span className="block text-[11px] uppercase tracking-widest text-muted-foreground">
                            {channel.label}
                          </span>
                          {channel.value}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>

              <Magnetic strength={8} className="mt-auto pt-8">
                <a
                  href={profile.resume}
                  download
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-[var(--shadow-brand)]"
                  style={{ background: "var(--gradient-brand)" }}
                >
                  <Download className="h-4 w-4" /> Download Resume
                </a>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              className="surface-card rounded-3xl p-7 md:p-8"
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                const name = String(data.get("name") ?? "");
                const email = String(data.get("email") ?? "");
                const message = String(data.get("message") ?? "");
                setSending(true);
                const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
                const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
                window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
                toast.success("Opening your email client", {
                  description: "Your message is pre-filled and ready to send.",
                });
                setTimeout(() => setSending(false), 900);
              }}
            >
              <h3 className="font-display text-xl font-semibold">Send a message</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Tell me about the role or the product you're building.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <Field label="Name" name="name" placeholder="Your name" />
                <Field label="Email" name="email" type="email" placeholder="you@company.com" />
              </div>
              <div className="mt-4">
                <label
                  htmlFor="message"
                  className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="What are you working on?"
                  className="mt-2 w-full resize-none rounded-xl border border-input bg-surface-2/50 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-brand"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-[var(--shadow-brand)] disabled:opacity-70"
                style={{ background: "var(--gradient-brand)" }}
              >
                {sending ? "Preparing…" : "Send message"}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-input bg-surface-2/50 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-brand"
      />
    </div>
  );
}
