import { getPortfolioData } from "../data/portfolio.en";
import type { Locale } from "../i18n/config";
import { getUI } from "../i18n/ui";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import PuzzleAvatar from "../components/PuzzleAvatar";

interface IntroSectionProps {
  locale?: Locale;
}

export default function IntroSection({ locale = "es" }: IntroSectionProps) {
  const { hero } = getPortfolioData(locale);
  const t = getUI(locale).intro;
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col items-center gap-5 md:flex-row">
        <Reveal variant="image" className="shrink-0">
          <PuzzleAvatar />
        </Reveal>
        <Reveal delay={55} className="w-full md:w-[352px] md:shrink-0">
          <div className="flex w-full flex-col items-center gap-2 md:w-[352px] md:shrink-0 md:items-start">
            <div className="flex w-full flex-col gap-0.5">
              <p className="w-full text-center font-serif text-[clamp(16px,calc(16px_+_(100vw_-_375px)_*_0.00299),17.94px)] leading-none text-text-soft md:text-left">
                {t.greeting}
              </p>
              <h1 className="w-full bg-linear-to-r from-text to-accent bg-clip-text text-center font-serif text-4xl leading-none text-transparent md:text-left md:text-5xl md:leading-none">
                {hero.name}
              </h1>
            </div>
            <div className="flex w-fit flex-row items-start gap-2">
              <Icon name="pin" size={20} className="text-text-soft" />
              <span className="whitespace-nowrap text-sm leading-normal text-text-soft">
                {t.location}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
      <Reveal delay={110}>
        <p className="w-full text-center text-base leading-normal text-text md:text-left lg:w-[773px]">
          {t.bio}
        </p>
      </Reveal>
    </section>
  );
}
