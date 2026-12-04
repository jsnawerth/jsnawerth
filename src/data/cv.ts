import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { routing, type Locale } from "@/i18n/routing";

export type CvDocument = {
  language: Locale;
  documentUrl: string;
  previewUrl: string | null;
  labels: Record<Locale, string>;
  available: boolean;
  fileSize?: number;
};

const languageLabels: Record<Locale, Record<Locale, string>> = {
  en: { en: "English", it: "Inglese", es: "Inglés" },
  it: { en: "Italian", it: "Italiano", es: "Italiano" },
  es: { en: "Spanish", it: "Spagnolo", es: "Español" },
};

export function getCvDocuments(): CvDocument[] {
  return routing.locales.map((language) => {
    const documentUrl = `/resources/documents/cv/jerry-nawerth-cv-${language}.pdf`;
    const previewUrl = `/resources/documents/cv/cv-preview-${language}.webp`;
    const documentPath = join(process.cwd(), "public", documentUrl.slice(1));
    const previewPath = join(process.cwd(), "public", previewUrl.slice(1));
    const available = existsSync(documentPath);
    return {
      language,
      documentUrl,
      previewUrl: existsSync(previewPath) ? previewUrl : null,
      labels: languageLabels[language],
      available,
      fileSize: available ? statSync(documentPath).size : undefined,
    };
  });
}
