"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { processSteps } from "@/data/process";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function ProcessTimeline() {
  const [active, setActive] = useState(0);
  const progress = (active / (processSteps.length - 1)) * 100;
  const activeStep = processSteps[active];

  return (
    <section className="section-pad bg-surface-muted/60">
      <Container wide>
        <Reveal>
          <SectionHeading
            eyebrow="Our Process"
            title="From Idea to Growth"
            description="A structured, transparent process that carries your project from first conversation to ongoing improvement."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-14">
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute left-0 right-0 top-5 h-0.5 bg-border" aria-hidden />
                <motion.div
                  className="absolute left-0 top-5 h-0.5 bg-accent"
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden
                />
                <div className="relative grid grid-cols-8 gap-2">
                  {processSteps.map((step, index) => {
                    const isActive = index === active;
                    const isDone = index < active;
                    return (
                      <button
                        key={step.number}
                        type="button"
                        onClick={() => setActive(index)}
                        className="group flex flex-col items-center gap-3 text-center"
                        aria-pressed={isActive}
                      >
                        <span
                          className={cn(
                            "flex h-10 w-10 items-center justify-center rounded-full border-2 font-display text-sm font-bold transition-all duration-300",
                            isActive
                              ? "border-accent bg-accent text-accent-foreground shadow-[0_10px_24px_rgb(15_118_110_/_0.3)]"
                              : isDone
                                ? "border-accent bg-accent-soft text-accent"
                                : "border-border bg-surface text-muted group-hover:border-border-strong group-hover:text-foreground",
                          )}
                        >
                          {step.number}
                        </span>
                        <span
                          className={cn(
                            "text-xs font-semibold transition-colors duration-200",
                            isActive ? "text-foreground" : "text-muted group-hover:text-foreground",
                          )}
                        >
                          {step.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="scrollbar-none -mx-6 flex gap-3 overflow-x-auto px-6 pb-2 lg:hidden">
              {processSteps.map((step, index) => {
                const isActive = index === active;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActive(index)}
                    className={cn(
                      "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200",
                      isActive
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border bg-surface text-muted-strong",
                    )}
                  >
                    <span className="font-display">{step.number}</span>
                    {step.title}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activeStep.number}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 max-w-2xl rounded-2xl border border-border bg-surface p-7 sm:p-8"
            >
              <p className="eyebrow mb-2">Step {activeStep.number}</p>
              <h3 className="text-2xl font-bold text-foreground">{activeStep.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {activeStep.description}
              </p>
            </motion.div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
