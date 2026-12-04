import Image from "next/image";
import type { ProjectCaseStudyImage, ProjectCaseStudyImageLayout } from "@/data/projects";
import type { Locale } from "@/i18n/routing";

export function ProjectCaseStudyGallery({ images, layout, locale }: { images: readonly ProjectCaseStudyImage[]; layout: ProjectCaseStudyImageLayout; locale: Locale }) {
  if (!images.length) return null;

  return (
    <div
      className='case-study-gallery'
      data-layout={layout}
    >
      {images.map((image, index) => (
        <figure
          className='case-study-gallery-item'
          data-case-study-image-reveal
          key={`${image.src}-${index}`}
        >
          <Image
            src={image.src}
            alt={image.alt[locale]}
            width={image.width}
            height={image.height}
            sizes={
              layout === "pair" || layout === "comparison" || layout === "asymmetric"
                ? "(max-width: 620px) calc(100vw - 2.3rem), (max-width: 900px) 45vw, 34vw"
                : "(max-width: 720px) calc(100vw - 2.3rem), (max-width: 1100px) 80vw, 70vw"
            }
          />
          {image.caption && <figcaption>{image.caption[locale]}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
