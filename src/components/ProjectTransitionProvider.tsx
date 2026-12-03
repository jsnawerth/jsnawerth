"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "@/i18n/navigation";

type TransitionRequest = {
  slug: string;
  href: string;
  source: HTMLElement;
  restoreProjectSlug?: string;
};

type ActiveTransition = {
  slug: string;
  href: string;
  expectedPath: string;
  startPath: string;
  frame: HTMLDivElement;
  source: HTMLElement;
  sourceController: HTMLElement;
  sourceVisibility: string;
  destinationImage?: HTMLImageElement;
  destinationVisibility?: string;
  animatedElements: HTMLElement[];
  timeline?: gsap.core.Timeline;
  observer?: MutationObserver;
  timeout?: number;
  resumeSource?: () => void;
};

type ProjectTransitionContextValue = {
  handleLinkClick: (
    event: ReactMouseEvent<HTMLAnchorElement>,
    request: TransitionRequest,
  ) => void;
  consumeReturnSlug: () => string | null;
};

const ProjectTransitionContext = createContext<ProjectTransitionContextValue | null>(null);

function isModifiedClick(event: ReactMouseEvent<HTMLAnchorElement>) {
  return (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.currentTarget.target === "_blank" ||
    event.currentTarget.hasAttribute("download")
  );
}

function getDestinationImage(slug: string) {
  const element = Array.from(
    document.querySelectorAll<HTMLElement>("[data-project-transition-image]"),
  ).find((candidate) => candidate.dataset.projectTransitionImage === slug);
  const image = element?.querySelector("img");
  return element && image ? { element, image } : null;
}

function clearAnimatedElements(elements: HTMLElement[]) {
  if (!elements.length) return;
  gsap.set(elements, { clearProps: "opacity,visibility,transform" });
}

function cleanupTransition(transition: ActiveTransition) {
  window.clearTimeout(transition.timeout);
  transition.observer?.disconnect();
  transition.timeline?.kill();
  transition.resumeSource?.();
  if (transition.source.isConnected) {
    transition.source.style.visibility = transition.sourceVisibility;
    delete transition.sourceController.dataset.projectTransitioning;
  }
  if (transition.destinationImage?.isConnected) {
    transition.destinationImage.style.visibility = transition.destinationVisibility ?? "";
  }
  clearAnimatedElements(transition.animatedElements);
  transition.frame.remove();
  if (document.documentElement.dataset.projectTransition === "active") {
    delete document.documentElement.dataset.projectTransition;
  }
}

function pathMatches(pathname: string, expectedPath: string) {
  return pathname === expectedPath || pathname.endsWith(expectedPath);
}

function scrollToTopImmediately() {
  const root = document.documentElement;
  const previousBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  root.style.scrollBehavior = previousBehavior;
}

async function waitForStableRect(element: HTMLElement) {
  await document.fonts.ready;
  let previous: DOMRect | null = null;

  for (let attempt = 0; attempt < 10; attempt += 1) {
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    if (!element.isConnected) return null;

    const rect = element.getBoundingClientRect();
    if (
      previous &&
      Math.abs(rect.x - previous.x) < 0.25 &&
      Math.abs(rect.y - previous.y) < 0.25 &&
      Math.abs(rect.width - previous.width) < 0.25 &&
      Math.abs(rect.height - previous.height) < 0.25
    ) {
      return rect;
    }
    previous = rect;
  }

  return null;
}

function createImageLayer(sourceImage: HTMLImageElement) {
  const imageStyle = getComputedStyle(sourceImage);
  const image = sourceImage.cloneNode(false) as HTMLImageElement;
  image.removeAttribute("srcset");
  image.removeAttribute("sizes");
  image.src = sourceImage.currentSrc || sourceImage.src;
  image.alt = "";
  image.draggable = false;
  image.style.cssText = [
    "position:absolute",
    "inset:0",
    "width:100%",
    "height:100%",
    `object-fit:${imageStyle.objectFit}`,
    `object-position:${imageStyle.objectPosition}`,
    "transform:none",
  ].join(";");
  return image;
}

function createTransitionFrame(source: HTMLElement) {
  const sourceImage = source.querySelector("img");
  if (!sourceImage || !sourceImage.complete || !sourceImage.naturalWidth) return null;

  const rect = source.getBoundingClientRect();
  if (rect.width < 1 || rect.height < 1) return null;

  const sourceStyle = getComputedStyle(source);
  const radius = sourceStyle.borderTopLeftRadius;
  const scaleRadius = source.hasAttribute("data-project-transition-scale-radius");
  const scaleX = source.offsetWidth ? rect.width / source.offsetWidth : 1;
  const scaleY = source.offsetHeight ? rect.height / source.offsetHeight : 1;
  const scaledRadius =
    scaleRadius && /^\d+(?:\.\d+)?px$/.test(radius)
      ? `${Number.parseFloat(radius) * Math.min(scaleX, scaleY)}px`
      : sourceStyle.borderRadius;
  const frame = document.createElement("div");
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = [
    "position:fixed",
    `left:${rect.left}px`,
    `top:${rect.top}px`,
    `width:${rect.width}px`,
    `height:${rect.height}px`,
    `border-radius:${scaledRadius}`,
    "overflow:hidden",
    "pointer-events:none",
    "z-index:10000",
    `background:${sourceStyle.backgroundColor}`,
    "will-change:left,top,width,height,border-radius",
  ].join(";");
  frame.append(createImageLayer(sourceImage));
  return frame;
}

function suspendNextProject(source: HTMLElement) {
  const section = source.closest<HTMLElement>(".case-study-next");
  if (!section) return undefined;
  const triggers = ScrollTrigger.getAll().filter((trigger) => trigger.trigger === section);
  triggers.forEach((trigger) => trigger.disable(false));
  return () => {
    if (section.isConnected) triggers.forEach((trigger) => trigger.enable(false));
  };
}

function getExitElements(source: HTMLElement) {
  const project = source.closest<HTMLElement>(".featured-project");
  if (project) {
    const elements = Array.from(
      project.querySelectorAll<HTMLElement>(
        ".featured-title-label,.featured-summary,.featured-caption,.featured-technologies",
      ),
    );
    const overlay = document.querySelector<HTMLElement>(
      ".featured-overlay-copy[data-current]",
    );
    if (overlay) elements.push(overlay);
    return elements;
  }

  const wheel = source.closest<HTMLElement>(".project-wheel");
  if (wheel) {
    return Array.from(
      wheel.querySelectorAll<HTMLElement>(
        ".project-wheel-titles,.project-wheel-metadata,.project-indicator," +
          ".project-wheel-controls,.project-explorer-counter,.project-explorer-heading",
      ),
    );
  }

  const nextProject = source.closest<HTMLElement>(".case-study-next");
  if (nextProject) {
    const content = nextProject.querySelector<HTMLElement>(".case-study-next-content");
    return content ? [content] : [];
  }

  return [];
}

function waitForDestination(transition: ActiveTransition) {
  return new Promise<ReturnType<typeof getDestinationImage>>((resolve) => {
    let watchedImage: HTMLImageElement | null = null;
    let onLoad: (() => void) | null = null;
    let onError: (() => void) | null = null;
    const finish = (result: ReturnType<typeof getDestinationImage>) => {
      transition.observer?.disconnect();
      window.clearTimeout(transition.timeout);
      if (watchedImage && onLoad && onError) {
        watchedImage.removeEventListener("load", onLoad);
        watchedImage.removeEventListener("error", onError);
      }
      resolve(result);
    };
    const check = () => {
      const destination = getDestinationImage(transition.slug);
      if (!destination) return false;
      if (transition.destinationImage !== destination.image) {
        transition.destinationImage = destination.image;
        transition.destinationVisibility = destination.image.style.visibility;
        destination.image.style.visibility = "hidden";
      }
      if (destination.image.complete) {
        finish(destination.image.naturalWidth ? destination : null);
        return true;
      }
      if (watchedImage !== destination.image) {
        if (watchedImage && onLoad && onError) {
          watchedImage.removeEventListener("load", onLoad);
          watchedImage.removeEventListener("error", onError);
        }
        watchedImage = destination.image;
        onLoad = () => {
          const current = getDestinationImage(transition.slug);
          finish(current?.image === watchedImage ? current : null);
        };
        onError = () => finish(null);
        watchedImage.addEventListener("load", onLoad, { once: true });
        watchedImage.addEventListener("error", onError, { once: true });
      }
      return true;
    };

    transition.observer = new MutationObserver(() => check());
    transition.observer.observe(document.body, {
      attributes: true,
      childList: true,
      subtree: true,
    });
    transition.timeout = window.setTimeout(() => finish(null), 4200);
    check();
  });
}

export function ProjectTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const active = useRef<ActiveTransition | null>(null);
  const pendingReturnSlug = useRef<string | null>(null);
  const consumeReturnSlug = useCallback(() => {
    const slug = pendingReturnSlug.current;
    pendingReturnSlug.current = null;
    return slug;
  }, []);

  const handleLinkClick = useCallback(
    (event: ReactMouseEvent<HTMLAnchorElement>, request: TransitionRequest) => {
      if (active.current) {
        event.preventDefault();
        return;
      }
      if (isModifiedClick(event)) return;

      const linkUrl = new URL(event.currentTarget.href, window.location.href);
      if (
        linkUrl.origin !== window.location.origin ||
        !linkUrl.pathname.endsWith(request.href)
      ) {
        return;
      }

      if (request.restoreProjectSlug) {
        pendingReturnSlug.current = request.restoreProjectSlug;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const frame = createTransitionFrame(request.source);
      if (!frame) return;

      event.preventDefault();
      const sourceStyle = request.source.style.visibility;
      const expectedPath = request.href;
      const transition: ActiveTransition = {
        slug: request.slug,
        href: request.href,
        expectedPath,
        startPath: pathname,
        frame,
        source: request.source,
        sourceController:
          request.source.closest<HTMLElement>(".project-wheel") ?? request.source,
        sourceVisibility: sourceStyle,
        animatedElements: getExitElements(request.source),
        resumeSource: suspendNextProject(request.source),
      };
      active.current = transition;
      document.documentElement.dataset.projectTransition = "active";
      request.source.style.visibility = "hidden";
      transition.sourceController.dataset.projectTransitioning = "true";
      document.body.append(frame);
      router.prefetch(request.href);

      transition.timeout = window.setTimeout(() => {
        if (active.current !== transition) return;
        if (pathname === transition.startPath) {
          if (pendingReturnSlug.current === request.restoreProjectSlug) {
            pendingReturnSlug.current = null;
          }
          cleanupTransition(transition);
          active.current = null;
        }
      }, 5000);

      transition.timeline = gsap.timeline({
        onComplete: () => router.push(request.href),
      });
      if (transition.animatedElements.length) {
        transition.timeline.to(
          transition.animatedElements,
          {
            autoAlpha: 0,
            y: 10,
            duration: 0.17,
            stagger: 0.012,
            ease: "power2.in",
          },
          0,
        );
      } else {
        transition.timeline.to(frame, {
          scale: 1.025,
          duration: 0.17,
          ease: "power2.in",
        });
      }
    },
    [pathname, router],
  );

  useLayoutEffect(() => {
    const transition = active.current;
    if (!transition) return;
    if (!pathMatches(pathname, transition.expectedPath)) {
      if (!pathMatches(pathname, transition.startPath)) {
        cleanupTransition(transition);
        active.current = null;
      }
      return;
    }

    window.clearTimeout(transition.timeout);
    transition.timeout = undefined;
    scrollToTopImmediately();
    void waitForDestination(transition).then(async (destination) => {
      if (active.current !== transition) return;
      if (!destination) {
        console.warn(`Project transition destination image was unavailable for "${transition.slug}".`);
        cleanupTransition(transition);
        active.current = null;
        return;
      }

      const destinationLayer = createImageLayer(destination.image);
      let decodeTimeout: number | undefined;
      try {
        await Promise.race([
          destinationLayer.decode(),
          new Promise<never>((_, reject) => {
            decodeTimeout = window.setTimeout(() => reject(new Error("Image decoding timed out")), 4200);
          }),
        ]);
      } catch (error) {
        console.warn("Project transition image could not be decoded:", error);
        if (active.current === transition) {
          cleanupTransition(transition);
          active.current = null;
        }
        return;
      } finally {
        window.clearTimeout(decodeTimeout);
      }
      if (active.current !== transition) return;
      const targetRect = await waitForStableRect(destination.element);
      if (active.current !== transition) return;
      if (!targetRect || targetRect.width < 1 || targetRect.height < 1) {
        console.warn(`Project transition destination could not be measured for "${transition.slug}".`);
        cleanupTransition(transition);
        active.current = null;
        return;
      }

      destinationLayer.style.opacity = "0";
      destinationLayer.style.maskImage =
        "linear-gradient(to right, #000 0%, #000 40%, transparent 60%, transparent 100%)";
      destinationLayer.style.maskSize = "250% 100%";
      destinationLayer.style.maskPosition = "100% 0%";
      transition.frame.append(destinationLayer);

      const title =
        document.getElementById("project-hero-title") ??
        document.querySelector(".project-wheel-titles #project-wheel-title");
      const metadata =
        document.getElementById("project-hero-meta") ??
        document.querySelector(".project-wheel-metadata");
      const revealElements = [title, metadata].filter(
        (element): element is HTMLElement => element instanceof HTMLElement,
      );
      transition.animatedElements.push(...revealElements);
      if (revealElements.length) {
        gsap.set(revealElements, { autoAlpha: 0, y: 18 });
      }

      const timeline = gsap.timeline({
        onComplete: () => {
          const heading = document.getElementById("project-hero-title");
          const returnLink = document.querySelector<HTMLElement>(
            ".project-wheel-image-link",
          );
          cleanupTransition(transition);
          active.current = null;
          (heading ?? returnLink)?.focus({ preventScroll: true });
        },
      });
      transition.timeline = timeline;
      timeline.to(
        transition.frame,
        {
          left: targetRect.left,
          top: targetRect.top,
          width: targetRect.width,
          height: targetRect.height,
          scale: 1,
          borderRadius: getComputedStyle(destination.element).borderRadius,
          duration: 0.76,
          ease: "power3.inOut",
        },
        0,
      );
      timeline.to(destinationLayer, { opacity: 1, duration: 0.1, ease: "none" }, 0.15);
      timeline.to(
        destinationLayer,
        { maskPosition: "0% 0%", duration: 0.5, ease: "power1.inOut" },
        0.15,
      );
      if (revealElements.length) {
        timeline.to(
          revealElements,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.38,
            stagger: 0.06,
            ease: "power2.out",
          },
          0.18,
        );
      }
    });
  }, [pathname]);

  useLayoutEffect(
    () => () => {
      if (active.current) cleanupTransition(active.current);
      active.current = null;
    },
    [],
  );

  const contextValue = useMemo(
    () => ({ handleLinkClick, consumeReturnSlug }),
    [consumeReturnSlug, handleLinkClick],
  );
  return (
    <ProjectTransitionContext.Provider value={contextValue}>
      {children}
    </ProjectTransitionContext.Provider>
  );
}

export function useProjectTransition() {
  const context = useContext(ProjectTransitionContext);
  if (!context) {
    throw new Error("useProjectTransition must be used within ProjectTransitionProvider");
  }
  return context;
}
