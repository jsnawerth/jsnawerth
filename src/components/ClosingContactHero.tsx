"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Link } from "@/i18n/navigation";
import { getHomeSectionAnchor } from "@/data/homeSections";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  contact: string;
};

export function ClosingContactHero({ eyebrow, title, description, contact }: Props) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const hero = heroRef.current;
      const stage = hero?.querySelector<HTMLElement>(".closing-hero-stage");
      if (!stage) return;
      const panel = hero?.querySelector<HTMLElement>("[data-contact-panel]");
      const outline = hero?.querySelector<HTMLElement>("[data-contact-outline]");
      const footer = hero?.closest(".site-shell")?.querySelector<HTMLElement>(".site-footer");
      const light = hero?.querySelector<HTMLElement>("[data-contact-light]");
      const contactLink = hero?.querySelector<HTMLElement>("[data-contact-link]");
      const magneticFace = hero?.querySelector<HTMLElement>("[data-contact-magnetic]");
      if (!hero || !panel || !outline || !light || !contactLink || !magneticFace) {
        return;
      }

      const media = gsap.matchMedia();
      const createScrollTimeline = () => {
        const getStickyTop = () => Number.parseFloat(getComputedStyle(stage).top) || 0;
        const getTriggerMetrics = () => {
          const trackDistance = Math.max(1, hero.offsetHeight - stage.offsetHeight);
          const triggerStart = hero.getBoundingClientRect().top + window.scrollY - getStickyTop();
          const maxScroll = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight,
          );
          const availableScroll = Math.max(1, maxScroll - triggerStart);

          return {
            trackDistance,
            availableScroll,
            maxScroll,
            distance: Math.min(trackDistance, availableScroll),
          };
        };
        const updateScrollMeasurements = (trigger: ScrollTrigger) => {
          const metrics = getTriggerMetrics();
          hero.dataset.scrollProgress = trigger.progress.toFixed(4);
          hero.dataset.scrollStart = String(Math.round(trigger.start));
          hero.dataset.scrollEnd = String(Math.round(trigger.end));
          hero.dataset.scrollTrack = String(Math.round(metrics.trackDistance));
          hero.dataset.scrollAvailable = String(Math.round(metrics.availableScroll));
          hero.dataset.scrollMax = String(Math.round(metrics.maxScroll));
          hero.dataset.footerHeight = String(Math.round(footer?.offsetHeight ?? 0));
        };
        const timeline = gsap.timeline({
          defaults: {
            ease: "none",
            duration: 1,
          },
          scrollTrigger: {
            trigger: hero,
            start: () => `top ${getStickyTop()}px`,
            end: () => `+=${getTriggerMetrics().distance}`,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: updateScrollMeasurements,
            onRefresh: updateScrollMeasurements,
          },
        });

        timeline
          .fromTo(
            panel,
            { scaleX: 1, scaleY: 1, borderRadius: 0 },
            {
              scaleX: 0.93,
              scaleY: () => {
                const target = Number.parseFloat(window.getComputedStyle(hero).getPropertyValue("--closing-panel-scale-y"));
                return Number.isFinite(target) ? target : 0.94;
              },
              borderRadius: () => {
                const radius = Number.parseFloat(window.getComputedStyle(hero).getPropertyValue("--closing-panel-radius"));
                return Number.isFinite(radius) ? radius : 36;
              },
            },
            0,
          )
          .fromTo(outline, { autoAlpha: 0 }, { autoAlpha: 1 }, 0);

        return () => timeline.revert();
      };

      media.add("(prefers-reduced-motion: no-preference)", createScrollTimeline);

      media.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
        const setLightX = gsap.quickTo(light, "x", {
          duration: 1.1,
          ease: "power2.out",
        });
        const setLightY = gsap.quickTo(light, "y", {
          duration: 1.1,
          ease: "power2.out",
        });
        const setFaceX = gsap.quickTo(magneticFace, "x", {
          duration: 0.55,
          ease: "power3.out",
        });
        const setFaceY = gsap.quickTo(magneticFace, "y", {
          duration: 0.55,
          ease: "power3.out",
        });
        const onPointerMove = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;

          // Atmospheric background
          setLightX((event.clientX - window.innerWidth / 2) * 0.16);

          setLightY((event.clientY - window.innerHeight / 2) * 0.16);

          // Magnetic button
          const bounds = contactLink.getBoundingClientRect();

          const dx = event.clientX - (bounds.left + bounds.width / 2);
          const dy = event.clientY - (bounds.top + bounds.height / 2);

          const distance = Math.hypot(dx, dy);
          const radius = bounds.width * 0.75;

          if (distance < radius) {
            setFaceX(dx * 0.12);
            setFaceY(dy * 0.12);
          } else {
            setFaceX(0);
            setFaceY(0);
          }
        };
        const resetPointer = () => {
          setFaceX(0);
          setFaceY(0);
        };

        hero.addEventListener("pointermove", onPointerMove);
        contactLink.addEventListener("pointerleave", resetPointer);

        return () => {
          hero.removeEventListener("pointermove", onPointerMove);
          contactLink.removeEventListener("pointerleave", resetPointer);
        };
      });

      return () => media.revert();
    },
    { scope: heroRef },
  );

  return (
    <section
      ref={heroRef}
      className='closing-hero'
      id={getHomeSectionAnchor("contact")}
      aria-labelledby='closing-contact-title'
    >
      <div className='closing-hero-stage'>
        <div
          className='closing-hero-panel'
          data-contact-panel
          aria-hidden='true'
        >
          <div
            className='closing-hero-atmosphere'
            data-contact-atmosphere
          />
          <div
            className='closing-hero-light'
            data-contact-light
          />
          <svg
            className='closing-hero-noise'
            aria-hidden='true'
            focusable='false'
          >
            <filter id='closing-contact-grain'>
              <feTurbulence
                type='fractalNoise'
                baseFrequency='0.82'
                numOctaves='3'
                stitchTiles='stitch'
              />
              <feColorMatrix
                type='saturate'
                values='0'
              />
            </filter>
            <rect
              width='100%'
              height='100%'
              filter='url(#closing-contact-grain)'
            />
          </svg>
          <div className='closing-hero-surface' />
          <div
            className='closing-hero-outline'
            data-contact-outline
          />
        </div>
        <div
          className='closing-hero-content'
          data-contact-content
        >
          <p className='eyebrow closing-hero-eyebrow'>{eyebrow}</p>
          <h2
            className='display-heading closing-hero-title'
            id='closing-contact-title'
          >
            {title}
          </h2>
          <p className='closing-hero-description'>{description}</p>
          <Link
            className='closing-contact-link'
            href='/contact'
            data-contact-link
          >
            <span
              className='closing-contact-face'
              data-contact-magnetic
            >
              <span>{contact}</span>
              <span aria-hidden='true'>↗</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
