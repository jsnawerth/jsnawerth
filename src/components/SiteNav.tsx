"use client";

import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { homeSections, type HomeSectionId } from "@/data/homeSections";
import { routing, type Locale } from "@/i18n/routing";

const localeNames: Record<Locale, string> = { en: "EN", it: "IT", es: "ES" };
const subscribeToHydration = () => () => {};
const getClientHydrationSnapshot = () => true;
const getServerHydrationSnapshot = () => false;
const navigation = [
  { key: "home", href: "/" },
  { key: "projects", href: "/projects" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

function ThemeSelector() {
  const t = useTranslations("nav");
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribeToHydration,
    getClientHydrationSnapshot,
    getServerHydrationSnapshot,
  );

  return (
    <label className="theme-control">
      <span className="sr-only">{t("theme")}</span>
      <select
        aria-label={t("theme")}
        value={mounted ? theme ?? "system" : "system"}
        onChange={(event) => setTheme(event.target.value)}
      >
        <option value="system">{t("system")}</option>
        <option value="dark">{t("dark")}</option>
        <option value="light">{t("light")}</option>
      </select>
    </label>
  );
}

function LanguageSelector() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const t = useTranslations("nav");

  return (
    <div className="language-control" role="group" aria-label={t("language")}>
      {routing.locales.map((option) => (
        <Link
          key={option}
          className="language-option"
          href={pathname}
          locale={option}
          aria-current={locale === option ? "page" : undefined}
          lang={option}
        >
          {localeNames[option]}
        </Link>
      ))}
    </div>
  );
}

export function SiteNav() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHomeSection, setActiveHomeSection] = useState<HomeSectionId | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const activeHomeNavigationKey = homeSections.find(
    (section) => section.key === activeHomeSection,
  )?.navigationKey;

  useEffect(() => {
    if (pathname !== "/" || !("IntersectionObserver" in window)) return;

    const observedSections = homeSections
      .map((section) => ({
        section,
        element: document.getElementById(section.anchor),
      }))
      .filter(
        (entry): entry is typeof entry & { element: HTMLElement } =>
          entry.element instanceof HTMLElement,
      );
    const sectionByAnchor = new Map<string, HomeSectionId>(
      observedSections.map(({ section }) => [section.anchor, section.key]),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const activeEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)[0];
        const section = activeEntry && sectionByAnchor.get(activeEntry.target.id);
        if (section) setActiveHomeSection(section);
      },
      { rootMargin: "-18% 0px -70% 0px", threshold: 0 },
    );

    observedSections.forEach(({ element }) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const menu = menuRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu?.querySelector<HTMLElement>("a[href], button, select")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !menu) return;
      const focusable = Array.from(
        menu.querySelectorAll<HTMLElement>("a[href], button, select"),
      ).filter((element) => !element.hasAttribute("disabled"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`site-header${pathname === "/" ? " site-header--home" : ""}`}
      data-home-section={pathname === "/" ? activeHomeSection ?? "hero" : undefined}
    >
      <div className="nav-inner container">
        <Link className="wordmark" href="/" aria-label="Jerry Nawerth" onClick={closeMenu}>
          JSNV<span>.</span>
        </Link>
        <nav className="desktop-nav" aria-label={t("mainNavigation")}>
          {navigation.map((item, index) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={
                pathname === "/"
                  ? activeHomeNavigationKey === item.key
                    ? "location"
                    : undefined
                  : pathname === item.href
                    ? "page"
                    : undefined
              }
              style={{ ["--nav-index" as string]: index }}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>
        <div className="nav-tools">
          <LanguageSelector />
          <ThemeSelector />
          <button
            ref={triggerRef}
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            ref={menuRef}
            id="mobile-navigation"
            className="mobile-nav"
            aria-label={t("mobileNavigation")}
            aria-modal="true"
            role="dialog"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <button
              className="mobile-nav-close"
              type="button"
              onClick={() => {
                setMenuOpen(false);
                triggerRef.current?.focus();
              }}
            >
              {t("closeMenu")} <span aria-hidden="true">×</span>
            </button>
            {navigation.map((item, index) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={closeMenu}
                style={{ ["--nav-index" as string]: index }}
              >
                <span className="mobile-nav-number">0{index + 1}</span>
                <span>{t(item.key)}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
            <div className="mobile-nav-controls">
              <LanguageSelector />
              <ThemeSelector />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
