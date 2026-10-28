import Image from "next/image";
import type { Lang } from "@/lib/i18n";
import type { HomeContent } from "@/content/home";
import { ConsultationForm } from "./ConsultationForm";
import { SectionHeading } from "./parts";

/** `#contact` - the closing watermark band: Sandeep's photo beside the form. */
export function Contact({ t, lang }: { t: HomeContent["contact"]; lang: Lang }) {
  return (
    <section id="contact" className="lp-sec lp-wash lp-mark">
      <span className="lp-mark__word" aria-hidden="true">
        {t.watermark}
      </span>
      <div className="lp-wrap">
        <SectionHeading eyebrow={t.eyebrow} heading={t.heading} accent={t.headingAccent} intro={t.body} />
        <div className="lp-contact">
          <div className="lp-contact__photo">
            <Image src="/assets/founder-office.jpg" alt={t.photoAlt} width={933} height={1400} sizes="(max-width: 1024px) 100vw, 380px" />
          </div>
          <ConsultationForm t={t} lang={lang} />
        </div>
      </div>
    </section>
  );
}
