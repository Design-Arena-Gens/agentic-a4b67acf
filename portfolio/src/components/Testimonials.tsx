"use client";

import { motion } from "framer-motion";
import { useState } from "react";

type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

type TestimonialsProps = {
  testimonials: Testimonial[];
};

export function Testimonials({ testimonials }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const easeOutExpo = [0.22, 1, 0.36, 1] as const;

  return (
    <section className="space-y-8 rounded-3xl border border-white/10 bg-gradient-to-br from-brand-primary/20 via-brand-dark to-brand-dark px-8 py-12 shadow-2xl backdrop-blur-xl md:px-12">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h2 className="text-3xl font-semibold text-white">Trusted by future-facing brands</h2>
        <div className="flex gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 w-9 rounded-full transition ${
                index === activeIndex ? "bg-white" : "bg-white/30 hover:bg-white/60"
              }`}
              aria-label={`View testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="relative min-h-[160px]">
        {testimonials.map((testimonial, index) => (
          <motion.blockquote
            key={testimonial.quote}
            className={`absolute inset-0 flex flex-col justify-between text-lg leading-relaxed text-white/90 ${
              index === activeIndex ? "pointer-events-auto" : "pointer-events-none"
            }`}
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: index === activeIndex ? 1 : 0,
              y: index === activeIndex ? 0 : 10,
            }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            <p className="text-2xl font-light leading-snug text-white md:text-3xl">&ldquo;{testimonial.quote}&rdquo;</p>
            <footer className="mt-6 text-sm uppercase tracking-[0.35em] text-white/70">
              {testimonial.author} — {testimonial.role}
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
