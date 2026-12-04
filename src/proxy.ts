import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

const handleI18n = createMiddleware(routing);

export default function proxy(request: Parameters<typeof handleI18n>[0]) {
  const response = handleI18n(request);
  if (process.env.CONTEXT && process.env.CONTEXT !== "production") {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|demos|.*\\..*).*)"],
};
