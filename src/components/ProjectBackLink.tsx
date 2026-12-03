"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { MagneticLink } from "./MagneticLink";
import { useProjectTransition } from "./ProjectTransitionProvider";

export function ProjectBackLink({
  slug,
  children,
  ...props
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children"> & {
  slug: string;
  children: ReactNode;
}) {
  const { handleLinkClick } = useProjectTransition();

  return (
    <MagneticLink
      {...props}
      href="/projects"
      onClick={(event) => {
        const source = document.getElementById("project-hero-image");
        if (source) {
          handleLinkClick(event, {
            slug,
            href: "/projects",
            source,
            restoreProjectSlug: slug,
          });
        }
      }}
    >
      {children}
    </MagneticLink>
  );
}
