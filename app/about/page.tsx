import { FadeIn } from "@/components/motion/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { brandPillars, serviceAreas } from "@/lib/site-data";

export const metadata = {
  title: "About | Alamode Event",
  description: "Learn about Alamode Event's luxury decor and planning approach in Tampa Bay.",
};

export default function AboutPage() {
  return (
    <>
      <section className="section-padding bg-gold-radial">
        <div className="luxury-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <FadeIn>
            <p className="text-xs font-bold uppercase tracking-[0.32em] text-champagne">
              About Alamode Event
            </p>
            <h1 className="mt-5 font-display text-5xl leading-tight text-charcoal sm:text-7xl">
              Luxury decor shaped around your story.
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="rounded-[2.5rem] border border-champagne/20 bg-white/75 p-8 shadow-luxury sm:p-10">
              <p className="text-lg leading-9 text-taupe">
                Alamode Event designs elevated celebrations for clients who want
                more than decor rentals. We help define the mood, palette, flow,
                and visual story so every guest-facing moment feels intentional.
              </p>
              <p className="mt-5 text-lg leading-9 text-taupe">
                Based in Tampa, we serve weddings, birthdays, graduations, and
                proposals across Tampa Bay with a romantic, modern luxury style.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding">
        <div className="luxury-container">
          <FadeIn>
            <SectionHeading
              eyebrow="Our Point of View"
              title="Elegant does not have to feel predictable."
              description="We balance soft romance with clean modern styling so every event feels premium, personal, and current."
            />
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {brandPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <FadeIn key={pillar.title} delay={index * 0.08}>
                  <div className="h-full rounded-[2rem] border border-champagne/20 bg-white/75 p-8 shadow-luxury">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-blush text-charcoal">
                      <Icon size={24} />
                    </div>
                    <h2 className="font-display text-2xl text-charcoal">{pillar.title}</h2>
                    <p className="mt-4 text-sm leading-7 text-taupe">{pillar.description}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-charcoal text-ivory">
        <div className="luxury-container grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-center">
          <FadeIn>
            <SectionHeading
              align="left"
              eyebrow="Where We Work"
              title="Tampa Bay celebrations, beautifully handled."
              description="We support events at private homes, venues, restaurants, hotel ballrooms, waterfront locations, and intimate proposal settings."
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="flex flex-wrap gap-3">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-ivory"
                >
                  {area}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
