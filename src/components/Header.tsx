import { useCallback, useRef, useState } from "react";
import { getLocalizedPath, type Locale } from "../i18n/config";
import { getUI } from "../i18n/ui";
import Icon from "./Icon";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";

interface HeaderProps {
  locale?: Locale;
}

export default function Header({ locale = "es" }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const t = getUI(locale);

  const navItems = [
    { href: getLocalizedPath(locale, "/#inicio"), label: t.nav.home },
    { href: getLocalizedPath(locale, "/#experiencia"), label: t.nav.experience },
    { href: getLocalizedPath(locale, "/#proyectos"), label: t.nav.projects },
    {
      href: getLocalizedPath(locale, "/#tecnologias"),
      label: t.nav.technologies,
    },
    { href: getLocalizedPath(locale, "/#contacto"), label: t.nav.contact },
  ];

  return (
    <header className="w-full px-3 pt-3 md:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="flex h-14 items-center justify-between">
          <nav aria-label={t.nav.mainAria} className="hidden md:block">
            <ul className="flex items-center gap-5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="focus-link rounded-none text-sm leading-none text-muted transition-motion hover:text-text"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <LanguageSwitcher locale={locale} ariaLabel={t.language.ariaLabel} />
            <ThemeToggle locale={locale} />
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="focus-control inline-flex h-9 w-9 items-center justify-center rounded-none text-text-soft transition-motion hover:text-accent md:hidden"
            >
              <Icon name="menu" size={16} />
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <MobileMenu
          navItems={navItems}
          locale={locale}
          onClose={closeMenu}
          triggerRef={menuButtonRef}
        />
      )}
    </header>
  );
}
