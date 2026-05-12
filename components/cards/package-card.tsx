import Link from "next/link";
import { Check } from "lucide-react";

type PackageCardProps = {
  category: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
};

export function PackageCard({
  category,
  name,
  price,
  description,
  features,
  featured = false,
}: PackageCardProps) {
  const inquiryHref = `/contact?package=${encodeURIComponent(`${category} ${name}`)}`;

  return (
    <article
      className={`relative overflow-hidden rounded-[2rem] border p-7 shadow-luxury ${
        featured
          ? "border-champagne/70 bg-charcoal text-ivory"
          : "border-champagne/20 bg-white/75 text-charcoal"
      }`}
    >
      {featured ? (
        <div className="absolute right-5 top-5 rounded-full bg-champagne px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-charcoal">
          Most Loved
        </div>
      ) : null}
      <p className={`text-xs font-bold uppercase tracking-[0.28em] ${featured ? "text-champagne" : "text-champagne"}`}>
        {category}
      </p>
      <h3 className="mt-4 font-display text-3xl">{name}</h3>
      <p className={`mt-3 text-lg font-semibold ${featured ? "text-ivory" : "text-charcoal"}`}>
        {price}
      </p>
      <p className={`mt-4 text-sm leading-7 ${featured ? "text-ivory/70" : "text-taupe"}`}>
        {description}
      </p>
      <div className="mt-7 grid gap-3">
        {features.map((feature) => (
          <div key={feature} className="flex items-center gap-3 text-sm">
            <span className={`flex h-6 w-6 items-center justify-center rounded-full ${featured ? "bg-white/10 text-champagne" : "bg-champagne/15 text-charcoal"}`}>
              <Check size={14} />
            </span>
            <span className={featured ? "text-ivory/80" : "text-taupe"}>{feature}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href={inquiryHref}
          className={`inline-flex flex-1 items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${
            featured
              ? "bg-champagne text-charcoal hover:bg-ivory"
              : "bg-charcoal text-ivory hover:bg-black"
          }`}
        >
          Inquire
        </Link>
        <Link
          href="/api/stripe/deposit"
          className={`inline-flex flex-1 items-center justify-center rounded-full border px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${
            featured
              ? "border-white/20 text-ivory hover:bg-white/10"
              : "border-champagne/40 text-charcoal hover:bg-white"
          }`}
        >
          Deposit Placeholder
        </Link>
      </div>
    </article>
  );
}
