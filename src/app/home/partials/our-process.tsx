"use client";

import { Accordion as AccordionPrimitive } from "radix-ui";
import { ChevronUp } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";
import { processSteps } from "@/constant/process-steps";

export const OurProcess = () => {
  return (
    <section className="py-20">
      <div className="text-center">
        <h2 className="text-4xl font-semibold">Our Process</h2>
        <p className="mt-4 text-white/60">
          Clear steps. Smart execution. Results you can count on.
        </p>
      </div>

      <div className="custom-container relative mt-16">
        <div className="relative">
          {/* Garis vertikal */}
          <div className="absolute bottom-6 top-7 left-5 w-px -translate-x-1/2 bg-neutral-800 md:left-1/2" />

          <Accordion type="single" collapsible className="flex flex-col gap-4">
            {processSteps.map((step, i) => {
              const isLeft = i % 2 === 0;

              return (
                <div
                  key={step.title}
                  className="grid grid-cols-[auto_1fr] items-start gap-x-4 md:grid-cols-[1fr_auto_1fr] md:gap-x-10"
                >
                  {/* Nomor */}
                  <div className="relative z-10 col-start-1 row-start-1 flex size-10 items-center justify-center rounded-full bg-primary-200 text-sm font-semibold text-white md:col-start-2 md:mt-7">
                    {i + 1}
                  </div>

                  {/* Kartu */}
                  <AccordionItem
                    value={`step-${i}`}
                    className={`col-start-2 row-start-1 rounded-xl border border-neutral-900 bg-neutral-950 last:border-b ${
                      isLeft ? "md:col-start-1" : "md:col-start-3"
                    }`}
                  >
                    <AccordionPrimitive.Header className="flex">
                      <AccordionPrimitive.Trigger className="group flex flex-1 items-start justify-between gap-4 p-5 text-left outline-none">
                        <div>
                          <h3 className="text-lg font-semibold">
                            {step.title}
                          </h3>
                        </div>
                        <ChevronUp className="mt-1 size-5 shrink-0 transition-transform duration-300 group-data-[state=closed]:rotate-180" />
                      </AccordionPrimitive.Trigger>
                    </AccordionPrimitive.Header>

                    <AccordionContent className="px-5 text-white/70">
                      {step.subtitle}
                    </AccordionContent>
                  </AccordionItem>
                </div>
              );
            })}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
