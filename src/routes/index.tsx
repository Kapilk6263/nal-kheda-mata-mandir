import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import type { HeroSlide } from "@/components/site/Hero";
import { HavanServices } from "@/components/site/HavanServices";
import { HavanAstrologyCard } from "@/components/site/HavanAstrologyCard";
import { HavanGallery } from "@/components/site/HavanGallery";
import { HavanAbout } from "@/components/site/HavanAbout";
import { SocialMedia } from "@/components/site/SocialMedia";
import { HavanVisitors } from "@/components/site/HavanVisitors";
import { SiteFooter, VisitMapGrid } from "@/components/site/Contact";
import { FloatingButtons } from "@/components/site/FloatingButtons";
import { HavanHeader } from "@/components/site/HavanHeader";
import { LanguageProvider, useLanguage } from "@/lib/i18n";
import panditJi from "@/assets/yatin.jpeg";
import yatinSharma from "@/assets/yatin_sharma.jpg";
import ashishSharma from "@/assets/Ashish_sharma.jpg";
import yatinHavan from "@/assets/yatin_havan.mp4";

const title = "Havan & Pooja Services | Nal Kheda Mata Mandir";
const description =
  "Book authentic Vedic Havan and Pooja at Siddhpeeth Maa Baglamukhi, Nalkheda. Havan in your name, visit the temple, or join online — with Pandit Yatin Sharma.";

// Havan hero slides:
//   1. yatin.jpeg        — the original pandit photo (already present)
//   2. yatin_sharma.jpg  — additional pandit photo
//   3. Ashish_sharma.jpg — Pandit Ashish Sharma photo
//   4. yatin_havan.mp4   — havan video
const HAVAN_SLIDES: HeroSlide[] = [
  {
    id: 1,
    type: "image",
    url: panditJi,
    alt: "Pandit Yatin Sharma",
  },
  {
    id: 2,
    type: "image",
    url: yatinSharma,
    alt: "Pandit Yatin Sharma",
  },
  {
    id: 3,
    type: "image",
    url: ashishSharma,
    alt: "Pandit Ashish Sharma",
  },
  {
    id: 4,
    type: "video",
    url: yatinHavan,
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function HavanFooterSection() {
  const { t } = useLanguage();

  const quickLinks = [
    { id: "services", label: t.nav.services },
    { id: "gallery", label: t.nav.gallery },
    { id: "about", label: t.nav.about },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <>
      <section id="contact" className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <VisitMapGrid className="mt-0" />
      </section>
      <SiteFooter quickLinks={quickLinks} />
    </>
  );
}

function Index() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background overflow-x-hidden">
        <HavanHeader />
        <main>
          <Hero hideStats slides={HAVAN_SLIDES} autoPlay showVisitWebsite />
          <HavanServices />
          <HavanAstrologyCard />
          <HavanGallery />
          <SocialMedia />
          <HavanAbout />
          <HavanVisitors />
          <HavanFooterSection />
        </main>
        <FloatingButtons />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HinduTemple",
              name: "Nal Kheda Mata Mandir",
              description,
              telephone: "+91 90399 72032",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Siddhpeeth Maa Baglamukhi Temple, Nalkheda",
                addressRegion: "Madhya Pradesh",
                postalCode: "465445",
                addressCountry: "IN",
              },
            }),
          }}
        />
      </div>
    </LanguageProvider>
  );
}
