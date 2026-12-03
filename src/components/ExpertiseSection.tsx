"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { getHomeSectionAnchor } from "@/data/homeSections";
import type { ExpertiseCopy, ExpertiseId } from "@/data/expertise";
import { SectionIndex } from "./SectionIndex";

type Item = {
  id: ExpertiseId;
  copy: ExpertiseCopy;
  projectLinks: { slug: string; title: string }[];
};

type Props = {
  items: Item[];
  eyebrow: string;
  title: string;
  description: string;
  relatedLabel: string;
  portfolioLabel: string;
  aboutLabel: string;
};

function ExpertiseVisual({ id }: { id: ExpertiseId }) {
  return (
    <svg className="expertise-visual" viewBox="0 0 360 200" fill="none" aria-hidden="true">
      <path className="expertise-visual-grid" d="M0 50H360M0 100H360M0 150H360M60 0V200M120 0V200M180 0V200M240 0V200M300 0V200" />
      {id === "frontend" && <g>
        <rect x="45" y="27" width="211" height="132" rx="4" />
        <path d="M45 47H256M57 37H60M66 37H69M75 37H78M60 65H148V116H60zM162 67H233M162 78H215M162 94H229M162 105H202M111 160V175M190 160V175M94 175H207" />
        <rect className="expertise-visual-accent" x="235" y="74" width="68" height="102" rx="6" />
        <path d="M244 91H294V123H244zM244 135H285M244 145H278M263 166H275" />
      </g>}
      {id === "backend" && <g>
        <rect x="28" y="72" width="88" height="56" rx="4" />
        <path d="M116 100H160M160 100V42H210M160 100H210M160 100V158H210" />
        <rect x="210" y="22" width="116" height="40" rx="4" />
        <rect x="210" y="80" width="116" height="40" rx="4" />
        <rect x="210" y="138" width="116" height="40" rx="4" />
        <circle className="expertise-visual-accent" cx="160" cy="100" r="5" />
        <path d="M46 89H98M46 100H85M46 111H93M228 42H307M228 100H307M228 158H307" />
      </g>}
      {id === "creative" && <g className="expertise-visual-motion">
        <circle cx="180" cy="100" r="65" />
        <rect x="134" y="54" width="92" height="92" transform="rotate(18 180 100)" />
        <path className="expertise-visual-accent" d="M180 22L246 139H114L180 22Z" />
        <circle cx="180" cy="100" r="5" />
        <path d="M66 100H104M256 100H294M180 5V30M180 170V195" />
      </g>}
      {id === "deployment" && <g>
        <rect x="25" y="65" width="80" height="70" rx="4" />
        <rect x="140" y="65" width="80" height="70" rx="4" />
        <rect x="255" y="65" width="80" height="70" rx="4" />
        <path className="expertise-visual-accent" d="M105 100H140M220 100H255M131 94L140 100L131 106M246 94L255 100L246 106" />
        <path d="M45 90L38 100L45 110M85 90L92 100L85 110M68 87L61 113M160 88H200M160 99H200M160 110H185M275 105L285 115L315 85" />
      </g>}
      {id === "problemSolving" && <g>
        <rect x="46" y="25" width="268" height="150" rx="5" />
        <path d="M46 47H314M58 36H61M67 36H70M76 36H79M66 70L76 78L66 86M84 86H118M66 109H165M66 122H132M66 135H151" />
        <circle className="expertise-visual-accent" cx="249" cy="106" r="28" />
        <path className="expertise-visual-accent" d="M269 126L285 142M249 90V107L259 113" />
      </g>}
    </svg>
  );
}

export function ExpertiseSection({ items, eyebrow, title, description, relatedLabel, portfolioLabel, aboutLabel }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const navigatingRef = useRef(false);
  const navigationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let mode = "flow";

    const measure = () => {
      section.dataset.mode = reduced.matches ? "flow" : "pinned";
      section.style.removeProperty("--expertise-distance");
      section.style.removeProperty("--expertise-stage-height");
      const panels = Array.from(section.querySelectorAll<HTMLElement>(".expertise-panel-inner"));
      const maxPanel = Math.max(...panels.map((panel) => panel.scrollHeight));
      const activePanel = section.querySelector<HTMLElement>('.expertise-item[data-active="true"] .expertise-panel');
      const reserve = Math.max(0, maxPanel - (activePanel?.getBoundingClientRect().height ?? 0));
      const fits = stage.offsetHeight + reserve <= window.innerHeight - 100;
      mode = !reduced.matches && fits ? "pinned" : "flow";
      section.dataset.mode = mode;
      if (mode === "pinned") {
        section.style.setProperty("--expertise-stage-height", `${stage.offsetHeight + reserve}px`);
        section.style.setProperty("--expertise-distance", `${window.innerHeight * 0.3 * items.length}px`);
      }
      update();
    };
    const update = () => {
      if (reduced.matches || (navigatingRef.current && mode === "flow")) return;
      const bounds = section.getBoundingClientRect();
      if (bounds.top > window.innerHeight || bounds.bottom < 0) return;
      if (mode === "pinned") {
        const top = Number.parseFloat(getComputedStyle(stage).top) || 0;
        const distance = section.offsetHeight - stage.offsetHeight;
        const progress = Math.max(0, Math.min(0.999999, (top - bounds.top) / distance));
        setActive(Math.floor(progress * items.length));
      } else {
        const buttons = Array.from(section.querySelectorAll<HTMLButtonElement>("[data-expertise-button]"));
        const target = window.innerHeight * 0.42;
        let closest = 0;
        buttons.forEach((button, index) => {
          if (Math.abs(button.getBoundingClientRect().top - target) < Math.abs(buttons[closest].getBoundingClientRect().top - target)) closest = index;
        });
        setActive(closest);
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const interrupt = () => {
      if (navigatingRef.current) {
        window.scrollTo({ top: window.scrollY, behavior: "instant" });
      }
      navigatingRef.current = false;
      if (navigationTimerRef.current) clearTimeout(navigationTimerRef.current);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) interrupt();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("touchstart", interrupt, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    reduced.addEventListener("change", measure);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("touchstart", interrupt);
      window.removeEventListener("keydown", onKeyDown);
      reduced.removeEventListener("change", measure);
      if (navigationTimerRef.current) clearTimeout(navigationTimerRef.current);
    };
  }, [items.length]);

  const navigate = (index: number) => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(index);
      return;
    }
    const button = section.querySelectorAll<HTMLButtonElement>("[data-expertise-button]")[index];
    if (!button) return;
    let top: number;
    if (section.dataset.mode === "pinned") {
      top = section.getBoundingClientRect().top + window.scrollY - (Number.parseFloat(getComputedStyle(stage).top) || 0)
        + (section.offsetHeight - stage.offsetHeight) * (index + 0.5) / items.length;
    } else {
      const currentPanel = section.querySelector<HTMLElement>('.expertise-item[data-active="true"] .expertise-panel');
      const collapse = index > active ? currentPanel?.getBoundingClientRect().height ?? 0 : 0;
      top = button.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.42 - collapse;
      setActive(index);
    }
    navigatingRef.current = true;
    if (navigationTimerRef.current) clearTimeout(navigationTimerRef.current);
    navigationTimerRef.current = setTimeout(() => {
      navigatingRef.current = false;
      window.dispatchEvent(new Event("scroll"));
    }, 1200);
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} className="expertise-section indexed-section" id={getHomeSectionAnchor("expertise")} data-mode="flow" data-active={items[active].id}>
      <div ref={stageRef} className="expertise-stage">
        <div className="container expertise-index">
          <SectionIndex section="expertise" placement="flow" />
        </div>
        <div className="container expertise-layout">
          <div className="expertise-heading">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="section-heading">{title}</h2>
            <p className="expertise-intro">{description}</p>
            <div className="expertise-visual-frame" key={items[active].id}>
              <span className="expertise-visual-index">{String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
              <ExpertiseVisual id={items[active].id} />
            </div>
          </div>
          <div className="expertise-list">
            {items.map((item, index) => (
              <div className="expertise-item" key={item.id} data-active={index === active}>
                <h3>
                  <button type="button" data-expertise-button aria-expanded={index === active} aria-controls={`expertise-panel-${item.id}`} onClick={() => navigate(index)}>
                    <span className="expertise-number">{String(index + 1).padStart(2, "0")}</span>
                    <span>{item.copy.title}</span>
                    <span className="expertise-arrow" aria-hidden="true">{index === active ? "−" : "+"}</span>
                  </button>
                </h3>
                <div className="expertise-panel" id={`expertise-panel-${item.id}`} inert={index !== active}>
                  <div className="expertise-panel-inner">
                    <p>{item.copy.description}</p>
                    <ul className="expertise-technologies" aria-label={item.copy.title}>
                      {item.copy.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                    <div className="expertise-related">
                      <span>{relatedLabel}</span>
                      {item.id === "creative" && <span>{portfolioLabel}</span>}
                      {item.projectLinks.map((project) => <Link key={project.slug} href={`/projects/${project.slug}`}>{project.title} ↗</Link>)}
                      {item.id === "problemSolving" && <Link href="/about">{aboutLabel} ↗</Link>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
