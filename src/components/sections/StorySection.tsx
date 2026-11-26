"use client";

import { useState } from "react";
import { usePortfolio } from "@/components/site/PortfolioShell";
import { PaperReveal } from "@/components/interactive/CraftPrimitives";
import { PolaroidWash3D } from "@/components/interactive/PolaroidWash3D";
import { cn } from "@/lib/utils";

type TabId = "education" | "experience" | "ethos";

export function StorySection() {
  const { dictionary } = usePortfolio();
  const copy = dictionary.story;
  const [tab, setTab] = useState<TabId>("education");

  return (
    <section id="story" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-28 md:py-40">
      <PaperReveal>
        <p className="font-hand text-xl font-bold" style={{ color: "var(--vermilion)" }}>{copy.pageNote}</p>
        <h2 className="mt-1 font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {copy.titlePre} <span className="italic font-semibold" style={{ color: "var(--cobalt)" }}>{copy.titleAccent}</span>
        </h2>
      </PaperReveal>

      <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
        <PaperReveal delay={60} className="lg:col-span-5"><PolaroidWash3D /></PaperReveal>
        <PaperReveal delay={130} className="space-y-7 lg:col-span-7">
          <div className="space-y-4">
            <p className="font-serif text-xl font-semibold leading-snug sm:text-2xl">{copy.bioLead}</p>
            <p className="text-sm leading-relaxed sm:text-base" style={{ color: "var(--graphite)" }}>{copy.bioBody}</p>
          </div>

          <div>
            <div className="flex flex-wrap items-end gap-1.5 pl-6">
              {copy.tabs.map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id as TabId)}
                    className="relative min-h-12 rounded-t-xl border-2 border-b-0 px-4 py-2.5 text-xs font-bold sm:px-5 sm:text-sm"
                    style={{ borderColor: "var(--ink)", backgroundColor: active ? "var(--card-bg)" : "var(--paper-alt)", color: active ? item.color : "var(--graphite)", transform: active ? "translateY(2px)" : "translateY(0)" }}
                    aria-pressed={active}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="sketch-card relative z-10 bg-[var(--card-bg)] p-5 sm:p-7 sm:pl-11">
              {tab === "education" && (
                <div className="space-y-4">
                  {copy.education.map((item) => (
                    <article key={item.title} className="rounded-xl border-2 border-dashed p-4" style={{ backgroundColor: "var(--paper-alt)", borderColor: "var(--border-soft)" }}>
                      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full px-2.5 py-0.5 text-[11px] font-bold" style={{ backgroundColor: "var(--ochre-soft)" }}>{item.tag}</span>
                        <span className="font-hand text-base font-bold" style={{ color: "var(--vermilion)" }}>✎ {item.margin}</span>
                      </div>
                      <h3 className="font-serif text-xl font-bold">{item.title}</h3>
                      <p className="mt-0.5 text-xs font-bold" style={{ color: "var(--cobalt)" }}>{item.sub}</p>
                      <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--graphite)" }}>{item.desc}</p>
                    </article>
                  ))}
                </div>
              )}

              {tab === "experience" && (
                <div className="space-y-4">
                  {copy.experience.map((item) => (
                    <article key={item.title} className="rounded-xl border-2 border-dashed p-4" style={{ backgroundColor: "var(--paper-alt)", borderColor: "var(--border-soft)" }}>
                      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full px-2.5 py-0.5 text-[11px] font-bold" style={{ backgroundColor: "var(--cobalt-soft)", color: "var(--cobalt)" }}>{item.tag}</span>
                        <span className="font-hand text-base font-bold" style={{ color: "var(--vermilion)" }}>✦ {item.margin}</span>
                      </div>
                      <h3 className="font-serif text-lg font-bold sm:text-xl">{item.title}</h3>
                      <p className="mt-0.5 text-xs font-semibold" style={{ color: "var(--graphite)" }}>{item.sub}</p>
                      <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--graphite)" }}>{item.desc}</p>
                    </article>
                  ))}
                </div>
              )}

              {tab === "ethos" && (
                <div className="grid gap-4 sm:grid-cols-3">
                  {copy.ethos.map((item) => (
                    <article key={item.num} className={cn("rounded-xl border-2 p-4")} style={{ backgroundColor: "var(--paper-alt)", borderColor: "var(--ink)" }}>
                      <span className="font-hand text-3xl font-bold" style={{ color: "var(--vermilion)" }}>{item.num}.</span>
                      <h3 className="mt-2 font-serif text-lg font-bold">{item.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--graphite)" }}>{item.desc}</p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </PaperReveal>
      </div>
    </section>
  );
}
