import { FadeIn } from "@/components/motion/fade-in";
import { ServiceCard } from "@/components/cards/service-card";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/site-data";

export const metadata = {
  title: "Services | Alamode Event",
  description: "Luxury event decoration and planning services for Tampa Bay weddings, birthdays, graduations, and proposals.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="section-padding bg-gold-radial">
        <div className="luxury-container">
          <FadeIn>
            <SectionHeading
              eyebrow="Services"
              title="Decor and planning with a boutique luxury feel."
              description="Each service can stand alone or be layered into a full event design experience with planning support, install, and styling."
            />
          </FadeIn>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="luxury-container grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={index * 0.06}>
              <ServiceCard {...service} />
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="section-padding bg-charcoal text-ivory">
        <div className="luxury-container grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-center">
          <FadeIn>
            <h2 className="font-display text-4xl leading-tight sm:text-6xl">
              Need a blend of decor, planning, and styling?
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ivory/70">
              Send the details and we will recommend a package, custom scope, or
              phased plan that fits your celebration.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <ButtonLink href="/contact" className="bg-champagne text-charcoal hover:bg-ivory">
              Request a Quote
            </ButtonLink>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
