"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Link } from "@/i18n/navigation";
import { getProjectCover, type Project } from "@/data/projects";
import { useLocale } from "next-intl";
import { useProjectTransition } from "./ProjectTransitionProvider";
import { ProjectImage } from "./ProjectImage";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ProjectNextProject({
  project,
  title,
  alt,
  category,
  eyebrow,
  action,
}: {
  project: Project;
  title: string;
  alt: string;
  category: string;
  eyebrow: string;
  action: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const locale = useLocale();
  const image = getProjectCover(project);
  const { handleLinkClick } = useProjectTransition();
  const href = `/projects/${project.slug}`;

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage = section?.querySelector<HTMLElement>(".case-study-next-stage");
      const panel = section?.querySelector<HTMLElement>(".case-study-next-panel");
      const outline = section?.querySelector<HTMLElement>(".case-study-next-outline");
      if (!section || !stage || !panel || !outline) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const getStickyTop = () => Number.parseFloat(getComputedStyle(stage).top) || 0;
        const getScrollDistance = () => {
          const trackDistance = Math.max(1, section.offsetHeight - stage.offsetHeight);
          const triggerStart =
            section.getBoundingClientRect().top + window.scrollY - getStickyTop();
          const maxScroll = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight,
          );
          const availableScroll = Math.max(1, maxScroll - triggerStart);
          return Math.min(trackDistance, availableScroll);
        };
        const timeline = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: section,
            start: () => `top ${getStickyTop()}px`,
            end: () => `+=${getScrollDistance()}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .fromTo(
            panel,
            { scaleX: 1, scaleY: 1, borderRadius: 0 },
            {
              scaleX: () => {
                const value = Number.parseFloat(
                  getComputedStyle(section).getPropertyValue("--next-panel-scale-x"),
                );
                return Number.isFinite(value) ? value : 0.93;
              },
              scaleY: () => {
                const value = Number.parseFloat(
                  getComputedStyle(section).getPropertyValue("--next-panel-scale-y"),
                );
                return Number.isFinite(value) ? value : 0.9;
              },
              borderRadius: () => {
                const value = Number.parseFloat(
                  getComputedStyle(section).getPropertyValue("--next-panel-radius"),
                );
                return Number.isFinite(value) ? value : 36;
              },
            },
            0,
          )
          .fromTo(outline, { autoAlpha: 0 }, { autoAlpha: 1 }, 0);

        return () => timeline.revert();
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <nav
      ref={sectionRef}
      className="case-study-next"
      aria-label={eyebrow}
      data-next-project={project.slug}
    >
      <div className="case-study-next-stage">
        <Link
          className="case-study-next-link"
          href={href}
          aria-label={`${action}: ${title}`}
          onClick={(event) => {
            const source = event.currentTarget.querySelector<HTMLElement>(
              "[data-project-transition-image]",
            );
            if (source) {
              handleLinkClick(event, {
                slug: project.slug,
                href,
                source,
              });
            }
          }}
        >
          <div className="case-study-next-panel">
            <ProjectImage
              src={image.src}
              alt={image.alt?.[locale] ?? alt}
              width={image.width}
              height={image.height}
              objectPosition={image.objectPosition}
              sizes="(max-width: 640px) 340vw, (max-width: 1023px) 190vw, 100vw"
              transitionSlug={project.slug}
              transitionScaleRadius
              disablePointerMotion
            />
            <div className="case-study-next-shade" aria-hidden="true" />
            <span className="case-study-next-outline" aria-hidden="true" />
          </div>
          <div className="case-study-next-content">
            <p className="case-study-next-eyebrow">{eyebrow}</p>
            <h2>{title}</h2>
            <p className="case-study-next-category">{category}</p>
            <span className="case-study-next-action">
              <span>{action}</span>
              <span aria-hidden="true">↗</span>
            </span>
          </div>
        </Link>
      </div>
    </nav>
  );
}
