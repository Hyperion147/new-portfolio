import type { Metadata } from "next";
import ProjectsPageClient from "./ProjectsPageClient";
import Navbar from "@/components/utils/Navbar";
import Footer from "@/components/sections/Footer";
import MobilePageHeading from "@/components/utils/MobilePageHeading";

const title = "Projects & Case Studies";
const description =
  "Projects and UI templates built by Suryansu Singh — fullstack apps, open-source packages, and frontend experiments.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/projects",
    siteName: "Suryansu Singh",
    title: `${title} | Suryansu Singh`,
    description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Suryansu Singh — Projects and case studies",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@suryansu87",
    creator: "@suryansu87",
    title: `${title} | Suryansu Singh`,
    description,
    images: [
      {
        url: "/og-image.png",
        alt: "Suryansu Singh — Projects and case studies",
      },
    ],
  },
};

export default function ProjectsPage() {
  return (
    <div className="bg-background min-h-screen overflow-x-hidden transition-colors duration-500">
      <div className="pt-4 md:pt-28 px-4 pb-28 max-w-7xl mx-auto">
        <Navbar />
        <h1 className="sr-only hidden md:block">Projects by Suryansu Singh</h1>
        <MobilePageHeading eyebrow="selected work" title="Projects" />
        <div className="space-y-12">
          <ProjectsPageClient />
        </div>
        <Footer />
      </div>
    </div>
  );
}
