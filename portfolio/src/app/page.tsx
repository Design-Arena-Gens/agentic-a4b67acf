import Link from "next/link";
import { ArrowUpRight, Mail, Sparkles, ArrowRight } from "lucide-react";
import { projects, services, testimonials, socialLinks } from "@/lib/portfolio";
import { ProjectGrid } from "@/components/ProjectGrid";
import { ServicesMarquee } from "@/components/ServicesMarquee";
import { Testimonials } from "@/components/Testimonials";
import { HeroCanvas } from "@/components/HeroCanvas";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden pb-24">
      <div className="pointer-events-none absolute inset-0 gradient-bg opacity-80 blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black via-black/10 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col gap-20 px-5 py-12 sm:px-8 md:gap-24 md:py-16 lg:px-10">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.4em] text-white/60 backdrop-blur-xl">
            <Sparkles className="h-4 w-4 text-brand-secondary" />
            Aurora Studio
          </div>
          <nav className="hidden items-center gap-6 text-xs uppercase tracking-[0.3em] text-white/60 md:flex">
            {["Work", "Expertise", "Voice", "Connect"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-white">
                {item}
              </a>
            ))}
          </nav>
          <Link
            href="#connect"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-5 py-2 text-xs uppercase tracking-[0.3em] text-white transition hover:border-white/30 hover:bg-white/20"
          >
            <Mail className="h-4 w-4" />
            Contact
          </Link>
        </header>

        <section id="work" className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div className="space-y-8">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60">Digital Art Director</p>
            <h1 className="text-4xl font-light leading-tight text-white sm:text-5xl lg:text-6xl">
              Aurora creates immersive <span className="text-transparent bg-gradient-to-r from-brand-secondary via-white to-brand-primary bg-clip-text">visual universes</span> that unfold across motion, brand, and space.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-white/70">
              Designing future-facing experiences for global brands and cultural institutions, blending cinematic storytelling with realtime technology. Every project is crafted as a living, breathing moment of wonder.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="#portfolio"
                className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand-dark shadow-glow transition hover:bg-brand-secondary hover:text-white"
              >
                View Portfolio
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="#voice"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs uppercase tracking-[0.3em] text-white transition hover:border-white hover:bg-white/10"
              >
                Studio Voice
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.35em] text-white/40">
              <span>Experiential</span>
              <span>Motion</span>
              <span>Brand Systems</span>
              <span>Creative Tech</span>
            </div>
          </div>
          <HeroCanvas />
        </section>

        <section id="portfolio" className="space-y-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">Selected Work</p>
              <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">Spatial stories & motion-led brands</h2>
            </div>
            <div className="flex gap-3 text-xs uppercase tracking-[0.3em] text-white/50">
              <span className="rounded-full border border-white/20 px-4 py-2">2022 — 2024</span>
              <span className="rounded-full border border-white/20 px-4 py-2">Global / Remote</span>
            </div>
          </div>
          <ProjectGrid projects={projects} />
        </section>

        <section id="expertise">
          <ServicesMarquee services={services} />
        </section>

        <section id="voice" className="grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-10 shadow-xl backdrop-blur-xl md:grid-cols-[1.1fr_0.9fr] md:p-12">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60">Process</p>
            <h2 className="text-3xl font-semibold text-white">Where poetic direction meets technical precision.</h2>
            <p className="text-sm leading-relaxed text-white/70">
              We choreograph each project as an immersive narrative arc—grounded in research, amplified with realtime design, and delivered with production-ready clarity across every moment of a brand ecosystem.
            </p>
            <ul className="space-y-3 text-sm leading-relaxed text-white/70">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-secondary" />
                Concept lab sessions and mood explorations to unlock tone, palette, and emotional resonance.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-primary" />
                3D prototypes, motion boards, and shader explorations that validate storytelling in realtime.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-sky-400" />
                Production-ready toolkits spanning brand guidelines, technical specs, and environmental scenography.
              </li>
            </ul>
          </div>
          <div className="space-y-8 rounded-2xl border border-white/5 bg-black/40 p-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white">Awards & Features</h3>
              <ul className="space-y-3 text-sm uppercase tracking-[0.35em] text-white/60">
                <li className="flex justify-between text-white/80">
                  AIGA Eye on Design
                  <span className="text-white/40">2024</span>
                </li>
                <li className="flex justify-between text-white/80">
                  Motion Awards
                  <span className="text-white/40">2023</span>
                </li>
                <li className="flex justify-between text-white/80">
                  Cannes Future Lions
                  <span className="text-white/40">2022</span>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white">Speaking</h3>
              <p className="text-sm text-white/70">
                Keynotes and workshops on crafting hybrid realities, designing for sensory memory, and speculative brand futures.
              </p>
            </div>
          </div>
        </section>

        <section id="voice-testimonials">
          <Testimonials testimonials={testimonials} />
        </section>

        <section id="connect" className="rounded-3xl border border-white/10 bg-gradient-to-r from-brand-primary/40 via-brand-secondary/30 to-indigo-700/40 p-10 shadow-2xl backdrop-blur-3xl md:p-14">
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.4em] text-white/70">Collaborate</p>
              <h2 className="text-3xl font-semibold text-white md:text-4xl">
                Let&apos;s choreograph your next sensory experience.
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-white/80">
                From immersive installations to launch films and reactive brand worlds—we design bold futures for teams who dare to imagine more.
              </p>
              <Link
                href="mailto:aurora@studiolumen.com"
                className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand-dark transition hover:bg-brand-secondary hover:text-white"
              >
                aurora@studiolumen.com
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="space-y-4 rounded-2xl border border-white/10 bg-black/20 p-8 text-sm leading-relaxed text-white/80">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/60">Studios Collaborated With</p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs uppercase tracking-[0.35em] text-white/80">
                  <span className="rounded-full border border-white/25 px-4 py-2">FutureForm</span>
                  <span className="rounded-full border border-white/25 px-4 py-2">Chromatix</span>
                  <span className="rounded-full border border-white/25 px-4 py-2">Nova Labs</span>
                  <span className="rounded-full border border-white/25 px-4 py-2">Prismatic</span>
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/60">Connect</p>
                <div className="mt-3 flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-white/70">
                  {socialLinks.map((link) => (
                    <Link key={link.label} href={link.href} className="transition hover:text-white" target="_blank">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
