"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { Link } from "@/i18n/navigation";
import { getHomeSectionAnchor } from "@/data/homeSections";
import { SectionIndex } from "@/components/SectionIndex";

gsap.registerPlugin(useGSAP);

type Props = {
  locale: string;
  eyebrow: string;
  titleFirst: string;
  titleSecond: string;
  role: string;
  intro: string;
  explore: string;
  contact: string;
  location: string;
  scroll: string;
  availability: string | null;
};

export function ImmersiveHero({
  locale,
  eyebrow,
  titleFirst,
  titleSecond,
  role,
  intro,
  explore,
  contact,
  location,
  scroll,
  availability,
}: Props) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });

        timeline
          .fromTo(
            "[data-hero-meta]",
            { y: 12, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.08 },
            0,
          )
          .fromTo(
            "[data-hero-line]",
            { yPercent: 110, autoAlpha: 0 },
            { yPercent: 0, autoAlpha: 1, duration: 1, stagger: 0.12 },
            0.14,
          )
          .fromTo(
            "[data-hero-copy]",
            { y: 18, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.7 },
            0.52,
          );
      });

      return () => media.revert();
    },
    { scope: heroRef },
  );

  return (
    <section
      ref={heroRef}
      className="hero hero--editorial"
      data-locale={locale}
      id={getHomeSectionAnchor("hero")}
      aria-labelledby="home-hero-title"
    >
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-inner container">
        <div className="hero-masthead">
          <p className="eyebrow hero-eyebrow" data-hero-meta>
            {eyebrow}
          </p>
          <SectionIndex section="hero" placement="flow" />
        </div>
        <div className="hero-main">
          <p className="hero-role" data-hero-meta>
            {role}
            {availability && <span className="hero-availability">{availability}</span>}
          </p>
          <h1 className="display-heading hero-title" id="home-hero-title">
            <span className="hero-line-frame">
              <span className="hero-line" data-hero-line>
                {titleFirst}
              </span>
            </span>
            <span className="hero-line-frame hero-line-frame--offset">
              <span className="hero-line hero-line--outline" data-hero-line>
                {titleSecond}
                <span className="hero-period" aria-hidden="true">.</span>
              </span>
            </span>
          </h1>
          <div className="hero-support">
            <span className="hero-support-marker" aria-hidden="true" />
            <p className="hero-intro" data-hero-copy>
              {intro}
            </p>
          </div>
          <div className="hero-actions" data-hero-copy>
            <Link className="hero-link" href="/projects">
              {explore} <span aria-hidden="true">↗</span>
            </Link>
            <Link className="hero-link hero-link--muted" href="/contact">
              {contact} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="hero-footer">
          <p className="hero-location" data-hero-meta>{location}</p>
          <a className="scroll-cue" href="#selected-work" data-hero-meta>
            <span className="scroll-cue-line" aria-hidden="true" />
            <span>{scroll}</span>
            <span className="scroll-cue-arrow" aria-hidden="true">↓</span>
          </a>
          <p className="hero-footer-index" data-hero-meta>JSNV. / 2026</p>
        </div>
      </div>
    </section>
  );
}
