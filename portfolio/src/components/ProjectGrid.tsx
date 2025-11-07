"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import type { Project } from "@/lib/portfolio";

type ProjectGridProps = {
  projects: Project[];
};

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const cardVariants: Variants = {
  initial: { opacity: 0, y: 40 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.08, duration: 0.6, ease: easeOutExpo },
  }),
};

export function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {projects.map((project, index) => (
        <motion.article
          key={project.title}
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-xl transition hover:border-white/20 hover:shadow-2xl hover:shadow-brand-primary/25"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.35 }}
          variants={cardVariants}
          custom={index}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/20 via-transparent to-brand-secondary/20 opacity-0 transition duration-500 group-hover:opacity-60" />
          <div className="relative space-y-6">
            <div className="overflow-hidden rounded-2xl">
              <Image
                src={project.image}
                alt={project.title}
                width={800}
                height={600}
                className="h-52 w-full object-cover transition duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">{project.year}</p>
              <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
              <p className="text-sm font-medium uppercase tracking-widest text-brand-secondary/80">{project.tagline}</p>
              <p className="text-sm leading-relaxed text-white/70">{project.description}</p>
            </div>
            <ul className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.25em] text-white/60">
              {project.disciplines.map((discipline) => (
                <li
                  key={discipline}
                  className="rounded-full border border-white/10 px-3 py-1 transition group-hover:border-white/30 group-hover:text-white"
                >
                  {discipline}
                </li>
              ))}
            </ul>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

export default ProjectGrid;
