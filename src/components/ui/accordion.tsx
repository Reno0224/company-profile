"use client"

import * as React from "react"
import { cn } from "cn"
import { Accordion as AccordionPrimitive } from "radix-ui"
import { ChevronDownIcon, Plus, Minus } from "lucide-react"

function Accordion({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col", className)}
      {...props}
    />
  )
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("not-last:border-b", className)}
      {...props}
    />
  )
}

type TriggerProps = React.ComponentProps<typeof AccordionPrimitive.Trigger> & {
  icon?: "chevron" | "plus-minus"
}

function AccordionTrigger({
  className,
  children,
  icon = "chevron",
  ...props
}: TriggerProps) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group flex flex-1 items-center justify-between gap-4 text-left outline-none transition-all disabled:pointer-events-none disabled:opacity-50",
          className
        )}
        {...props}
      >
        {children}

        {icon === "chevron" ? (
          <ChevronDownIcon className="pointer-events-none size-5 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
        ) : (
          <>
            <Plus className="pointer-events-none size-5 shrink-0 group-data-[state=open]:hidden" />
            <Minus className="pointer-events-none hidden size-5 shrink-0 group-data-[state=open]:block" />
          </>
        )}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden text-sm data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up"
      {...props}
    >
      <div className={cn("pt-0 pb-2.5", className)}>{children}</div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }