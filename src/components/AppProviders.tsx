"use client";

import { MotionConfig } from "motion/react";
import { NextIntlClientProvider } from "next-intl";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/routing";
import { ProjectTransitionProvider } from "./ProjectTransitionProvider";

export function AppProviders({
  children,
  locale,
  messages,
  timeZone,
}: {
  children: ReactNode;
  locale: Locale;
  messages: Parameters<typeof NextIntlClientProvider>[0]["messages"];
  timeZone: string;
}) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages} timeZone={timeZone}>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <MotionConfig reducedMotion="user">
          <ProjectTransitionProvider>{children}</ProjectTransitionProvider>
        </MotionConfig>
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}
