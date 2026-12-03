"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function CaseStudyMotion({ children }: { children: ReactNode }) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = scopeRef.current;
      if (!scope) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = scope.querySelectorAll<HTMLElement>("[data-case-study-reveal]");
        targets.forEach((target) => {
          gsap.fromTo(
            target,
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.72,
              ease: "power2.out",
              scrollTrigger: {
                trigger: target,
                start: "top 88%",
                once: true,
              },
            },
          );
        });
      });

      return () => media.revert();
    },
    { scope: scopeRef },
  );

  return <div className="case-study-motion" ref={scopeRef}>{children}</div>;
}
