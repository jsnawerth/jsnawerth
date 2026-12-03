"use client";

import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getProjectFeaturedCover, type Project } from "@/data/projects";
import { useLocale } from "next-intl";
import { useProjectTransition } from "./ProjectTransitionProvider";

type FeaturedProject = Project & {
  copy: { title: string; summary: string; alt: string; category: string };
};

const portraitSizes = "(min-width: 1024px) 32vw, (min-width: 640px) 45vw, 82vw";
const landscapeSizes = "(min-width: 1024px) clamp(800px, 82vw, 1408px), (min-width: 640px) 800px, clamp(576px, 210vw, 928px)";

export function FeaturedProjectGallery({
  projects,
  label,
  eyebrow,
  previous,
  next,
  liveDemo,
  liveWebsite,
  openNewTab,
}: {
  projects: FeaturedProject[];
  label: string;
  eyebrow: string;
  previous: string;
  next: string;
  liveDemo: string;
  liveWebsite: string;
  openNewTab: string;
}) {
  const id = useId();
  const locale = useLocale();
  const { handleLinkClick } = useProjectTransition();
  const viewportRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; scroll: number; moved: boolean } | null>(null);
  const skipClick = useRef(false);
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  const active = dragging ? null : hovered ?? focused;

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const update = () => {
      const start = viewport.scrollLeft <= 2;
      const end = viewport.scrollLeft >= viewport.scrollWidth - viewport.clientWidth - 2;
      setEdges((current) => current.start === start && current.end === end ? current : { start, end });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    viewport.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      viewport.removeEventListener("scroll", update);
    };
  }, [projects.length]);

  function navigate(direction: number) {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const [first, second] = viewport.querySelectorAll<HTMLElement>(".featured-project");
    if (!first || !second) return;
    setHovered(null);
    viewport.scrollBy({
      left: direction * (second.offsetLeft - first.offsetLeft),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    skipClick.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0 || (edges.start && edges.end)) return;
    drag.current = { id: event.pointerId, x: event.clientX, scroll: event.currentTarget.scrollLeft, moved: false };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId || !event.buttons) return;
    const distance = event.clientX - gesture.x;
    if (!gesture.moved && Math.abs(distance) < 8) return;
    if (!gesture.moved) {
      gesture.moved = true;
      skipClick.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "true";
      setDragging(true);
      setHovered(null);
    }
    event.currentTarget.scrollLeft = gesture.scroll - distance;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
    setDragging(false);
  }

  if (!projects.length) return null;

  return (
    <div className="featured-gallery" role="group" aria-label={label}>
      <div className="featured-stage">
        <div
          id={id}
          className="featured-viewport"
          ref={viewportRef}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onDragStart={(event) => event.preventDefault()}
          onPointerLeave={(event) => {
            if (!drag.current?.moved) endDrag(event);
            setHovered(null);
          }}
          onClickCapture={(event) => {
            if (!skipClick.current || event.detail === 0) return;
            skipClick.current = false;
            event.preventDefault();
            event.stopPropagation();
          }}
        >
          <ul className="featured-track" data-active={active ? "true" : undefined}>
            {projects.map((project) => {
              const { copy, slug, demoHref, linkType, technologies } = project;
              const image = getProjectFeaturedCover(project);
              return (
              <li
                className="featured-project"
                key={slug}
                data-current={active === slug ? "true" : undefined}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse" && !event.buttons) setHovered(slug);
                }}
                onPointerMove={(event) => {
                  if (event.pointerType === "mouse" && !event.buttons && hovered !== slug) setHovered(slug);
                }}
                onFocus={(event) => {
                  if (event.target.matches(":focus-visible")) {
                    setHovered(null);
                    setFocused(slug);
                  }
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setFocused(null);
                }}
              >
                <h3 className="featured-title">
                  <Link
                    className="featured-link"
                    href={`/projects/${slug}`}
                    aria-describedby={`${id}-${slug}`}
                    draggable={false}
                    onClick={(event) => {
                      const source = event.currentTarget
                        .closest<HTMLElement>(".featured-project")
                        ?.querySelector<HTMLElement>(".featured-preview");
                      if (source) {
                        handleLinkClick(event, {
                          slug,
                          href: `/projects/${slug}`,
                          source,
                        });
                      }
                    }}
                  >
                    <span className="featured-preview">
                      <Image src={image.src} alt={image.alt?.[locale] ?? copy.alt} fill sizes={project.visuals?.featured || project.portraitImage ? portraitSizes : landscapeSizes} style={{ objectPosition: image.objectPosition }} draggable={false} />
                    </span>
                    <span className="featured-title-label">{copy.title} <span aria-hidden="true">↗</span></span>
                  </Link>
                </h3>
                <p className="featured-summary" id={`${id}-${slug}`}>{copy.summary}</p>
                <div className="featured-caption">
                  <span>{copy.category}</span>
                  <a href={demoHref} target="_blank" rel="noreferrer">
                    {linkType === "website" ? liveWebsite : liveDemo} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> {copy.title} ({openNewTab})</span>
                  </a>
                </div>
                <p className="featured-technologies">{technologies.join(" / ")}</p>
              </li>
            );})}
          </ul>
        </div>
        <div className="featured-overlay" aria-hidden="true">
          {projects.map(({ slug, copy }) => (
            <div key={slug} className="featured-overlay-copy" data-current={active === slug ? "true" : undefined}>
              <p className="featured-eyebrow">{eyebrow}</p>
              <p className="featured-overlay-title">{copy.title}</p>
              <p className="featured-overlay-summary">{copy.summary}</p>
            </div>
          ))}
        </div>
      </div>
      {!(edges.start && edges.end) && (
        <div className="featured-controls">
          <button type="button" aria-label={previous} aria-controls={id} aria-disabled={edges.start} onClick={() => !edges.start && navigate(-1)}>←</button>
          <button type="button" aria-label={next} aria-controls={id} aria-disabled={edges.end} onClick={() => !edges.end && navigate(1)}>→</button>
        </div>
      )}
    </div>
  );
}
