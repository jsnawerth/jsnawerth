"use client";

import { useEffect, useRef, useState } from "react";
import type { AboutMilestone } from "@/data/about";

export function AboutTimeline({ eyebrow, title, label, note, milestones }: {
  eyebrow: string;
  title: string;
  label: string;
  note: string;
  milestones: AboutMilestone[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let frame = 0;
    const update = () => {
      const entries = Array.from(section.querySelectorAll<HTMLElement>("[data-milestone]"));
      if (!entries.length) return;
      const marker = window.innerHeight * 0.4;
      let index = 0;
      entries.forEach((entry, i) => {
        if (entry.getBoundingClientRect().top <= marker) index = i;
      });
      setActive(index);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const navigate = (index: number) => {
    const target = sectionRef.current?.querySelectorAll<HTMLElement>("[data-milestone]")[index];
    if (!target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const offset = Math.min(window.innerHeight * 0.3, 220);
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <section className="about-timeline" ref={sectionRef} aria-labelledby="about-timeline-title" data-active={active}>
      <div className="container">
        <div className="about-section-heading">
          <span className="about-kicker">02 / 05</span>
          <div><p className="eyebrow">{eyebrow}</p><h2 id="about-timeline-title" className="section-heading">{title}</h2><p className="about-timeline-note">{note}</p></div>
        </div>
        <div className="about-timeline-layout">
          <div className="about-timeline-rail">
            <div className="about-timeline-year" aria-hidden="true" key={milestones[active].year}>{milestones[active].year}</div>
            <nav aria-label={label}>
              {milestones.map((milestone, index) => (
                <button key={milestone.year} type="button" aria-current={index === active ? "step" : undefined} onClick={() => navigate(index)}>
                  <span>{milestone.year}</span><span>{milestone.title}</span>
                </button>
              ))}
            </nav>
          </div>
          <div className="about-timeline-entries">
            {milestones.map((milestone, index) => (
              <article className="about-milestone" data-milestone key={milestone.year} data-active={index === active}>
                <span className="about-milestone-year">{milestone.year}</span>
                <h3>{milestone.title}</h3>
                <p>{milestone.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
