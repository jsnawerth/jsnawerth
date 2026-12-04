"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useRef, type PointerEvent } from "react";

export function ProjectImage({
  src,
  alt,
  width,
  height,
  sizes = "(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 60vw",
  transitionSlug,
  transitionId,
  transitionScaleRadius = false,
  disablePointerMotion = false,
  eager = false,
  objectPosition,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  transitionSlug: string;
  transitionId?: string;
  transitionScaleRadius?: boolean;
  disablePointerMotion?: boolean;
  eager?: boolean;
  objectPosition?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 100, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 100, damping: 20 });

  const moveImage = (event: PointerEvent<HTMLDivElement>) => {
    if (disablePointerMotion || reduceMotion || event.pointerType !== "mouse" || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * 7);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * 7);
  };

  return (
    <div
      id={transitionId}
      data-project-transition-image={transitionSlug}
      data-project-transition-scale-radius={transitionScaleRadius || undefined}
      ref={containerRef}
      className='project-image'
      onPointerMove={moveImage}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <motion.div
        className='project-image-inner'
        style={{ x, y }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          loading={eager ? "eager" : undefined}
          sizes={sizes}
          style={{ objectPosition }}
        />
      </motion.div>
    </div>
  );
}
