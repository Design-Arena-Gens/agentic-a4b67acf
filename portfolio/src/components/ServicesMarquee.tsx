"use client";

import { motion, type Variants } from "framer-motion";

type ServicesMarqueeProps = {
  services: {
    title: string;
    description: string;
  }[];
};

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } },
};

export function ServicesMarquee({ services }: ServicesMarqueeProps) {
  return (
    <section className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-10 shadow-xl backdrop-blur-xl">
      <motion.div
        className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between"
        variants={containerVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-sm space-y-4">
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">Capabilities</p>
          <h2 className="text-3xl font-semibold text-white">Shaping sensory-first brand worlds.</h2>
          <p className="text-sm leading-relaxed text-white/70">
            Bespoke art direction, designed to bridge physical and digital moments with cinematic motion and tactile detail.
          </p>
        </div>
        <div className="flex-1 space-y-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              className="rounded-2xl border border-white/5 bg-white/5 p-6 transition hover:border-white/20 hover:bg-white/10"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: idx * 0.08, duration: 0.65, ease: easeOutExpo }}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-white">{service.title}</h3>
                <span className="text-xs uppercase tracking-[0.35em] text-brand-secondary/80">0{idx + 1}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
      <motion.div
        className="mt-10 flex gap-4 text-sm uppercase tracking-[0.4em] text-white/30"
        initial={{ x: 0 }}
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
      >
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className="flex shrink-0 items-center gap-4">
            {services.map((service) => (
              <span key={`${service.title}-${index}`} className="flex items-center gap-4">
                {service.title}
                <span className="h-px w-20 bg-white/20" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </section>
  );
}

export default ServicesMarquee;
