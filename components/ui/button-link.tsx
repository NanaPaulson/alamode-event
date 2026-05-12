import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function ButtonLink({
  className = "",
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  const variants = {
    primary:
      "bg-charcoal text-ivory shadow-glow hover:-translate-y-0.5 hover:bg-black",
    secondary:
      "border border-champagne/50 bg-white/70 text-charcoal hover:-translate-y-0.5 hover:bg-white",
    ghost: "text-charcoal hover:text-champagne",
  };

  return (
    <Link
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition duration-300 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
