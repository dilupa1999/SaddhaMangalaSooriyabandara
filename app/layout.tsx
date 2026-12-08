import type { Metadata } from "next";
import { Inter, Montserrat, Noto_Sans_Sinhala } from "next/font/google";
import "./globals.css";
import { Preloader } from "@/components/animations/Preloader";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { LanguageProvider } from "@/hooks/useLanguage";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const notoSinhala = Noto_Sans_Sinhala({
  variable: "--font-sinhala",
  subsets: ["sinhala", "latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title:
    "Saddha Mangala Sooriyabandara | Journalist, Media Director & Screenwriter",
  description:
    "Official editorial portfolio of Sri Lankan journalist, media director, TV presenter, and screenwriter Saddha Mangala Sooriyabandara (සද්ධා මංගල සුරියබණ්ඩාර). Telling Sri Lanka's stories since 1994.",
  keywords: [
    "Saddha Mangala Sooriyabandara",
    "සද්ධා මංගල සුරියබණ්ඩාර",
    "Angili Salakuna",
    "Always Breakdown",
    "Haara Kotiya",
    "Nadagamkarayo",
    "Sri Lankan Screenwriter",
    "IMPAS",
  ],
  openGraph: {
    title:
      "Saddha Mangala Sooriyabandara — Telling Sri Lanka's Stories Since 1994",
    description:
      "Sri Lankan journalist, media director, TV presenter, and screenwriter behind Angili Salakuna, Always Breakdown, Haara Kotiya, and Nadagamkarayo.",
    type: "website",
    images: [
      {
        url: "/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Saddha Mangala Sooriyabandara Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saddha Mangala Sooriyabandara",
    description: "Telling Sri Lanka's stories since 1994.",
    images: ["/images/og-image.webp"],
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Saddha Mangala Sooriyabandara",
  alternateName: "සද්ධා මංගල සුරියබණ්ඩාර",
  birthDate: "1968-06-19",
  birthPlace: {
    "@type": "Place",
    name: "Watapuluwa, Kandy, Sri Lanka",
  },
  alumniOf: [
    { "@type": "EducationalOrganization", name: "St. Anthony's College, Kandy" },
    { "@type": "EducationalOrganization", name: "University of Colombo" },
    {
      "@type": "EducationalOrganization",
      name: "University of Sri Jayewardenepura",
    },
  ],
  jobTitle: [
    "Journalist",
    "Media Director",
    "TV Presenter",
    "Scriptwriter",
    "Producer",
    "Lyricist",
    "Actor",
  ],
  description:
    "Sri Lankan journalist and media personality known for Angili Salakuna, Always Breakdown, Haara Kotiya, and Nadagamkarayo.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable} ${notoSinhala.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050B14] text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <LanguageProvider>
          <Preloader />
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </LanguageProvider>

        {/* Subtle editorial film grain + edge vignette */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-[60]"
        />
        <div
          aria-hidden="true"
          className="vignette-overlay pointer-events-none fixed inset-0 z-[55]"
        />
      </body>
    </html>
  );
}
