import { Suspense } from "react";
import { BookingForm } from "@/components/booking-form";
import { FadeIn } from "@/components/motion/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { serviceAreas } from "@/lib/site-data";

export const metadata = {
  title: "Contact & Get a Quote | Alamode Event",
  description: "Request a quote for luxury event decoration and planning in Tampa, FL and surrounding areas.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ deposit?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <section className="section-padding bg-gold-radial">
        <div className="luxury-container">
          <FadeIn>
            <SectionHeading
              eyebrow="Get a Quote"
              title="Tell us what you are celebrating."
              description="Share your event details and we will follow up with availability, package recommendations, and next steps."
            />
          </FadeIn>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="luxury-container grid gap-10 lg:grid-cols-[0.72fr_1fr]">
          <FadeIn>
            <div className="sticky top-28 rounded-[2.5rem] bg-charcoal p-8 text-ivory shadow-luxury">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-champagne">
                Tampa Bay
              </p>
              <h2 className="mt-4 font-display text-4xl">Let’s design the details.</h2>
              <p className="mt-5 text-sm leading-7 text-ivory/70">
                Include your date, guest count, venue or city, preferred package,
                inspiration, and budget range. The more detail you share, the
                better we can tailor your quote.
              </p>
              {params.deposit === "placeholder" ? (
                <div className="mt-6 rounded-2xl border border-champagne/30 bg-white/10 p-4 text-sm leading-6 text-ivory/80">
                  Stripe checkout is ready to connect. Add your Stripe keys and
                  deposit price ID to activate live deposit payments.
                </div>
              ) : null}
              {params.deposit === "success" ? (
                <div className="mt-6 rounded-2xl border border-champagne/30 bg-white/10 p-4 text-sm leading-6 text-ivory/80">
                  Deposit received. We will match your payment with your booking
                  inquiry and follow up with next steps.
                </div>
              ) : null}
              <div className="mt-7 flex flex-wrap gap-2">
                {serviceAreas.map((area) => (
                  <span key={area} className="rounded-full bg-white/10 px-3 py-2 text-xs text-ivory/75">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <Suspense fallback={<div className="rounded-[2rem] bg-white/80 p-8 shadow-luxury">Loading form...</div>}>
              <BookingForm />
            </Suspense>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
