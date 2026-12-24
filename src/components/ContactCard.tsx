import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { ContactData } from "../types";
import type { Locale } from "../i18n/config";
import { getUI } from "../i18n/ui";
import cvUrl from "../assets/johan-carrasco-cv.pdf";
import Icon from "./Icon";

type ContactCardProps = {
  contact: ContactData;
  locale?: Locale;
};

export default function ContactCard({
  contact,
  locale = "es",
}: ContactCardProps) {
  const t = getUI(locale).contact;
  const [copied, setCopied] = useState(false);
  const [suppressHover, setSuppressHover] = useState(false);
  const visualRef = useRef<HTMLDivElement | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setSuppressHover(true);
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        resetTimerRef.current = null;
      }, 1800);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  }

  function handleButtonPointerLeave() {
    setSuppressHover(false);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const el = visualRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--spot-x", `${x.toFixed(1)}%`);
    el.style.setProperty("--spot-y", `${y.toFixed(1)}%`);
  }

  function handlePointerLeave() {
    const el = visualRef.current;
    if (!el) return;
    el.style.setProperty("--spot-x", "50%");
    el.style.setProperty("--spot-y", "50%");
  }

  return (
    <div className="contact-monolith">
      <div className="contact-monolith__content">
        <div className="flex flex-col items-start gap-4">
          <p className="max-w-[38ch] text-base leading-normal text-text">
            {t.headline}
          </p>

          <button
            type="button"
            onClick={handleCopyEmail}
            onPointerLeave={handleButtonPointerLeave}
            data-copied={copied ? "true" : "false"}
            data-suppress-hover={suppressHover ? "true" : "false"}
            aria-label={
              copied ? t.copiedAria : `${t.copyAriaPrefix} ${contact.email}`
            }
            className="contact-email-btn focus-control"
          >
            <span className="contact-email-btn__slot contact-email-btn__slot--default" aria-hidden={copied}>
              <Icon name="mail" size={16} className="shrink-0 text-current" />
              <span>{contact.email}</span>
            </span>
            <span className="contact-email-btn__slot contact-email-btn__slot--hover" aria-hidden="true">
              <Icon name="copy" size={16} className="shrink-0 text-current" />
              <span>{t.copyEmail}</span>
            </span>
            <span className="contact-email-btn__slot contact-email-btn__slot--copied" aria-hidden={!copied}>
              <Icon name="check" size={16} className="shrink-0 text-current" />
              <span>{t.copied}</span>
            </span>
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? t.copiedAria : ""}
          </span>
        </div>

        <nav aria-label={t.socialNavAria} className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {contact.social.map((social) => (
            <a
              key={social.icon}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="contact-icon-link focus-control inline-flex items-center gap-2 py-1 text-sm leading-normal text-muted transition-colors duration-150 hover:text-text motion-reduce:transition-none"
            >
              <Icon name={social.icon} size={16} className="contact-icon" />
              <span>{social.icon === "linkedin" ? "LinkedIn" : "GitHub"}</span>
            </a>
          ))}
          <a
            href={cvUrl}
            download="johan-carrasco-cv.pdf"
            target="_blank"
            rel="noreferrer"
            className="contact-icon-link focus-control inline-flex items-center gap-2 py-1 text-sm leading-normal text-muted transition-colors duration-150 hover:text-text motion-reduce:transition-none"
          >
            <Icon name="download" size={16} className="contact-icon" />
            <span>{t.downloadCv}</span>
          </a>
        </nav>
      </div>

      <div
        ref={visualRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="contact-monolith__visual"
        aria-hidden="true"
      >
        <div className="contact-monolith__spotlight" />
        <div className="contact-monolith__artwork" />
      </div>
    </div>
  );
}
