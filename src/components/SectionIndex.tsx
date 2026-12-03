import { getHomeSectionIndex, type IndexedHomeSectionId } from "@/data/homeSections";

export function SectionIndex({
  section,
  placement = "anchored",
}: {
  section: IndexedHomeSectionId;
  placement?: "anchored" | "flow";
}) {
  const { index, total } = getHomeSectionIndex(section);

  return (
    <span
      className={`section-index${placement === "flow" ? " section-index--flow" : ""}`}
      aria-hidden="true"
    >
      {index} / {total}
    </span>
  );
}
