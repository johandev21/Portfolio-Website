import { getPortfolioData } from "../data/portfolio.en";
import type { Locale } from "../i18n/config";
import { getUI } from "../i18n/ui";
import SectionTitle from "../components/SectionTitle";
import TechRow from "../components/TechRow";
import Reveal from "../components/Reveal";

interface TechnologiesSectionProps {
  locale?: Locale;
}

export default function TechnologiesSection({
  locale = "es",
}: TechnologiesSectionProps) {
  const data = getPortfolioData(locale);
  const title = getUI(locale).sections.technologies;
  return (
    <section id="tecnologias" className="mt-20 scroll-mt-24 flex flex-col gap-4 md:mt-16 xl:mt-[95px]">
      <Reveal variant="heading">
        <SectionTitle>{title}</SectionTitle>
      </Reveal>
      <div className="flex w-full flex-col gap-4">
        {data.techCategories.map((category, index) => (
          <Reveal key={category.label} delay={(index % 3) * 45}>
            <TechRow category={category} locale={locale} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
