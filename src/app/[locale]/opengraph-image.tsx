import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { isLocale } from "@/i18n/routing";

export const alt = "Portfolio preview for Jerry Nawerth";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: requestedLocale } = await params;
  const locale = isLocale(requestedLocale) ? requestedLocale : "en";
  const t = await getTranslations({ locale, namespace: "home" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#09090b",
          color: "#fafafa",
          fontFamily: "Arial",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", color: "#a1a1aa", fontSize: 22 }}>
          <span>JSNV.</span>
          <span>{t("role")} · {t("location")}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ color: "#a1a1aa", fontSize: 24 }}>{t("eyebrow")}</span>
          <span style={{ maxWidth: 950, fontSize: 76, letterSpacing: -4, lineHeight: 1.05 }}>
            {t("headline")} {t("headlineAccent")}
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#818cf8", fontSize: 22 }}>
          <span>JERRY NAWERTH</span>
          <span>PORTFOLIO / 2026</span>
        </div>
      </div>
    ),
    size,
  );
}
