import { FadeIn } from "@/components/motion/fade-in";
import { GalleryGrid } from "@/components/gallery-grid";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = {
  title: "Gallery | Alamode Event",
  description: "Browse luxury event decor inspiration for Alamode Event celebrations in Tampa Bay.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="section-padding bg-gold-radial">
        <div className="luxury-container">
          <FadeIn>
            <SectionHeading
              eyebrow="Gallery"
              title="Soft romance, champagne details, and modern statement styling."
              description="A visual preview of the textures, palettes, and focal moments Alamode Event can bring to weddings, birthdays, graduations, and proposals."
            />
          </FadeIn>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="luxury-container">
          <FadeIn>
            <GalleryGrid />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
