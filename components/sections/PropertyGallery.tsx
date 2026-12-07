import Image from "next/image";
import type { HomeContent } from "@/content/home";
import { SectionHeading } from "./parts";

/** Four portrait tiles of refurbished interiors, each captioned with its room. */
export function PropertyGallery({ t }: { t: HomeContent["gallery"] }) {
  return (
    <section className="lp-sec">
      <div className="lp-wrap">
        <SectionHeading eyebrow={t.eyebrow} heading={t.heading} accent={t.headingAccent} intro={t.intro} />
        <div className="lp-gallery">
          {t.photos.map((photo) => (
            <figure key={photo.src} className="lp-gallery__tile">
              <Image src={photo.src} alt={photo.alt} width={900} height={1200} sizes="(max-width: 760px) 50vw, 280px" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
