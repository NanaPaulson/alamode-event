import Link from "next/link";
import { navItems, serviceAreas } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-champagne/20 bg-charcoal text-ivory">
      <div className="luxury-container grid gap-10 py-14 md:grid-cols-[1.3fr_0.8fr_1fr]">
        <div>
          <Link href="/" className="font-display text-3xl font-semibold">
            Alamode <span className="text-champagne">Event</span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-7 text-ivory/70">
            Luxury event decoration and planning for weddings, birthdays,
            graduations, and proposals throughout Tampa Bay.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.28em] text-champagne">
            Explore
          </h3>
          <div className="mt-5 grid gap-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-ivory/75 hover:text-champagne">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.28em] text-champagne">
            Service Areas
          </h3>
          <div className="mt-5 flex flex-wrap gap-2">
            {serviceAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-ivory/15 bg-white/5 px-3 py-2 text-xs text-ivory/75"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-ivory/50">
        © {new Date().getFullYear()} Alamode Event. Designed for elegant Tampa Bay celebrations.
      </div>
    </footer>
  );
}
