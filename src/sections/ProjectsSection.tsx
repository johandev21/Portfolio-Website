import { getPortfolioData } from "../data/portfolio.en";
import type { Locale } from "../i18n/config";
import { getUI } from "../i18n/ui";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";

interface ProjectsSectionProps {
  locale?: Locale;
}

export default function ProjectsSection({
  locale = "es",
}: ProjectsSectionProps) {
  const data = getPortfolioData(locale);
  const title = getUI(locale).sections.projects;
  return (
    <section id="proyectos" className="mt-20 scroll-mt-24 flex flex-col gap-[15px] md:mt-16 xl:mt-[99px]">
      <Reveal variant="heading">
        <SectionTitle>{title}</SectionTitle>
      </Reveal>
      <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
        {data.projects.map((project, index) => (
          <Reveal
            key={project.title}
            className="h-full"
            delay={(index % 2) * 55}
            variant="project"
          >
            <ProjectCard project={project} locale={locale} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
