import Image from "next/image";
import type {
  ProjectCaseStudyImage,
  ProjectCaseStudyImageLayout,
} from "@/data/projects";
import type { Locale } from "@/i18n/routing";

export function ProjectCaseStudyGallery({
  images,
  layout,
  locale,
}: {
  images: readonly ProjectCaseStudyImage[];
  layout: ProjectCaseStudyImageLayout;
  locale: Locale;
}) {
  if (!images.length) return null;

  return (
    <div className="case-study-gallery" data-layout={layout}>
      {images.map((image, index) => (
        <figure className="case-study-gallery-item" key={`${image.src}-${index}`}>
          <Image
            src={image.src}
            alt={image.alt[locale]}
            width={image.width}
            height={image.height}
            sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 44vw"
          />
        </figure>
      ))}
    </div>
  );
}
