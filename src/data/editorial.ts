import en from "@/messages/editorial/en.json";
import it from "@/messages/editorial/it.json";
import es from "@/messages/editorial/es.json";
import type { Locale } from "@/i18n/routing";
import type { ProjectSlug } from "./projects";

export type EditorialSection = {
  label: string;
  heading: string;
  paragraphs: readonly string[];
  highlights?: readonly string[];
  gallery?: boolean;
};

type ProjectEditorial = {
  sections: readonly EditorialSection[];
};

export const editorial: Record<Locale, Record<ProjectSlug, ProjectEditorial>> = {
  en,
  it,
  es,
};
