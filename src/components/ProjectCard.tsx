import type { Project } from "@/data/projects";
import Image from "next/image";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="project">
      <figure>
        <a href={project.href} target="_blank" rel="noreferrer">
          <Image
            src={project.image}
            alt={project.alt}
            width={project.width}
            height={project.height}
          />
        </a>
      </figure>
      {project.description && <p className="project-description">{project.description}</p>}
      <a href={project.href} target="_blank" rel="noreferrer">
        <button type="button">
          <span>Demo</span>
        </button>
      </a>
    </div>
  );
}
