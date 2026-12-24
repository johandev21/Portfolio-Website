import { getPortfolioData } from "../data/portfolio.en";
import type { Locale } from "../i18n/config";
import { getUI } from "../i18n/ui";
import SectionTitle from "../components/SectionTitle";
import ContactCard from "../components/ContactCard";
import Reveal from "../components/Reveal";

interface ContactSectionProps {
  locale?: Locale;
}

export default function ContactSection({
  locale = "es",
}: ContactSectionProps) {
  const { contact } = getPortfolioData(locale);
  const title = getUI(locale).sections.contact;
  return (
    <section
      id="contacto"
      className="mt-20 scroll-mt-24 flex flex-col gap-4 pb-16 md:mt-16 xl:mt-[95px] xl:pb-24"
    >
      <Reveal variant="heading">
        <SectionTitle>{title}</SectionTitle>
      </Reveal>
      <Reveal className="w-full" delay={55}>
        <ContactCard contact={contact} locale={locale} />
      </Reveal>
    </section>
  );
}
