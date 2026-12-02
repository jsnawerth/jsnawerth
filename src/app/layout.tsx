import type { Metadata } from "next";
import "./globals.css";
import "./reset.css";
import "./portfolio.css";
import "./migration.css";

export const metadata: Metadata = {
  title: "Jerry Nawerth - Portfolio",
  icons: {
    icon: [
      { url: "/resources/img/favicon.svg", type: "image/svg+xml" },
      { url: "/resources/img/favicon.png", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.15.1/devicon.min.css"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
