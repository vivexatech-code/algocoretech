"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 7000;

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();
  const hasPlaceholders = testimonials.some((item) => item.isPlaceholder);

  const goTo = useCallback(
    (next: number) => {
      setDirection(next > index ? 1 : -1);
      setIndex((next + testimonials.length) % testimonials.length);
    },
    [index],
  );

  useEffect(() => {
    if (reduceMotion || testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((current) => (current + 1) % testimonials.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  if (testimonials.length === 0) return null;
  const testimonial = testimonials[index];

  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-10 lg:p-12">
        <Quote className="h-10 w-10 text-accent/25" aria-hidden />

        <div className="relative mt-4 min-h-[10rem] sm:min-h-[8rem]">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={testimonial.id}
              custom={direction}
              initial={reduceMotion ? undefined : { opacity: 0, x: direction * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: direction * -24 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-balance text-lg font-medium leading-relaxed text-foreground sm:text-xl">
                “{testimonial.review}”
              </p>
              <div className="mt-6 flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
                <span className="hidden rounded-md border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-muted-strong sm:inline-flex">
                  {testimonial.service}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2">
            {testimonials.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === index ? "w-6 bg-accent" : "w-1.5 bg-border-strong hover:bg-muted",
                )}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => goTo(index - 1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-strong transition-colors hover:border-accent/40 hover:text-accent"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => goTo(index + 1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-strong transition-colors hover:border-accent/40 hover:text-accent"
            >
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      {hasPlaceholders ? (
        <p className="mt-4 text-center text-xs text-muted">
          Sample testimonials shown for illustration — pending verified client feedback.
        </p>
      ) : null}
    </div>
  );
}
