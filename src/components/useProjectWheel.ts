"use client";

import { useLayoutEffect, useRef, useState, type RefObject } from "react";

type Direction = -1 | 1;
export type Navigation = { index: number } | { direction: Direction };

const historyKey = "jsnvProjectSlug";
const settleDelay = 155;
const maxWheelLead = 2;
const wheelPixelsPerProject = 170;
const minTouchPixelsPerProject = 250;
const maxTouchPixelsPerProject = 350;

export function projectIndex(logical: number, count: number) {
  return count ? ((logical % count) + count) % count : 0;
}

type Controller = {
  navigate: (intent: Navigation) => void;
  beginTouch: () => boolean;
  moveTouch: (pixels: number) => void;
  endTouch: (cancelled: boolean) => void;
};

type Snapshot = { center: number; settled: number | null };

export function useProjectWheel(
  stage: RefObject<HTMLElement | null>,
  projects: readonly { slug: string }[],
  consumeReturnSlug: () => string | null,
) {
  const controller = useRef<Controller | null>(null);
  const [snapshot, setSnapshot] = useState<Snapshot>({ center: 0, settled: 0 });

  useLayoutEffect(() => {
    const root = stage.current;
    const count = projects.length;
    if (!root || !count) return;
    const element = root;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-height: 540px)");
    const stored = consumeReturnSlug() ?? window.history.state?.[historyKey];
    let position = Math.max(0, projects.findIndex((project) => project.slug === stored));
    const initialSlug = projects[projectIndex(position, count)].slug;
    if (window.history.state?.[historyKey] !== initialSlug) {
      window.history.replaceState(
        { ...window.history.state, [historyKey]: initialSlug },
        "",
      );
    }
    let target = position;
    let phase: "idle" | "wheel" | "touch" | "snap" = "idle";
    let lastInput = 0;
    let lastFrame: number | null = null;
    let lastWheelDirection = 0;
    let frame = 0;
    let reducedWheelDelta = 0;
    let reducedWheelUsed = false;
    let reducedTouch = 0;
    let touchPixelsPerProject = minTouchPixelsPerProject;
    let lastPaintedPosition = position;
    let published: Snapshot = { center: 0, settled: 0 };

    function paint(settled: number | null) {
      const center = Math.round(position);
      const movement = position - lastPaintedPosition;
      const distortion = phase === "idle"
        ? 0
        : Math.min(1, 0.28 + Math.abs(target - position) * 1.25 + Math.abs(movement) * 7);
      element.style.setProperty("--wheel-position", String(position));
      element.style.setProperty("--wheel-scale-x", (1 + distortion * 0.035).toFixed(3));
      element.style.setProperty("--wheel-scale-y", (1 - distortion * 0.16).toFixed(3));
      element.style.setProperty("--wheel-blur", `${(distortion * 0.9).toFixed(2)}px`);
      element.style.setProperty("--wheel-skew", `${(Math.sign(movement) * distortion * 2.5).toFixed(2)}deg`);
      lastPaintedPosition = position;
      if (published.center !== center || published.settled !== settled) {
        published = { center, settled };
        setSnapshot(published);
      }
    }

    function finish(logical: number) {
      position = logical;
      target = position;
      phase = "idle";
      lastFrame = null;
      paint(position);
      const slug = projects[projectIndex(position, count)].slug;
      if (window.history.state?.[historyKey] !== slug) {
        window.history.replaceState({ ...window.history.state, [historyKey]: slug }, "");
      }
    }

    function tick(now: number) {
      frame = 0;
      const seconds = lastFrame === null ? 1 / 60 : Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;

      if (phase === "wheel" && now - lastInput >= settleDelay) {
        target = Math.round(position);
        phase = "snap";
      }

      const response = phase === "touch" ? 48 : phase === "snap" ? 11 : 19;
      position += (target - position) * (1 - Math.exp(-response * seconds));
      if (phase === "snap" && Math.abs(target - position) < 0.008) {
        finish(target);
        return;
      }

      paint(null);
      if (phase !== "touch" || Math.abs(target - position) > 0.001) {
        frame = requestAnimationFrame(tick);
      } else {
        lastFrame = null;
      }
    }

    function wake() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    function startMotion() {
      if (published.settled === null) return;
      const focused = document.activeElement;
      if (focused instanceof HTMLElement && focused.closest(".project-wheel-content")) {
        element.focus({ preventScroll: true });
      }
      paint(null);
    }

    function navigate(intent: Navigation) {
      if (element.dataset.projectTransitioning === "true" || count < 2) return;
      const nearest = Math.round(position);
      let destination: number;
      if ("direction" in intent) {
        destination = nearest + intent.direction;
      } else {
        const forward = projectIndex(intent.index - position, count);
        const delta = forward <= count - forward ? forward : forward - count;
        destination = Math.round(position + delta);
      }
      if (destination === position && phase === "idle") return;
      if (reduced.matches || compact.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        finish(destination);
        return;
      }
      startMotion();
      phase = "snap";
      target = destination;
      wake();
    }

    function onWheel(event: WheelEvent) {
      if (element.dataset.projectTransitioning === "true" || count < 2 || compact.matches ||
        event.ctrlKey || event.metaKey || event.shiftKey ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

      if (event.cancelable) event.preventDefault();
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1);
      const now = performance.now();

      if (reduced.matches) {
        if (now - lastInput > settleDelay) {
          reducedWheelDelta = 0;
          reducedWheelUsed = false;
        }
        lastInput = now;
        if (reducedWheelUsed) return;
        reducedWheelDelta += delta;
        if (Math.abs(reducedWheelDelta) >= 55) {
          reducedWheelUsed = true;
          navigate({ direction: reducedWheelDelta > 0 ? 1 : -1 });
        }
        return;
      }

      const direction = Math.sign(delta);
      if (phase !== "wheel" || direction !== lastWheelDirection) target = position;
      startMotion();
      phase = "wheel";
      lastInput = now;
      lastWheelDirection = direction;
      const lead = Math.max(-maxWheelLead, Math.min(maxWheelLead, target - position + delta / wheelPixelsPerProject));
      target = position + lead;
      wake();
    }

    controller.current = {
      navigate,
      beginTouch() {
        if (element.dataset.projectTransitioning === "true" || count < 2 || compact.matches) return false;
        if (reduced.matches) {
          reducedTouch = 0;
          return true;
        }
        startMotion();
        phase = "touch";
        target = position;
        touchPixelsPerProject = Math.max(minTouchPixelsPerProject, Math.min(maxTouchPixelsPerProject, element.clientHeight * 0.4));
        return true;
      },
      moveTouch(pixels) {
        if (reduced.matches) {
          reducedTouch += pixels;
          return;
        }
        if (phase !== "touch") return;
        target += pixels / touchPixelsPerProject;
        wake();
      },
      endTouch(cancelled) {
        if (reduced.matches) {
          if (!cancelled && Math.abs(reducedTouch) >= 44) navigate({ direction: reducedTouch > 0 ? 1 : -1 });
          return;
        }
        if (phase !== "touch") return;
        target = Math.round(cancelled ? position : target);
        phase = "snap";
        wake();
      },
    };

    function onPreferenceChange() {
      if ((reduced.matches || compact.matches) && phase !== "idle") {
        cancelAnimationFrame(frame);
        frame = 0;
        finish(Math.round(position));
      }
    }

    paint(position);
    element.addEventListener("wheel", onWheel, { passive: false });
    reduced.addEventListener("change", onPreferenceChange);
    compact.addEventListener("change", onPreferenceChange);
    return () => {
      controller.current = null;
      cancelAnimationFrame(frame);
      element.removeEventListener("wheel", onWheel);
      reduced.removeEventListener("change", onPreferenceChange);
      compact.removeEventListener("change", onPreferenceChange);
    };
  }, [consumeReturnSlug, projects, stage]);

  return { ...snapshot, controller };
}
