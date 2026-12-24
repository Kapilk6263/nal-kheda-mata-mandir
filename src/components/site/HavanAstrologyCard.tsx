import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Calendar,
  FileBadge2,
  MessageCircle,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import panditPortrait from "@/assets/pandit-astro-portrait.jpg";
import certJyotishMartand from "@/assets/cert-jyotish-martand.jpg";
import certJyotishDiwakar from "@/assets/cert-jyotish-diwakar.jpg";
import { site } from "@/lib/site";
import { useLanguage } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type CertificateItem = {
  id: "martand" | "diwakar";
  title: string;
  srNo: string;
  subtitleEn: string;
  subtitleHi: string;
  issuedDate: string;
  issuer: string;
  regNo: string;
  image: string;
};

const CERTIFICATES: CertificateItem[] = [
  {
    id: "martand",
    title: "Jyotish Martand",
    srNo: "J/V807",
    subtitleEn: "Advanced Certification • Jyotish Vidyapeeth",
    subtitleHi: "उच्च प्रमाण-पत्र • ज्योतिष विद्यापीठ",
    issuedDate: "25-08-2025",
    issuer: "Jyotish Vidyapeeth (Regd.), Ambala Cantt",
    regNo: "F/42/10/11",
    image: certJyotishMartand,
  },
  {
    id: "diwakar",
    title: "Jyotish Diwakar",
    srNo: "J/V806",
    subtitleEn: "Vedic Astrology Degree • Jyotish Vidyapeeth",
    subtitleHi: "वैदिक ज्योतिष उपाधि • ज्योतिष विद्यापीठ",
    issuedDate: "25-08-2025",
    issuer: "Jyotish Vidyapeeth (Regd.), Ambala Cantt",
    regNo: "F/42/10/11",
    image: certJyotishDiwakar,
  },
];

/* Delicate gold corner flourish inside the ornate card frame */
function CornerFlourish({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <path
        d="M2 34V14C2 7.37258 7.37258 2 14 2H34"
        stroke="#C99A2E"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M6 22C6 13.1634 13.1634 6 22 6"
        stroke="#D4AF37"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
      <circle cx="9.5" cy="9.5" r="1.6" fill="#D4AF37" fillOpacity="0.7" />
    </svg>
  );
}

/* Ornate rotating floral/mandala ring around the Pandit's portrait */
function PortraitHalo() {
  const dots = Array.from({ length: 12 }, (_, i) => (i * 360) / 12);
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -inset-3.5 size-[calc(100%+1.75rem)]"
    >
      <circle cx="90" cy="90" r="80" stroke="#D4AF37" strokeWidth="0.9" strokeOpacity="0.55" />
      <circle
        cx="90"
        cy="90"
        r="73"
        stroke="#C99A2E"
        strokeWidth="0.9"
        strokeDasharray="3 5"
        strokeOpacity="0.65"
      />
      {dots.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const cx = 90 + Math.cos(rad) * 80;
        const cy = 90 + Math.sin(rad) * 80;
        return (
          <g key={deg} transform={`translate(${cx}, ${cy}) rotate(${deg})`}>
            <ellipse
              cx="4"
              cy="0"
              rx="4.2"
              ry="2"
              fill="#F1DFC4"
              stroke="#D4AF37"
              strokeWidth="0.8"
            />
          </g>
        );
      })}
    </svg>
  );
}

export function HavanAstrologyCard() {
  const { lang } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [zoomed, setZoomed] = useState(false);

  // Interactive 3D tilt motion values
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], prefersReducedMotion ? [0, 0] : [8, -8]);
  const rotateY = useTransform(smoothX, [0, 1], prefersReducedMotion ? [0, 0] : [-9, 9]);

  // Dynamic golden specular glare following pointer
  const glareX = useTransform(smoothX, [0, 1], [0, 100]);
  const glareY = useTransform(smoothY, [0, 1], [0, 100]);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 224, 140, 0.36) 0%, rgba(212, 175, 55, 0.12) 28%, transparent 62%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const openCertificate = (cert: CertificateItem) => {
    setZoomed(false);
    setSelectedCert(cert);
  };

  const copy =
    lang === "hi"
      ? {
          eyebrow: "ज्योतिष अनुभव एवं प्रमाण-पत्र",
          sectionTitle: "प्रमाणित वैदिक ज्योतिषी",
          sectionSub:
            "प्रामाणिक ज्योतिष परामर्श एवं अनुभवी मार्गदर्शन के लिए सत्यापित उपाधियाँ देखें",
          verifiedBadge: "सत्यापित ज्योतिषी",
          name: "पंडित यतीन्द्र शर्मा",
          role: "प्रमाणित वैदिक ज्योतिषी एवं हवन विशेषज्ञ",
          stats: "3+ वर्ष अनुभव • 500+ श्रद्धालु",
          certsLabel: "प्रमाण-पत्र",
          viewBtn: "देखें",
          specialties: "कुंडली वाचन • बगलामुखी हवन • वास्तु",
          cta: "गुरुजी से परामर्श / हवन बुक करें",
          footer: "ज्योतिष विद्यापीठ (पंजी. F/42/10/11) द्वारा प्रमाणित",
          waMsg:
            "जय माँ बगलामुखी। मैं पंडित यतीन्द्र शर्मा जी से ज्योतिष परामर्श एवं हवन के विषय में बात करना चाहता/चाहती हूँ।",
          modalSubtitle: "जारी तिथि",
          verifiedTag: "सत्यापित",
          zoomIn: "बड़ा करें",
          zoomOut: "सामान्य",
          certAlt: "प्रमाण-पत्र",
        }
      : {
          eyebrow: "Astrology Experience & Credentials",
          sectionTitle: "Certified Vedic Astrologer",
          sectionSub:
            "View official Jyotish Vidyapeeth certifications for trusted Kundali & Havan guidance",
          verifiedBadge: "VERIFIED ASTROLOGER",
          name: "Pandit Yatindra Sharma",
          role: "Certified Vedic Astrologer & Havan Specialist",
          stats: "3+ Yrs Exp. • 500+ Happy Devotees",
          certsLabel: "CERTIFICATES",
          viewBtn: "View",
          specialties: "Kundali Reading • Baglamukhi Havan • Vastu",
          cta: "Consult Guruji / Book Havan",
          footer: "Certified by Jyotish Vidyapeeth (Regd. F/42/10/11)",
          waMsg:
            "Jai Maa Baglamukhi. I would like to consult Pandit Yatindra Sharma for astrology guidance and Havan.",
          modalSubtitle: "Issued",
          verifiedTag: "Verified",
          zoomIn: "Zoom In",
          zoomOut: "Fit View",
          certAlt: "certificate",
        };

  const whatsappUrl = `${site.whatsapp.split("?")[0]}?text=${encodeURIComponent(copy.waMsg)}`;

  return (
    <section id="astrology-credentials" className="relative overflow-hidden py-12 md:py-20">
      {/* Subtle warm golden ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(230,174,56,0.20)_0%,rgba(230,126,34,0.08)_40%,transparent_72%)] blur-2xl"
      />

      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow inline-flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-amber-500" />
            {copy.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:text-5xl">
            {copy.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {copy.sectionSub}
          </p>
        </Reveal>

        {/* 3D Interactive Spotlight Card */}
        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <div
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="w-full max-w-[440px]"
            style={{ perspective: 1200 }}
          >
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              {...(prefersReducedMotion
                ? {}
                : {
                    animate: { y: [0, -5, 0] },
                    transition: {
                      duration: 5.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  })}
              className="group relative rounded-[28px] p-[1.5px] shadow-[0_26px_70px_-24px_rgba(166,112,24,0.48),0_10px_28px_-14px_rgba(107,29,29,0.28)] transition-shadow duration-500 hover:shadow-[0_34px_90px_-22px_rgba(184,126,22,0.58),0_14px_34px_-12px_rgba(107,29,29,0.34)]"
            >
              {/* Animated shimmering gold border frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[28px] bg-[linear-gradient(135deg,#f3d999_0%,#c99a2e_28%,#fff2c6_52%,#b8861e_78%,#f3d999_100%)]"
              />

              {/* Subtle back pulse aura on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 -z-10 rounded-[32px] bg-gradient-to-tr from-amber-400/30 via-orange-300/20 to-yellow-200/30 opacity-60 blur-lg transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* Card Body (preserve-3d container so inner layers pop out) */}
              <div
                className="relative rounded-[26.5px] bg-gradient-to-b from-[#fffdf7] via-[#fffaf0] to-[#fff3dc] px-5 pb-7 pt-9 sm:px-7"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Clipped decorative effects layer (sheen, sweep, ornate border) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-[26.5px]"
                >
                  {/* Pointer-following specular sheen */}
                  <motion.div
                    className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: glareBg }}
                  />

                  {/* Top horizontal shimmer sweep */}
                  {!prefersReducedMotion && (
                    <motion.div
                      className="absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-22deg] bg-gradient-to-r from-transparent via-amber-100/40 to-transparent"
                      animate={{ x: ["-10%", "480%"] }}
                      transition={{
                        duration: 4.5,
                        repeat: Infinity,
                        repeatDelay: 4,
                        ease: "easeInOut",
                      }}
                    />
                  )}

                  {/* Inner ornate double border */}
                  <div className="absolute inset-3 rounded-[18px] border border-[#d4af37]/50" />
                  <CornerFlourish className="absolute left-3 top-3 size-8" />
                  <CornerFlourish className="absolute right-3 top-3 size-8 -scale-x-100" />
                  <CornerFlourish className="absolute bottom-3 left-3 size-8 -scale-y-100" />
                  <CornerFlourish className="absolute bottom-3 right-3 size-8 -scale-x-100 -scale-y-100" />
                </div>

                {/* Top centered VERIFIED ASTROLOGER tab */}
                <div
                  className="absolute left-1/2 top-0 z-20 -translate-x-1/2"
                  style={{ transform: "translateZ(26px)" }}
                >
                  <div className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-b-xl border-x border-b border-[#d4af37]/60 bg-gradient-to-b from-[#f8e6bd] to-[#edd093] px-4 py-1.5 shadow-sm">
                    <BadgeCheck className="size-3.5 text-[#7a4b12]" />
                    <span className="text-[11px] font-bold tracking-[0.14em] text-[#5c360a]">
                      {copy.verifiedBadge}
                    </span>
                  </div>
                </div>

                {/* Portrait with rotating golden halo */}
                <div
                  className="relative z-20 mx-auto mt-3 flex w-fit items-center justify-center"
                  style={{ transform: "translateZ(34px)" }}
                >
                  <motion.div
                    className="relative size-32 sm:size-36"
                    {...(prefersReducedMotion
                      ? {}
                      : {
                          animate: { rotate: 360 },
                          transition: {
                            duration: 48,
                            repeat: Infinity,
                            ease: "linear",
                          },
                        })}
                  >
                    <PortraitHalo />
                  </motion.div>

                  {/* Stationary portrait image centered over the rotating ring */}
                  <div className="absolute size-28 overflow-hidden rounded-full border-[3px] border-[#d4af37] bg-[#f4e4c4] shadow-[0_12px_28px_-10px_rgba(107,29,29,0.45)] ring-4 ring-[#fffaf0] sm:size-32">
                    <img
                      src={panditPortrait}
                      alt={copy.name}
                      loading="lazy"
                      className="size-full object-cover object-[50%_30%]"
                    />
                  </div>
                </div>

                {/* Name, role & stats */}
                <div
                  className="relative z-20 mt-5 text-center"
                  style={{ transform: "translateZ(22px)" }}
                >
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#6b1d1d] sm:text-[28px]">
                    {copy.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#5f4739]">{copy.role}</p>

                  <div className="mt-3.5 inline-flex items-center gap-2 rounded-full border border-[#e3c686] bg-gradient-to-r from-[#f8ead0] via-[#fdf3df] to-[#f8ead0] px-4 py-1.5 text-xs font-semibold text-[#5a3b1f] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] sm:text-[13px]">
                    <Award className="size-3.5 text-[#c0831d]" />
                    <span>{copy.stats}</span>
                  </div>
                </div>

                {/* Certificates list */}
                <div className="relative z-20 mt-6" style={{ transform: "translateZ(20px)" }}>
                  <div className="mb-2.5 flex items-center gap-1.5 px-0.5 text-[11px] font-bold tracking-[0.12em] text-[#6b1d1d]">
                    <FileBadge2 className="size-3.5 text-[#b8861e]" />
                    <span>{copy.certsLabel}</span>
                  </div>

                  <div className="space-y-3">
                    {CERTIFICATES.map((cert) => (
                      <button
                        key={cert.id}
                        type="button"
                        onClick={() => openCertificate(cert)}
                        className="group/cert relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#e8cf96] bg-gradient-to-b from-white to-[#fffaf0] p-3 text-left shadow-[0_6px_18px_-8px_rgba(166,112,24,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4af37] hover:shadow-[0_12px_26px_-10px_rgba(184,126,22,0.45)] active:scale-[0.985]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          {/* Mini certificate thumbnail preview */}
                          <div className="relative h-12 w-9 flex-shrink-0 overflow-hidden rounded-md border border-[#d4af37]/70 bg-[#fff9ec] shadow-sm transition-transform duration-300 group-hover/cert:scale-105">
                            <img
                              src={cert.image}
                              alt={`${cert.title} preview`}
                              loading="lazy"
                              className="size-full object-cover object-top"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 ring-1 ring-inset ring-amber-500/20"
                            />
                          </div>

                          <div className="min-w-0">
                            <p className="font-display text-[15px] font-bold leading-snug text-[#3f2518] sm:text-base">
                              {cert.title}{" "}
                              <span className="inline-block font-sans text-[11px] font-semibold text-[#8c6430] sm:text-xs">
                                • {cert.srNo}
                              </span>
                            </p>
                            <p className="truncate text-[11px] font-medium text-[#705646] sm:text-xs">
                              {lang === "hi" ? cert.subtitleHi : cert.subtitleEn}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex flex-shrink-0 items-center gap-1 rounded-xl bg-gradient-to-b from-[#f3c669] to-[#de9e35] px-3 py-1.5 text-xs font-bold text-[#4a2606] shadow-[0_3px_10px_-3px_rgba(184,126,22,0.6),inset_0_1px_0_rgba(255,255,255,0.55)] transition-all duration-300 group-hover/cert:from-[#f6cf79] group-hover/cert:to-[#e5a83e] group-hover/cert:shadow-[0_6px_14px_-4px_rgba(184,126,22,0.7)]">
                          <span>{copy.viewBtn}</span>
                          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/cert:-translate-y-0.5 group-hover/cert:translate-x-0.5" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hairline divider */}
                <div className="hairline relative z-20 my-5 opacity-90" />

                {/* Specialties */}
                <p
                  className="relative z-20 text-center text-xs font-semibold text-[#5b4031] sm:text-[13px]"
                  style={{ transform: "translateZ(14px)" }}
                >
                  {copy.specialties}
                </p>

                {/* Green 3D CTA Button */}
                <div className="relative z-20 mt-4" style={{ transform: "translateZ(26px)" }}>
                  <motion.a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    {...(prefersReducedMotion
                      ? {}
                      : {
                          initial: { y: 10, scale: 0.98 },
                          whileInView: {
                            y: [0, -4, 0],
                            scale: [1, 1.02, 1],
                            rotate: [0, -1, 1, -0.5, 0.5, 0],
                          },
                          viewport: { once: false, amount: 0.6 },
                          whileHover: {
                            y: -3,
                            scale: 1.025,
                            rotate: [0, -1, 1, 0],
                            transition: {
                              duration: 0.35,
                              ease: [0.22, 1, 0.36, 1],
                            },
                          },
                          whileTap: {
                            y: 3,
                            scale: 0.985,
                            transition: { duration: 0.1 },
                          },
                          transition: {
                            duration: 0.7,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        })}
                    className="group/cta relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#15803d]/60 bg-gradient-to-b from-[#2fe06e] via-[#22c55e] to-[#16a34a] px-5 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(22,163,74,0.6),0_4px_0_#15803d,inset_0_1px_0_rgba(255,255,255,0.45)] transition-[filter,box-shadow] duration-200 hover:brightness-[1.04] hover:shadow-[0_12px_24px_-6px_rgba(22,163,74,0.65),0_5px_0_#15803d,inset_0_1px_0_rgba(255,255,255,0.5)] active:shadow-[0_3px_10px_-4px_rgba(22,163,74,0.55),0_1px_0_#15803d] sm:text-[15px]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover/cta:translate-x-[380%]"
                    />
                    <MessageCircle className="size-4 transition-transform duration-200 group-hover/cta:-rotate-6 group-hover/cta:scale-110" />
                    <span>{copy.cta}</span>
                  </motion.a>
                </div>

                {/* Registration footer */}
                <p className="relative z-20 mt-3.5 text-center text-[11px] font-medium text-[#705646]">
                  {copy.footer}
                </p>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>

      {/* Certificate Popup Modal */}
      <Dialog
        open={selectedCert !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedCert(null);
            setZoomed(false);
          }
        }}
      >
        <DialogContent className="max-h-[92vh] w-[calc(100vw-1.5rem)] max-w-2xl overflow-hidden rounded-2xl border-2 border-[#d4af37]/70 bg-[#fffaf0] p-0 shadow-2xl">
          {selectedCert && (
            <div className="flex max-h-[92vh] flex-col">
              {/* Popup Header */}
              <DialogHeader className="border-b border-[#f1dfc4] bg-gradient-to-r from-[#fff5df] via-[#fffaf0] to-[#fff5df] px-5 pb-3.5 pt-5 pr-12 text-left">
                <div className="flex flex-wrap items-center gap-2">
                  <DialogTitle className="font-display text-xl font-bold text-[#6b1d1d] sm:text-2xl">
                    {selectedCert.title}
                  </DialogTitle>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#d4af37]/60 bg-[#f8e6bd] px-2.5 py-0.5 text-[11px] font-bold text-[#5c360a]">
                    <BadgeCheck className="size-3" />
                    {copy.verifiedTag}
                  </span>
                </div>
                <DialogDescription className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#6d4c41] sm:text-[13px]">
                  <span>Sr. No.: {selectedCert.srNo}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="size-3.5 text-[#c0831d]" />
                    {copy.modalSubtitle}: {selectedCert.issuedDate}
                  </span>
                  <span>•</span>
                  <span>Regd. {selectedCert.regNo}</span>
                </DialogDescription>
              </DialogHeader>

              {/* Certificate Preview Area */}
              <div className="relative flex-1 overflow-auto bg-[#f5ead4]/60 p-3 sm:p-5">
                <div
                  className={
                    zoomed
                      ? "mx-auto w-[155%] max-w-none transition-all duration-300"
                      : "mx-auto w-full max-w-[430px] transition-all duration-300"
                  }
                >
                  <div className="overflow-hidden rounded-xl border-2 border-[#d4af37] bg-white shadow-[0_16px_40px_-16px_rgba(107,29,29,0.45)]">
                    <img
                      src={selectedCert.image}
                      alt={`${selectedCert.title} (${selectedCert.srNo}) ${copy.certAlt}`}
                      onClick={() => setZoomed((z) => !z)}
                      className={
                        zoomed
                          ? "w-full cursor-zoom-out select-none"
                          : "w-full cursor-zoom-in select-none"
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Popup Footer: Switch certificates + Zoom toggle */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#f1dfc4] bg-[#fffaf0] px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2">
                  {CERTIFICATES.map((cert) => {
                    const active = cert.id === selectedCert.id;
                    return (
                      <button
                        key={cert.id}
                        type="button"
                        onClick={() => {
                          setSelectedCert(cert);
                          setZoomed(false);
                        }}
                        className={
                          active
                            ? "cursor-pointer rounded-full border border-[#c99a2e] bg-gradient-to-b from-[#f3c669] to-[#de9e35] px-3 py-1.5 text-xs font-bold text-[#4a2606] shadow-sm"
                            : "cursor-pointer rounded-full border border-[#e3c686] bg-white px-3 py-1.5 text-xs font-semibold text-[#6d4c41] transition-colors hover:bg-[#fff4dd]"
                        }
                      >
                        {cert.title}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#e3c686] bg-white px-3 py-1.5 text-xs font-semibold text-[#6b1d1d] transition-colors hover:bg-[#fff4dd]"
                >
                  {zoomed ? (
                    <>
                      <ZoomOut className="size-3.5" />
                      <span>{copy.zoomOut}</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="size-3.5" />
                      <span>{copy.zoomIn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
