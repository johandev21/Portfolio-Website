import { Popover } from "@base-ui/react/popover";
import { Check, Languages } from "lucide";
import { createElement, type MouseEvent, useEffect, useState } from "react";

type Locale = "es" | "en";

interface LanguageSwitcherProps {
  locale: Locale;
  ariaLabel?: string;
  align?: "start" | "center" | "end";
}

interface LocaleOption {
  code: Locale;
  label: string;
}

const LOCALE_OPTIONS: readonly LocaleOption[] = [
  { code: "es", label: "Español" },
  { code: "en", label: "English" },
];

function renderIcon(iconNode: typeof Languages, className = "h-4 w-4") {
  return createElement(
    "svg",
    {
      "aria-hidden": true,
      className,
      fill: "none",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: 2,
      viewBox: "0 0 24 24",
    },
    iconNode.map(([tag, attributes], index) =>
      createElement(tag, { ...attributes, key: index }),
    ),
  );
}

function getLocalizedPath(targetLocale: Locale, pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const stripped =
    normalized === "/en" || normalized === "/en/"
      ? "/"
      : normalized.startsWith("/en/")
        ? normalized.slice(3)
        : normalized;

  if (targetLocale === "en") {
    return stripped === "/" ? "/en/" : `/en${stripped}`;
  }

  return stripped || "/";
}

function getLocalizedUrl(targetLocale: Locale): string {
  if (typeof window === "undefined") {
    return targetLocale === "en" ? "/en/" : "/";
  }

  return `${getLocalizedPath(targetLocale, window.location.pathname)}${window.location.hash}`;
}

export default function LanguageSwitcher({
  locale,
  ariaLabel,
  align = "end",
}: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const [locationSuffix, setLocationSuffix] = useState<{
    pathname: string;
    hash: string;
  }>(() => ({
    pathname: locale === "en" ? "/en/" : "/",
    hash: "",
  }));

  useEffect(() => {
    const syncLocation = () => {
      setLocationSuffix({
        pathname: window.location.pathname,
        hash: window.location.hash,
      });
    };

    syncLocation();
    window.addEventListener("hashchange", syncLocation);
    window.addEventListener("popstate", syncLocation);
    return () => {
      window.removeEventListener("hashchange", syncLocation);
      window.removeEventListener("popstate", syncLocation);
    };
  }, []);

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen && typeof window !== "undefined") {
      setLocationSuffix({
        pathname: window.location.pathname,
        hash: window.location.hash,
      });
    }
    setOpen(nextOpen);
  };

  const handleSelect = (
    event: MouseEvent<HTMLAnchorElement>,
    targetLocale: Locale,
  ) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    setOpen(false);

    if (targetLocale === locale) {
      return;
    }

    window.localStorage.setItem("locale", targetLocale);
    window.location.assign(getLocalizedUrl(targetLocale));
  };

  const triggerLabel =
    ariaLabel ?? (locale === "es" ? "Cambiar idioma" : "Change language");

  return (
    <Popover.Root open={open} onOpenChange={handleOpenChange}>
      <Popover.Trigger
        aria-label={triggerLabel}
        className="focus-control inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-none text-text-soft transition-motion hover:text-accent active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100"
      >
        {renderIcon(Languages)}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          className="z-50"
          side="bottom"
          align={align}
          sideOffset={8}
          collisionPadding={16}
        >
          <Popover.Popup className="min-w-[144px] origin-[var(--transform-origin)] rounded-none border border-border bg-surface p-1 text-text shadow-lg outline-none transition-[transform,opacity] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[starting-style]:scale-[0.96] data-[starting-style]:opacity-0 data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0 motion-reduce:transition-opacity motion-reduce:data-[starting-style]:scale-100 motion-reduce:data-[ending-style]:scale-100">
            <div className="flex flex-col">
              {LOCALE_OPTIONS.map((option) => {
                const isActive = option.code === locale;
                const href = `${getLocalizedPath(option.code, locationSuffix.pathname)}${locationSuffix.hash}`;

                return (
                  <a
                    key={option.code}
                    href={href}
                    hrefLang={option.code}
                    lang={option.code}
                    aria-current={isActive ? "true" : undefined}
                    onClick={(event) => handleSelect(event, option.code)}
                    className={`focus-control flex w-full items-center justify-between gap-3 rounded-none px-2.5 py-1.5 text-left text-sm transition-colors duration-150 hover:bg-bg/70 hover:text-text ${
                      isActive ? "font-medium text-text" : "text-text-soft"
                    }`}
                  >
                    <span>{option.label}</span>
                    {isActive
                      ? renderIcon(Check, "h-3.5 w-3.5 shrink-0 text-accent")
                      : null}
                  </a>
                );
              })}
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
