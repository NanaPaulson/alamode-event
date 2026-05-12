import type { LucideIcon } from "lucide-react";

type ServiceCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export function ServiceCard({ title, description, icon: Icon }: ServiceCardProps) {
  return (
    <div className="group rounded-[2rem] border border-champagne/20 bg-white/70 p-7 shadow-luxury transition duration-300 hover:-translate-y-1 hover:bg-white">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-blush/70 text-charcoal ring-1 ring-champagne/30 transition group-hover:bg-champagne/25">
        <Icon size={24} />
      </div>
      <h3 className="font-display text-2xl text-charcoal">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-taupe">{description}</p>
    </div>
  );
}
