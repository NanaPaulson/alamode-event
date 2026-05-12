"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/lib/site-data";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-champagne/20 bg-ivory/85 backdrop-blur-xl">
      <nav className="luxury-container flex h-20 items-center justify-between">
        <Link href="/" className="group">
          <span className="block font-display text-2xl font-semibold tracking-wide text-charcoal">
            Alamode <span className="gold-text">Event</span>
          </span>
          <span className="text-[10px] uppercase tracking-[0.34em] text-taupe">
            Tampa Bay
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition ${
                pathname === item.href ? "text-champagne" : "text-charcoal hover:text-champagne"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          className="hidden rounded-full bg-charcoal px-5 py-3 text-sm font-semibold text-ivory shadow-glow transition hover:-translate-y-0.5 hover:bg-black lg:inline-flex"
        >
          Start Your Event
        </Link>

        <button
          aria-label="Toggle navigation"
          className="rounded-full border border-champagne/40 bg-white/70 p-3 text-charcoal lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {isOpen ? (
        <div className="border-t border-champagne/20 bg-ivory px-5 py-5 shadow-luxury lg:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`rounded-2xl px-4 py-3 text-sm font-semibold ${
                  pathname === item.href
                    ? "bg-champagne/20 text-charcoal"
                    : "text-taupe hover:bg-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
