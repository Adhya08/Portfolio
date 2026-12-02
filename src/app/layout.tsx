import type { Metadata } from "next";
import { fontSerif, fontSans, fontMono } from "@/lib/fonts";
import "@/app/globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { LampProvider } from "@/context/lamp-context";
import { BackToTop } from "@/components/chrome/back-to-top";
import { Preloader } from "@/components/chrome/preloader";
import { ConsentBanner } from "@/components/chrome/consent-banner";
import { PROFILE, SITE_URL } from "@/data/profile";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} | AI/ML & Web Portfolio`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "Portfolio of Adhya Kulshreshtha, B.Tech CSE student at Delhi Technical Campus (GGSIPU). AI/ML internship candidate building applied ML, Deep Learning, ONNX deployment, and security tools.",
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  keywords: [
    PROFILE.name,
    "AI/ML Builder",
    "Web App Developer",
    "Data Science",
    "Delhi Technical Campus",
    "GGSIPU",
    "Cardiac Analyst",
    "ToxiGuard",
    "SecureScan AI",
    "CyberRiskIQ",
    "Infra-Drishti",
    "PulseIQ",
    "SamajhLe",
    "Sanjeevani",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: `${PROFILE.name} | AI/ML & Web Portfolio`,
    description: PROFILE.about,
    siteName: `${PROFILE.name} Portfolio`,
    images: [
      {
        url: "/assets/og-preview.png",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — ${PROFILE.headline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} | AI/ML & Web Portfolio`,
    description: PROFILE.headline,
    images: ["/assets/og-preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    url: SITE_URL,
    email: PROFILE.email,
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.college,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Delhi",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Web Development",
      "Data Science",
      "Cybersecurity",
    ],
  };

  return (
    <html
      lang="en"
      className={`${fontSerif.variable} ${fontSans.variable} ${fontMono.variable} dark`}
    >
      <body className="font-sans bg-[#0E0B10] text-[#F4EFE6] antialiased min-h-screen flex flex-col selection:bg-[#D4B57A]/30 selection:text-[#F4EFE6]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <div id="top" />
        <LampProvider>
          <Preloader />
          <Header />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
          <BackToTop />
          <ConsentBanner />
        </LampProvider>
      </body>
    </html>
  );
}
