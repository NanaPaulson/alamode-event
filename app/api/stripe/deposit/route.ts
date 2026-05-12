import { redirect } from "next/navigation";
import { getSiteUrl, getStripeClient } from "@/lib/stripe";

export async function GET() {
  const stripe = getStripeClient();
  const priceId = process.env.STRIPE_DEPOSIT_PRICE_ID;
  const siteUrl = getSiteUrl();

  if (!stripe || !priceId) {
    redirect("/contact?deposit=placeholder");
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    success_url: `${siteUrl}/contact?deposit=success`,
    cancel_url: `${siteUrl}/packages`,
    metadata: {
      purpose: "event_deposit",
      brand: "Alamode Event",
    },
  });

  if (!session.url) {
    redirect("/contact?deposit=placeholder");
  }

  redirect(session.url);
}
