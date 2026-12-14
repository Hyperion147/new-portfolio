import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import JSONLD from "@/components/utils/JSONLD";
import Cursor from "@/components/ui/Cursor";
import { Geist, Pixelify_Sans, Roboto_Flex, Space_Mono } from "next/font/google";
import ChristmasDecorations from "@/components/ui/ChristmasDecorations";
import SeasonalDecorations from "@/components/ui/SeasonalDecorations";
import { previewMonthParam, seasonMonthFormat, seasonsByMonth } from "@/lib/season";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const robotoFlex = Roboto_Flex({ subsets: ["latin"], variable: "--font-roboto-flex" });
const spaceMono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-space-mono" });
const pixelifySans = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixelify-sans" });

const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION;
const bingSiteVerification = process.env.BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.suryansu.in"),
  title: {
    default: "Suryansu Singh | Fullstack Developer",
    template: "%s | Suryansu Singh",
  },
  description:
    "Suryansu Singh is a fullstack developer building fast, responsive web apps with React, Next.js, TypeScript, Node.js, and Go.",
  applicationName: "Suryansu Singh Portfolio",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Suryansu Singh",
    "Fullstack Developer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Portfolio",
    "Web Development",
    "JavaScript",
    "TypeScript",
  ],
  authors: [{ name: "Suryansu Singh", url: "https://www.suryansu.in" }],
  creator: "Suryansu Singh",
  category: "technology",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "Suryansu Singh",
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Suryansu Singh",
    title: "Suryansu Singh | Fullstack Developer",
    description:
      "Portfolio of Suryansu Singh — fullstack developer building React and Next.js products, open-source packages, and UI experiments.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Suryansu Singh — Fullstack Developer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@suryansu87",
    creator: "@suryansu87",
    title: "Suryansu Singh | Fullstack Developer",
    description:
      "Portfolio of Suryansu Singh — fullstack developer building React and Next.js products, open-source packages, and UI experiments.",
    images: [
      {
        url: "/og-image.png",
        alt: "Suryansu Singh — Fullstack Developer",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(googleSiteVerification || bingSiteVerification
    ? {
        verification: {
          ...(googleSiteVerification
            ? { google: googleSiteVerification }
            : {}),
          ...(bingSiteVerification
            ? { other: { "msvalidate.01": bingSiteVerification } }
            : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#1e293b" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      lang="en"
      className={`font-sans ${geist.variable} ${robotoFlex.variable} ${spaceMono.variable} ${pixelifySans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const month = new Intl.DateTimeFormat('en-US', ${JSON.stringify(seasonMonthFormat)}).format(new Date());
                const previewMonth = Number(new URLSearchParams(location.search).get(${JSON.stringify(previewMonthParam)}));
                const seasons = ${JSON.stringify(seasonsByMonth)};
                document.documentElement.dataset.season = seasons[previewMonth - 1] ?? seasons[Number(month) - 1];

                let savedTheme;
                try { savedTheme = localStorage.getItem('theme'); } catch {}
                const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                document.documentElement.classList.toggle('dark', savedTheme === 'dark' || (!savedTheme && systemPrefersDark));
              })();
            `,
          }}
        />
        <JSONLD />
      </head>
      <body className="overflow-x-hidden" suppressHydrationWarning>
        <SeasonalDecorations />
        <ChristmasDecorations />
        <Cursor />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
