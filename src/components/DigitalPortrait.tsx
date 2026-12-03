"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const fragments = [
  { character: "< />", position: "portrait-fragment--one" },
  { character: "{ }", position: "portrait-fragment--two" },
  { character: "0 1", position: "portrait-fragment--three" },
  { character: "◇", position: "portrait-fragment--four" },
  { character: "[ ]", position: "portrait-fragment--five" },
  { character: "+", position: "portrait-fragment--six" },
];

export function DigitalPortrait({ alt }: { alt: string }) {
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      const stage = stageRef.current;
      const artwork = stage?.querySelector<HTMLElement>("[data-portrait-art]");
      const parallax = stage?.querySelector<HTMLElement>("[data-portrait-parallax]");

      media.add("(prefers-reduced-motion: no-preference)", () => {
        if (artwork) {
          gsap.fromTo(
            artwork,
            { autoAlpha: 0, y: 28, scale: 0.96 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 1.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: stage,
                start: "top 82%",
                once: true,
              },
            },
          );
        }

        const particles = stage?.querySelectorAll<HTMLElement>("[data-portrait-particle]");
        particles?.forEach((particle, index) => {
          gsap.to(particle, {
            x: index % 2 === 0 ? 5 : -5,
            y: index % 2 === 0 ? -7 : 7,
            rotation: index % 2 === 0 ? 3 : -3,
            autoAlpha: 0.58,
            duration: 3.8 + (index % 3) * 0.7,
            delay: index * 0.35,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        });

        const connections = stage?.querySelectorAll<SVGPathElement>("[data-portrait-connection]");
        if (connections?.length) {
          gsap.to(connections, {
            opacity: 0.2,
            duration: 2.8,
            stagger: 0.45,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        }
      });

      media.add(
        "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
        () => {
          if (!stage || !parallax) return;

          const moveX = gsap.quickTo(parallax, "x", {
            duration: 0.8,
            ease: "power3.out",
          });
          const moveY = gsap.quickTo(parallax, "y", {
            duration: 0.8,
            ease: "power3.out",
          });
          const onPointerMove = (event: PointerEvent) => {
            const bounds = stage.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            moveX(x * 10);
            moveY(y * 10);
          };
          const resetPosition = () => {
            moveX(0);
            moveY(0);
          };

          stage.addEventListener("pointermove", onPointerMove);
          stage.addEventListener("pointerleave", resetPosition);

          return () => {
            stage.removeEventListener("pointermove", onPointerMove);
            stage.removeEventListener("pointerleave", resetPosition);
          };
        },
      );

      return () => media.revert();
    },
    { scope: stageRef },
  );

  return (
    <figure className="digital-portrait" role="img" aria-label={alt}>
      <div className="digital-portrait-stage" ref={stageRef}>
        <div className="digital-portrait-art" data-portrait-art>
          <div className="digital-portrait-parallax" data-portrait-parallax>
            <Image
              className="digital-portrait-image digital-portrait-image--light"
              src="/resources/img/digital-portrait-light.webp"
              alt=""
              aria-hidden="true"
              width={1122}
              height={1402}
              sizes="(max-width: 620px) 90vw, (max-width: 820px) 42vw, (max-width: 1280px) 44vw, 560px"
              quality={90}
            />
            <Image
              className="digital-portrait-image digital-portrait-image--dark"
              src="/resources/img/digital-portrait-transparent.webp"
              alt=""
              aria-hidden="true"
              width={1122}
              height={1402}
              sizes="(max-width: 620px) 90vw, (max-width: 820px) 42vw, (max-width: 1280px) 44vw, 560px"
              quality={90}
            />
          </div>
        </div>
        <svg
          className="digital-portrait-connections"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M7 17 20 24 30 19" data-portrait-connection />
          <path d="M78 14 88 22 96 18" data-portrait-connection />
          <path d="M4 78 14 72 23 79" data-portrait-connection />
          <path d="M80 82 90 75 97 80" data-portrait-connection />
        </svg>
        {fragments.map(({ character, position }) => (
          <span
            className={`digital-portrait-fragment ${position}`}
            data-portrait-particle
            aria-hidden="true"
            key={position}
          >
            {character}
          </span>
        ))}
      </div>
    </figure>
  );
}
