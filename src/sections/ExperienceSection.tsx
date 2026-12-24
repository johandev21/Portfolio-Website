import { getPortfolioData } from "../data/portfolio.en";
import type { Locale } from "../i18n/config";
import { getUI } from "../i18n/ui";
import SectionTitle from "../components/SectionTitle";
import ExperienceCard from "../components/ExperienceCard";
import Reveal from "../components/Reveal";

interface ExperienceSectionProps {
  locale?: Locale;
}

export default function ExperienceSection({
  locale = "es",
}: ExperienceSectionProps) {
  const data = getPortfolioData(locale);
  const title = getUI(locale).sections.experience;
  return (
    <section id="experiencia" className="mt-20 scroll-mt-24 flex flex-col gap-4 md:mt-16 xl:mt-[95px]">
      <Reveal variant="heading">
        <SectionTitle>{title}</SectionTitle>
      </Reveal>
      {data.experience.map((experience, index) => (
        <Reveal key={experience.title} delay={55 + index * 55}>
          <ExperienceCard experience={experience} />
        </Reveal>
      ))}
    </section>
  );
}
