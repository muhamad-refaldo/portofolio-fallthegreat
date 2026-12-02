"use client";

import { useState, type FormEvent } from "react";
import { usePortfolio } from "@/components/site/PortfolioShell";
import { site } from "@/data/site";
import { PaperReveal, WaxSealBadge } from "@/components/interactive/CraftPrimitives";
import { AirmailCard3D } from "@/components/interactive/AirmailCard3D";
import { ContactBackdrop } from "@/components/sections/contact/ContactBackdrop";

export function PostcardSection() {
  const { dictionary, lang } = usePortfolio();
  const copy = dictionary.postcard;
  const [seal, setSeal] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [phase, setPhase] = useState<"idle" | "preparing" | "opened">("idle");
  const [error, setError] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !email || !message) {
      setError(lang === "id" ? "Lengkapi nama, email, dan pesan." : "Please fill in name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(lang === "id" ? "Format email tidak valid." : "Enter a valid email address.");
      return;
    }
    setError("");
    setPhase("preparing");
    const subject = encodeURIComponent(`${copy.seals[seal]} — ${name}`);
    const body = encodeURIComponent(`${copy.letterSalutation}\n\n${message}\n\n— ${name}\n${email}`);
    const href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    window.setTimeout(() => {
      window.location.href = href;
      setPhase("opened");
    }, 620);
  };

  return (
    <section id="postcard" className="relative mx-auto max-w-6xl scroll-mt-24 overflow-hidden px-5 py-28 md:py-40">
      <ContactBackdrop />
      <div className="relative z-10">
      <PaperReveal>
        <h2 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {copy.titlePre} <span className="italic" style={{ color: "var(--cobalt)" }}>{copy.titleAccent}</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--graphite)" }}>{copy.subtitle}</p>
      </PaperReveal>

      <div className="mt-12 grid items-start gap-12 lg:grid-cols-2">
        <PaperReveal><AirmailCard3D /></PaperReveal>

        <PaperReveal delay={100}>
          <form onSubmit={submit} className="sketch-card space-y-5 bg-[var(--card-bg)] p-5 sm:p-7">
            <div className="flex items-center justify-between border-b-2 border-dashed pb-4" style={{ borderColor: "var(--border-soft)" }}>
              <div>
                <p className="font-hand text-lg font-bold" style={{ color: "var(--vermilion)" }}>{copy.letterDateLabel}</p>
                <p className="font-serif text-xl font-bold">{copy.letterSalutation}</p>
              </div>
              <WaxSealBadge text="✦" />
            </div>

            <fieldset>
              <legend className="mb-2 font-hand text-lg font-bold">{copy.sealPickerLabel}</legend>
              <div className="flex flex-wrap gap-2">
                {copy.seals.map((item, index) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSeal(index)}
                    className="sketch-btn min-h-11 px-3 py-2 text-xs font-bold sm:text-sm"
                    style={{ backgroundColor: seal === index ? "var(--vermilion)" : "var(--card-bg)", color: seal === index ? "#FAF6EE" : "var(--ink)" }}
                    aria-pressed={seal === index}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="postcard-name" className="font-hand text-lg font-bold">{copy.nameLabel}</label>
              <input id="postcard-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder={copy.namePh} className="ruled-input min-h-12 w-full px-1 py-2 text-sm" />
            </div>
            <div>
              <label htmlFor="postcard-email" className="font-hand text-lg font-bold">{copy.emailLabel}</label>
              <input id="postcard-email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder={copy.emailPh} className="ruled-input min-h-12 w-full px-1 py-2 text-sm" />
            </div>
            <div>
              <label htmlFor="postcard-message" className="font-hand text-lg font-bold">{copy.msgLabel}</label>
              <textarea id="postcard-message" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder={copy.msgPh} rows={5} className="ruled-input w-full resize-y px-1 py-2 text-sm" />
            </div>

            {error && <p role="alert" className="font-hand text-lg font-bold" style={{ color: "var(--vermilion)" }}>✎ {error}</p>}

            <button type="submit" disabled={phase === "preparing"} className="sketch-btn min-h-12 w-full px-5 py-3 text-sm font-bold disabled:opacity-60" style={{ backgroundColor: "var(--vermilion)", color: "#FAF6EE" }}>
              {phase === "preparing" ? copy.sendingBtn : copy.submitBtn}
            </button>

            {phase === "opened" && (
              <div className="rounded-xl border-2 border-dashed p-4" style={{ borderColor: "var(--vermilion)", backgroundColor: "var(--ochre-soft)" }} role="status">
                <p className="font-serif text-lg font-bold">{copy.openedTitle}</p>
                <p className="mt-1 text-sm">{copy.openedBody}</p>
                <button type="button" onClick={() => { setPhase("idle"); setForm({ name: "", email: "", message: "" }); }} className="mt-3 font-hand text-lg font-bold underline">{copy.writeAnother}</button>
              </div>
            )}
          </form>
        </PaperReveal>
      </div>

      <footer className="mt-20 flex flex-col items-center justify-between gap-3 border-t-2 border-dashed pt-6 text-center sm:flex-row sm:text-left" style={{ borderColor: "var(--border-soft)", color: "var(--graphite)" }}>
        <p className="text-xs sm:text-sm">{copy.colophon} · v{site.version}</p>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="font-hand text-lg font-bold underline">{copy.backTop.replace(" ↑", "")}</button>
      </footer>
      </div>
    </section>
  );
}
