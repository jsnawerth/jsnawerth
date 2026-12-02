"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { AnchorHTMLAttributes, PointerEvent, ReactNode } from "react";
import { Link } from "@/i18n/navigation";

type Props = {
  children: ReactNode;
  href: string;
  className?: string;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">;

export function MagneticLink({
  children,
  href,
  className,
  external = false,
  ...props
}: Props) {
  const reduceMotion = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });

  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 8);
    y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 8);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  const linkProps = {
    className,
    onPointerMove: move,
    onPointerLeave: reset,
    ...props,
  };

  return (
    <motion.span className="magnetic-wrap" style={{ x, y }}>
      {external ? (
        <a href={href} target="_blank" rel="noreferrer" {...linkProps}>
          {children}
        </a>
      ) : (
        <Link href={href} {...linkProps}>
          {children}
        </Link>
      )}
    </motion.span>
  );
}
