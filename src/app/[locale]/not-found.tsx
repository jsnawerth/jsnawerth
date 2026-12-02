import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("projects");

  return (
    <main id="main-content" className="container page-top not-found-page">
      <p className="eyebrow">404</p>
      <h1 className="display-heading">{t("notFound")}</h1>
      <Link className="text-link" href="/projects">
        {t("backToProjects")} <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
