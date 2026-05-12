import { FadeIn } from "@/components/motion/fade-in";
import { PackageCard } from "@/components/cards/package-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { packages } from "@/lib/site-data";

export const metadata = {
  title: "Packages | Alamode Event",
  description: "Wedding, birthday, graduation, and proposal packages for luxury Tampa Bay events.",
};

export default function PackagesPage() {
  return (
    <>
      <section className="section-padding bg-gold-radial">
        <div className="luxury-container">
          <FadeIn>
            <SectionHeading
              eyebrow="Packages"
              title="Clear starting points for a custom celebration."
              description="Package pricing helps you begin the conversation. Every proposal is tailored to your venue, guest count, timeline, and decor priorities."
            />
          </FadeIn>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="luxury-container">
          <div className="grid gap-6 lg:grid-cols-3">
            {packages.map((pkg, index) => (
              <FadeIn key={`${pkg.category}-${pkg.name}`} delay={index * 0.04}>
                <PackageCard {...pkg} />
              </FadeIn>
            ))}
          </div>
          <p className="mt-8 rounded-[2rem] border border-champagne/20 bg-white/70 p-6 text-center text-sm leading-7 text-taupe shadow-luxury">
            Deposit payment buttons are wired to a Stripe-ready placeholder route.
            Add your Stripe keys and deposit price ID to activate checkout.
          </p>
        </div>
      </section>
    </>
  );
}
