export const homeSections = [
  { key: "hero", anchor: "top", indexed: true, navigationKey: "home" },
  { key: "projects", anchor: "selected-work", indexed: true, navigationKey: "projects" },
  { key: "expertise", anchor: "expertise", indexed: true, navigationKey: "projects" },
  { key: "about", anchor: "about-me", indexed: true, navigationKey: "about" },
  { key: "contact", anchor: "contact", indexed: false, navigationKey: "contact" },
] as const;

export type HomeSectionId = (typeof homeSections)[number]["key"];
export type IndexedHomeSectionId = Extract<
  (typeof homeSections)[number],
  { indexed: true }
>["key"];

const indexedHomeSections = homeSections.filter((section) => section.indexed);

export function getHomeSectionAnchor(sectionId: HomeSectionId) {
  const section = homeSections.find((entry) => entry.key === sectionId);
  if (!section) throw new Error(`Unknown homepage section: ${sectionId}`);
  return section.anchor;
}

export function getHomeSectionIndex(sectionId: IndexedHomeSectionId) {
  const index = indexedHomeSections.findIndex((section) => section.key === sectionId);

  if (index < 0) {
    throw new Error(`Unknown indexed homepage section: ${sectionId}`);
  }

  return {
    index: String(index + 1).padStart(2, "0"),
    total: String(indexedHomeSections.length).padStart(2, "0"),
  };
}
