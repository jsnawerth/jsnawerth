"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import {
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { getProjectCover, type Project } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { ProjectIndicator } from "./ProjectIndicator";
import { useProjectTransition } from "./ProjectTransitionProvider";
import { projectIndex, useProjectWheel } from "./useProjectWheel";

export type LocalizedProject = Project & {
  copy: { title: string; alt: string; category: string; summary: string };
};

const slotStyle = (logical: number) => ({ "--wheel-slot": logical }) as CSSProperties;

type PointerGesture = {
  pointerId: number;
  startX: number;
  startY: number;
  lastY: number;
  axis: "pending" | "horizontal" | "vertical";
  started: boolean;
  moved: boolean;
};

export function ProjectCatalog({
  projects,
  label,
  description,
  previous,
  next,
  caseStudy,
  liveDemo,
  liveWebsite,
  openNewTab,
}: {
  projects: LocalizedProject[];
  label: string;
  description: string;
  previous: string;
  next: string;
  caseStudy: string;
  liveDemo: string;
  liveWebsite: string;
  openNewTab: string;
}) {
  const t = useTranslations("projects");
  const locale = useLocale();
  const stage = useRef<HTMLElement>(null);
  const { handleLinkClick, consumeReturnSlug } = useProjectTransition();
  const { center, settled, controller } = useProjectWheel(
    stage,
    projects,
    consumeReturnSlug,
  );
  const pointerGesture = useRef<PointerGesture | null>(null);
  const suppressClick = useRef(false);
  const count = projects.length;

  function onPointerDown(event: ReactPointerEvent<HTMLElement>) {
    if (!event.isPrimary || (event.pointerType !== "touch" && event.pointerType !== "pen")) return;
    const target = event.target;
    if (!(target instanceof Element) || target.closest("button, input, select, textarea")) return;
    if (target.closest("a") && !target.closest(".project-wheel-image-link")) return;

    pointerGesture.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastY: event.clientY,
      axis: "pending",
      started: false,
      moved: false,
    };
  }

  function onPointerMove(event: ReactPointerEvent<HTMLElement>) {
    const gesture = pointerGesture.current;
    if (!gesture || gesture.pointerId !== event.pointerId || gesture.axis === "horizontal") return;

    const deltaX = event.clientX - gesture.startX;
    if (gesture.axis === "pending") {
      const totalY = event.clientY - gesture.startY;
      if (Math.max(Math.abs(deltaX), Math.abs(totalY)) < 8) return;
      if (Math.abs(deltaX) > Math.abs(totalY)) {
        gesture.axis = "horizontal";
        return;
      }
      gesture.axis = "vertical";
      if (!controller.current?.beginTouch()) {
        pointerGesture.current = null;
        return;
      }
      gesture.started = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    const movement = gesture.lastY - event.clientY;
    gesture.lastY = event.clientY;
    if (movement !== 0) {
      gesture.moved = true;
      controller.current?.moveTouch(movement);
    }
  }

  function finishPointerGesture(cancelled: boolean, pointerId: number) {
    const gesture = pointerGesture.current;
    if (!gesture || gesture.pointerId !== pointerId) return;
    pointerGesture.current = null;
    if (!gesture.started) return;
    controller.current?.endTouch(cancelled);
    if (!cancelled && gesture.moved) {
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
    }
  }

  function onClickCapture(event: ReactMouseEvent<HTMLElement>) {
    if (!suppressClick.current) return;
    suppressClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || count < 2) return;
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    if (!event.repeat) controller.current?.navigate({ direction: event.key === "ArrowDown" ? 1 : -1 });
  }

  if (!count) return null;
  const active = projectIndex(center, count);
  const current = projects[active];
  const slots = count === 1 ? [center] : [center - 2, center - 1, center, center + 1, center + 2];
  const pictureId = "project-wheel-picture";

  return (
    <section
      className="project-wheel"
      aria-label={label}
      aria-roledescription={t("carousel")}
      ref={stage}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(event) => finishPointerGesture(false, event.pointerId)}
      onPointerCancel={(event) => finishPointerGesture(true, event.pointerId)}
      onLostPointerCapture={(event) => {
        if (event.target === event.currentTarget) finishPointerGesture(true, event.pointerId);
      }}
      onClickCapture={onClickCapture}
    >
      <header className="project-explorer-heading">
        <h1>{label}</h1>
        <p className="sr-only">{description}</p>
      </header>

      <div className="project-wheel-content" id={pictureId}>
        <div className="project-wheel-images">
          <div className="project-wheel-image-mask">
            {slots.map((logical) => {
              const project = projects[projectIndex(logical, count)];
              const image = getProjectCover(project);
              const interactive = logical === settled;
              return (
                <div
                  key={logical}
                  className="project-wheel-image"
                  data-image-slot={logical === center ? "active" : "neighbor"}
                  data-project-preview={interactive ? project.slug : undefined}
                  data-project-transition-image={interactive ? project.slug : undefined}
                  aria-hidden={!interactive}
                  style={slotStyle(logical)}
                >
                  <Image
                    src={image.src}
                    style={{ objectPosition: image.objectPosition }}
                    alt={interactive ? (image.alt?.[locale] ?? project.copy.alt) : ""}
                    fill
                    loading="eager"
                    fetchPriority={logical === center ? "high" : "auto"}
                    sizes="(max-width: 640px) 90vw, (max-width: 1023px) 78vw, 64vw"
                    draggable={false}
                  />
                </div>
              );
            })}
          </div>
          <Link
            className="project-wheel-image-link"
            inert={settled === null}
            href={`/projects/${current.slug}`}
            aria-labelledby="project-wheel-title"
            aria-describedby="project-wheel-summary"
            data-project-slug={current.slug}
            onClick={(event) => {
              const source = event.currentTarget
                .closest<HTMLElement>(".project-wheel-content")
                ?.querySelector<HTMLElement>("[data-project-transition-image]");
              if (source) {
                handleLinkClick(event, {
                  slug: current.slug,
                  href: `/projects/${current.slug}`,
                  source,
                });
              }
            }}
          />
          <div className="project-wheel-titles">
            {slots.map((logical) => (
              <h2
                key={logical}
                className="project-explorer-title"
                id={logical === settled ? "project-wheel-title" : undefined}
                data-title-slot={logical === center ? "active" : "neighbor"}
                aria-hidden={logical !== settled}
                style={slotStyle(logical)}
              >
                <span>{projects[projectIndex(logical, count)].copy.title}</span>
              </h2>
            ))}
          </div>
          {count > 1 && (
            <ProjectIndicator
              projects={projects}
              active={active}
              label={label}
              controls={pictureId}
              onNavigate={(index) => controller.current?.navigate({ index })}
            />
          )}
        </div>
        <div className="project-wheel-metadata">
          <div className="project-explorer-meta" inert={settled === null}>
            <p className="sr-only" id="project-wheel-summary">{current.copy.summary}</p>
            <div className="project-explorer-details">
              <span>{current.copy.category}</span>
              <span>{current.technologies.join(" / ")}</span>
            </div>
            <div className="project-explorer-actions">
              <Link
                href={`/projects/${current.slug}`}
                onClick={(event) => {
                  const source = event.currentTarget
                    .closest<HTMLElement>(".project-wheel-content")
                    ?.querySelector<HTMLElement>("[data-project-transition-image]");
                  if (source) {
                    handleLinkClick(event, {
                      slug: current.slug,
                      href: `/projects/${current.slug}`,
                      source,
                    });
                  }
                }}
              >
                {caseStudy} <span aria-hidden="true">↗</span>
              </Link>
              <a href={current.demoHref} target="_blank" rel="noreferrer">
                {current.linkType === "website" ? liveWebsite : liveDemo} <span aria-hidden="true">↗</span><span className="sr-only"> ({openNewTab})</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="project-explorer-counter" aria-hidden="true">
        <div className="project-wheel-count" style={{ width: `${Math.max(2, String(count).length)}ch` }}>
          {slots.map((logical) => (
            <span key={logical} style={slotStyle(logical)}>{String(projectIndex(logical, count) + 1).padStart(2, "0")}</span>
          ))}
        </div>
        <span className="project-explorer-counter-total">/ {String(count).padStart(2, "0")}</span>
      </div>
      {count > 1 && (
        <>
          <div className="project-wheel-controls">
            <button type="button" aria-label={previous} aria-controls={pictureId} onClick={() => controller.current?.navigate({ direction: -1 })}>↑</button>
            <p className="project-explorer-hint">
              <span className="project-wheel-scroll-hint">{t("scrollHint")}</span>
              <span className="project-wheel-swipe-hint">{t("swipeHint")}</span>
            </p>
            <button type="button" aria-label={next} aria-controls={pictureId} onClick={() => controller.current?.navigate({ direction: 1 })}>↓</button>
          </div>
        </>
      )}
      <p className="sr-only" role="status">
        {settled !== null && t("position", { current: active + 1, total: count, title: current.copy.title })}
      </p>
    </section>
  );
}
