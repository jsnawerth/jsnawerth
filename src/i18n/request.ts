import { getRequestConfig } from "next-intl/server";
import { siteConfig } from "@/data/site";
import { isLocale, routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale;
  const locale =
    requestedLocale && isLocale(requestedLocale)
      ? requestedLocale
      : routing.defaultLocale;

  return {
    locale,
    timeZone: siteConfig.timeZone,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
