"use client";

import Image from "next/image";
import { useState } from "react";
import type { CvDocument } from "@/data/cv";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/data/site";

export function CvSection({
  documents,
  locale,
  labels,
}: {
  documents: CvDocument[];
  locale: Locale;
  labels: { language: string; preview: string; view: string; download: string; unavailable: string; openNewTab: string; contact: string };
}) {
  const available = documents.filter((document) => document.available);
  const [language, setLanguage] = useState<Locale>(available.find((document) => document.language === locale)?.language ?? available[0]?.language ?? locale);
  const selected = available.find((document) => document.language === language) ?? available[0];

  if (!selected) return <p>{labels.unavailable}</p>;

  return (
    <div className='about-cv-layout'>
      <div className='about-cv-content'>
        {available.length > 1 ? (
          <label className='about-cv-language'>
            <span>{labels.language}</span>
            <select
              value={selected.language}
              onChange={(event) => setLanguage(event.target.value as Locale)}
            >
              {available.map((document) => (
                <option
                  key={document.language}
                  value={document.language}
                >
                  {document.labels[locale]}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <p>
            {labels.language}: {selected.labels[locale]}
          </p>
        )}
        <div className='about-cv-actions'>
          <a
            className='text-link'
            href={selected.documentUrl}
            target='_blank'
            rel='noreferrer'
            hrefLang={selected.language}
          >
            {labels.view} <span aria-hidden='true'>↗</span>
            <span className='sr-only'> ({labels.openNewTab})</span>
          </a>
          <a
            className='text-link'
            href={selected.documentUrl}
            download={`jerry-nawerth-cv-${selected.language}.pdf`}
            hrefLang={selected.language}
          >
            {labels.download} <span aria-hidden='true'>↓</span>
          </a>
        </div>
        <div className='about-cv-actions'>
          <a
            className='text-link'
            href={`mailto:${siteConfig.email}`}
          >
            {siteConfig.email} <span aria-hidden='true'>↗</span>
          </a>
          <Link
            className='text-link'
            href='/contact'
          >
            {labels.contact} <span aria-hidden='true'>↗</span>
          </Link>
        </div>
      </div>
      {selected.previewUrl && (
        <a
          className='about-cv-preview'
          href={selected.documentUrl}
          target='_blank'
          rel='noreferrer'
          hrefLang={selected.language}
          aria-label={`${labels.view}: ${selected.labels[locale]} (${labels.openNewTab})`}
        >
          <Image
            src={selected.previewUrl}
            alt={`${labels.preview}: ${selected.labels[locale]}`}
            width={1000}
            height={1415}
            sizes='(max-width: 820px) 80vw, 320px'
          />
        </a>
      )}
    </div>
  );
}
