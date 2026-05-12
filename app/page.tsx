import Link from "next/link";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { PackageCard } from "@/components/cards/package-card";
import { ServiceCard } from "@/components/cards/service-card";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { GalleryGrid } from "@/components/gallery-grid";
import {
  heroBadges,
  packages,
  processSteps,
  services,
  stats,
  testimonials,
} from "@/lib/site-data";

export default function Home() {
  const featuredPackages = packages.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-gold-radial">
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/80 to-transparent" />
        <div className="luxury-container grid min-h-[calc(100vh-5rem)] items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr]">
          <FadeIn>
            <div className="flex flex-wrap gap-3">
              {heroBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-champagne/30 bg-white/65 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-taupe"
                >
                  {badge}
                </span>
              ))}
            </div>
            <h1 className="mt-8 font-display text-5xl leading-[0.98] text-charcoal sm:text-7xl lg:text-8xl">
              Designed events with a romantic luxury finish.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-taupe">
              Alamode Event creates elevated decor and planning experiences for
              weddings, birthdays, graduations, and proposals in Tampa, FL and
              surrounding areas.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/contact">Get a Custom Quote</ButtonLink>
              <ButtonLink href="/packages" variant="secondary">
                View Packages
              </ButtonLink>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="relative">
            <div className="absolute -left-8 top-10 hidden rounded-full bg-blush px-5 py-3 text-sm font-semibold text-charcoal shadow-luxury md:flex">
              <Sparkles className="mr-2 text-champagne" size={18} /> Tampa Bay luxury styling
            </div>
            <div className="relative overflow-hidden rounded-[3rem] bg-charcoal p-4 shadow-luxury">
              <div className="rounded-[2.4rem] border border-white/15 bg-[linear-gradient(135deg,rgba(255,255,255,0.18),rgba(216,181,109,0.2)),url('https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1300&q=80')] bg-cover bg-center p-6">
                <div className="flex min-h-[560px] flex-col justify-end rounded-[2rem] bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent p-7 text-ivory">
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-champagne">
                    Signature Experience
                  </p>
                  <h2 className="mt-3 font-display text-4xl">
                    From first concept to final candlelight.
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-7 text-ivory/75">
                    Cohesive design, polished installs, and calm planning for
                    milestone celebrations that feel deeply personal.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding">
        <div className="luxury-container">
          <div className="grid gap-5 md:grid-cols-3">
            {stats.map((stat) => (
              <FadeIn key={stat.label}>
                <div className="rounded-[2rem] border border-champagne/20 bg-white/70 p-8 text-center shadow-luxury">
                  <p className="font-display text-5xl text-charcoal">{stat.value}</p>
                  <p className="mt-3 text-sm uppercase tracking-[0.22em] text-taupe">
                    {stat.label}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="luxury-container">
          <FadeIn>
            <SectionHeading
              eyebrow="Services"
              title="Decor and planning for life’s most photographed moments."
              description="Choose a focused service or build a layered event design with decor, planning support, and premium vendor coordination."
            />
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <FadeIn key={service.title} delay={index * 0.06}>
                <ServiceCard {...service} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-charcoal text-ivory">
        <div className="luxury-container">
          <FadeIn>
            <SectionHeading
              eyebrow="Featured Packages"
              title="Start with a package, then make it yours."
              description="Wedding packages are designed as clear starting points, with custom enhancements available for birthdays, graduations, and proposals."
            />
          </FadeIn>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featuredPackages.map((pkg, index) => (
              <FadeIn key={`${pkg.category}-${pkg.name}`} delay={index * 0.08}>
                <PackageCard {...pkg} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="luxury-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <FadeIn>
              <SectionHeading
                align="left"
                eyebrow="Gallery"
                title="A refined visual mood for your celebration."
                description="Explore soft blush palettes, champagne accents, floral moments, and modern statement decor."
              />
            </FadeIn>
            <ButtonLink href="/gallery" variant="secondary">
              See Full Gallery
            </ButtonLink>
          </div>
          <div className="mt-12">
            <GalleryGrid limit={3} />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white/55">
        <div className="luxury-container">
          <FadeIn>
            <SectionHeading
              eyebrow="How It Works"
              title="A simple process with a polished result."
              description="From inquiry to installation, each step is structured to keep the experience clear, creative, and calm."
            />
          </FadeIn>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <FadeIn key={step.title} delay={index * 0.06}>
                <div className="h-full rounded-[2rem] border border-champagne/20 bg-ivory p-7 shadow-luxury">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-charcoal font-display text-xl text-champagne">
                    {index + 1}
                  </span>
                  <h3 className="mt-6 font-display text-2xl text-charcoal">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-taupe">{step.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="luxury-container">
          <FadeIn>
            <SectionHeading
              eyebrow="Testimonials"
              title="Celebrations remembered for the feeling."
            />
          </FadeIn>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <FadeIn key={testimonial.name} delay={index * 0.08}>
                <figure className="h-full rounded-[2rem] border border-champagne/20 bg-white/75 p-8 shadow-luxury">
                  <blockquote className="font-display text-2xl leading-9 text-charcoal">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-7 text-sm font-semibold text-taupe">
                    {testimonial.name} · {testimonial.event}
                  </figcaption>
                </figure>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="luxury-container">
          <FadeIn>
            <div className="overflow-hidden rounded-[3rem] bg-charcoal p-8 text-ivory shadow-luxury sm:p-12 lg:p-16">
              <div className="grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-center">
                <div>
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-champagne">
                    <MapPin size={16} /> Tampa, FL and surrounding areas
                  </p>
                  <h2 className="mt-5 max-w-3xl font-display text-4xl leading-tight sm:text-6xl">
                    Ready to create an event that feels unmistakably yours?
                  </h2>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-champagne px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-charcoal transition hover:-translate-y-0.5 hover:bg-ivory"
                >
                  Start Planning <ArrowRight className="ml-2" size={18} />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
