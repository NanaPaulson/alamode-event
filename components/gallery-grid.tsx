import Image from "next/image";
import { galleryItems } from "@/lib/site-data";

type GalleryGridProps = {
  limit?: number;
};

export function GalleryGrid({ limit }: GalleryGridProps) {
  const items = limit ? galleryItems.slice(0, limit) : galleryItems;

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <div
          key={item.title}
          className={`group relative min-h-[320px] overflow-hidden rounded-[2rem] shadow-luxury ${
            index === 0 && !limit ? "lg:col-span-2" : ""
          }`}
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/15 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-7 text-ivory">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-champagne">
              {item.category}
            </p>
            <h3 className="mt-2 font-display text-2xl">{item.title}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}
