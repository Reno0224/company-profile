"use client";

import { IndustryData } from "@/constant/industry";
import { useState, useRef, KeyboardEvent } from "react";
import Image from "next/image";

export const Industry = () => {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight")
      next = (active + 1) % IndustryData.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft")
      next = (active - 1 + IndustryData.length) % IndustryData.length;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  const current = IndustryData[active];

  return (
    <section className="py-10 lg:py-20">
      <div className="custom-container">
        <div className="text-start">
          <h2 className="font-bold text-display-md lg:text-display-xl text-neutral-25">
            Built for Your Industry
          </h2>
          <p className="font-medium text-text-sm lg:text-text-lg mt-3 text-neutral-400">
            We’ve helped companies across industries launch smarter, faster, and
            more securely.
          </p>
        </div>

        <div className="mt-8 lg:mt-14 grid gap-6 lg:grid-cols-[200px_1fr] lg:gap-12">
          {/* Tab list */}
          <div
            role="tablist"
            aria-label="Industri"
            onKeyDown={handleKeyDown}
            className="flex flex-col gap-3.5"
          >
            {IndustryData.map((item, i) => (
              <button
                key={item.name}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active === i}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                className={`text-start text-text-md lg:text-text-sm font-semibold transition-colors
                  border-l-4 pl-3 py-0.5 lg:border-l-2
                  focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-200
                  ${
                    active === i
                      ? "text-neutral-25 border-primary-200"
                      : "text-neutral-500 border-neutral-600"
                  }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Panel */}
          <div key={active} role="tabpanel" className="animate-fade-in">
            <p className="text-text-sm lg:text-text-md text-neutral-200 leading-relaxed max-w-[60ch]">
              {current.description}
            </p>

            {/* WAJIB: relative + tinggi (aspect ratio) agar <Image fill> terlihat */}
            <div className="relative mt-6 aspect-video w-full lg:w-[clamp(22.56rem,69.54vw,52.5rem)] overflow-hidden rounded-2xl bg-neutral-900">
              <Image
                src={current.images}
                alt={current.name}
                fill
                sizes="(max-width: 1024px) 100vw, 840px"
                className="object-cover"
                priority={active === 0}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
