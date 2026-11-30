"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Dictionary } from "@/data/dictionary";

type Entry = Dictionary["story"]["education"][number] | Dictionary["story"]["experience"][number];

const sketchIcons: Record<string, string> = {
  motor: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M5 17h14 M7 17a5 5 0 0 1 10 0 M9 9l2-4h2",
  store: "M4 10h16 M6 10v9h12v-9 M4 10l2-5h12l2 5 M10 19v-5h4v5",
  wajan: "M5 13c0 4 3 6 7 6s7-2 7-6H5Z M4 13h16 M9 7c0-1 1-1 1-2 M14 7c0-1 1-1 1-2",
};

function SketchIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={sketchIcons[name] ?? sketchIcons.store} />
    </svg>
  );
}

function TimelineRow({
  entry,
  index,
  active,
  onActivate,
}: {
  entry: Entry;
  index: number;
  active: boolean;
  onActivate: () => void;
}) {
  const logo = "logo" in entry ? entry.logo : undefined;
  const icon = "icon" in entry ? entry.icon : undefined;
  return (
    <li className="story-timeline-row relative pl-11" data-active={active ? "true" : "false"}>
      <span className="absolute left-0 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 font-hand text-sm font-bold" style={{ backgroundColor: active ? "var(--ochre)" : "var(--card-bg)", borderColor: "var(--ink)", color: "var(--ink)" }} aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <button
        type="button"
        onClick={onActivate}
        onMouseEnter={onActivate}
        onFocus={onActivate}
        className="story-timeline-item w-full rounded-xl border-2 p-3.5 text-left sm:p-4"
        style={{
          borderColor: active ? "var(--ink)" : "var(--border-soft)",
          backgroundColor: "var(--card-bg)",
          opacity: active ? 1 : 0.5,
        }}
        aria-pressed={active}
      >
        <span className="flex items-start gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border-2 border-dashed p-1.5" style={{ borderColor: "var(--border-soft)", backgroundColor: "var(--paper-alt)", color: "var(--cobalt)" }}>
            {logo ? (
              <Image src={logo} alt="" width={48} height={48} className="h-full w-full object-contain object-center" />
            ) : (
              <SketchIcon name={icon ?? "store"} />
            )}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-serif text-base font-bold leading-snug sm:text-lg">{entry.title}</span>
            <span className="mt-0.5 block text-xs font-semibold" style={{ color: "var(--graphite)" }}>{entry.sub}</span>
            <span className="mt-2 inline-flex rounded-full px-2 py-0.5 font-hand text-sm font-bold" style={{ backgroundColor: "var(--ochre-soft)", color: "var(--ink)" }}>{entry.years}</span>
          </span>
        </span>
      </button>
    </li>
  );
}

export function TimelineAct({ copy }: { copy: Dictionary["story"] }) {
  const [educationIndex, setEducationIndex] = useState(0);
  const [experienceIndex, setExperienceIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const onScroll = () => {
    const node = scrollRef.current;
    if (!node) return;
    const middle = node.scrollTop + node.clientHeight / 2;
    const rows = node.querySelectorAll<HTMLElement>(".story-timeline-row");
    let closest = 0;
    let distance = 46;
    rows.forEach((row, index) => {
      const rowMiddle = row.offsetTop + row.offsetHeight / 2;
      const next = Math.abs(rowMiddle - middle);
      if (next < distance) {
        distance = next;
        closest = index;
      }
    });
    setExperienceIndex(closest);
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14 lg:items-start">
      <div>
        <h3 className="font-hand text-2xl font-bold" style={{ color: "var(--cobalt)" }}>{copy.actTwo.education}</h3>
        <ol className="story-timeline mt-5 space-y-4">
          {copy.education.map((entry, index) => (
            <TimelineRow key={entry.title} entry={entry} index={index} active={educationIndex === index} onActivate={() => setEducationIndex(index)} />
          ))}
        </ol>
      </div>
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-hand text-2xl font-bold" style={{ color: "var(--vermilion)" }}>{copy.actTwo.experience}</h3>
          <p className="font-hand text-base" style={{ color: "var(--graphite)" }}>{copy.actTwo.experienceHint}</p>
        </div>
        <div
          ref={scrollRef}
          className="story-timeline-scroll mt-5 max-h-[360px] overflow-y-auto overflow-x-hidden overscroll-contain pr-2 sm:max-h-[390px]"
          onScroll={onScroll}
          tabIndex={0}
          aria-label={copy.actTwo.experience}
        >
          <ol className="story-timeline space-y-3 pb-4">
            {copy.experience.map((entry, index) => (
              <TimelineRow key={entry.title} entry={entry} index={index} active={experienceIndex === index} onActivate={() => setExperienceIndex(index)} />
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
