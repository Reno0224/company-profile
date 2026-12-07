import { FaqData } from "@/constant/faq";
import Image from "next/image";
import meet from "../../../../public/images/meet.png";
import { Plus, Minus } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Faq = () => {
  return (
    <section id="faq" className="py-10 lg:py-20">
      <div className="custom-container-2">
        {/* Header */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-82 text-display-sm font-bold text-neutral-25 lg:text-display-xl">
            Need Help? Start Here.
          </h2>
          <p className="max-w-61 text-text-sm font-medium text-neutral-400 lg:text-right lg:text-text-lg">
            Everything you need to know — all in one place.
          </p>
        </div>

        <div className="my-6 h-px w-full bg-neutral-800 lg:my-12" />

        {/* Body */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-18">
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="w-full lg:flex-1"
          >
            {FaqData.map((f, i) => (
              <AccordionItem
                key={f.question}
                value={`item-${i}`}
                className="border-b border-neutral-800 last:border-b"
              >
                <AccordionTrigger className="group items-center gap-4 py-5 text-left text-text-lg font-semibold text-neutral-25 hover:no-underline lg:py-6 lg:text-display-xs [&>svg]:hidden">
                  {f.question}
                  <span className="shrink-0">
                    <Plus className="size-5 group-data-[state=open]:hidden" />
                    <Minus className="hidden size-5 group-data-[state=open]:block" />
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-text-sm text-neutral-400 lg:text-text-xl font-medium">
                  {f.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* CTA card */}
          <div className="flex w-full flex-col gap-6 rounded-4xl bg-primary-300 p-5 lg:max-w-82 lg:shrink-0 lg:p-6">
            <div>
              <h3 className="text-display-sm font-bold text-white lg:text-display-lg">
                Let&apos;s talk it through
              </h3>
              <p className="text-text-sm font-semibold text-white lg:text-text-lg">
                Book a free consultation with our team.
              </p>
            </div>

            <Image
              src={meet}
              width={281}
              height={153}
              alt="meetings"
              className="h-auto w-full rounded-2xl object-cover"
            />

            <button
              type="button"
              className="h-12 cursor-pointer rounded-full bg-white text-text-md font-bold text-black"
            >
              Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
