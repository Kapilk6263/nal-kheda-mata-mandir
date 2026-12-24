import { useEffect, useRef, useState } from "react";
import { MessageCircle, Volume2 } from "lucide-react";
import { motion } from "motion/react";
import omChantAudio from "@/assets/Om_chant.mp3";
import { site } from "@/lib/site";
import { useLanguage } from "@/lib/i18n";
import { BTN_3D_GREEN, BTN_3D_RED_SOFT } from "@/lib/button3d";
import { Reveal } from "./Reveal";

// Controlled meditative volume (0.0 to 1.0) via Web Audio GainNode (works on iOS & desktop)
const OM_CHANT_VOLUME = 0.12;

/* ─── SVG petal ring ───────────────────────────────────────── */
function PetalRing({ r, petals = 8 }: { r: number; petals?: number }) {
  return (
    <>
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (360 / petals) * i;
        const rad = (angle * Math.PI) / 180;
        const cx = 100 + Math.cos(rad) * r;
        const cy = 100 + Math.sin(rad) * r;
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={r * 0.18}
            ry={r * 0.09}
            transform={`rotate(${angle} ${cx} ${cy})`}
            fill="none"
            stroke="#dc2626"
            strokeWidth="0.8"
            opacity="0.75"
          />
        );
      })}
    </>
  );
}

/* ─── Main Om Animation (Scalable & Responsive) ───────────────── */
function OmAnimation({ lang }: { lang: string }) {
  const orbits8 = Array.from({ length: 8 }, (_, i) => (i * 360) / 8);
  const orbits12 = Array.from({ length: 12 }, (_, i) => (i * 360) / 12);
  const containerRef = useRef<HTMLDivElement>(null);
  const manualStartRef = useRef<(() => void) | null>(null);
  const [needsTap, setNeedsTap] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const gainNode = ctx.createGain();
    gainNode.gain.value = OM_CHANT_VOLUME;
    gainNode.connect(ctx.destination);

    let buffer: AudioBuffer | null = null;
    let source: AudioBufferSourceNode | null = null;
    let isInView = false;
    let disposed = false;

    const stopChant = () => {
      setNeedsTap(false);
      if (!source) return;
      try {
        source.stop();
      } catch {
        // Ignore if already stopped
      }
      source.disconnect();
      source = null;
    };

    const startChant = async () => {
      if (disposed || !isInView || document.hidden || !buffer || source) return;
      if (ctx.state !== "running") {
        setNeedsTap(true);
        try {
          await ctx.resume();
        } catch {
          return;
        }
      }
      if (disposed || !isInView || document.hidden || !buffer || source) return;
      if (ctx.state !== "running") return;

      setNeedsTap(false);
      const node = ctx.createBufferSource();
      node.buffer = buffer;
      node.loop = true;
      node.connect(gainNode);
      node.start(0);
      source = node;
    };

    manualStartRef.current = () => {
      if (disposed) return;
      ctx
        .resume()
        .then(() => {
          if (isInView) void startChant();
        })
        .catch(() => {});
    };

    fetch(omChantAudio)
      .then((res) => res.arrayBuffer())
      .then((arr) => ctx.decodeAudioData(arr))
      .then((decoded) => {
        if (disposed) return;
        buffer = decoded;
        if (isInView) {
          void startChant();
        }
      })
      .catch(() => {
        // Ignore fetch/decode failure
      });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry?.isIntersecting ?? false;
        if (isInView) {
          void startChant();
        } else {
          stopChant();
        }
      },
      { threshold: 0.2 }
    );

    const onUserGesture = () => {
      if (disposed) return;
      if (ctx.state !== "running") {
        ctx
          .resume()
          .then(() => {
            if (isInView) void startChant();
          })
          .catch(() => {});
      } else if (isInView && !source) {
        void startChant();
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopChant();
      } else if (isInView) {
        void startChant();
      }
    };

    observer.observe(el);
    window.addEventListener("pointerdown", onUserGesture, { passive: true });
    window.addEventListener("click", onUserGesture, { passive: true });
    window.addEventListener("touchend", onUserGesture, { passive: true });
    window.addEventListener("keydown", onUserGesture, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      disposed = true;
      manualStartRef.current = null;
      observer.disconnect();
      window.removeEventListener("pointerdown", onUserGesture);
      window.removeEventListener("click", onUserGesture);
      window.removeEventListener("touchend", onUserGesture);
      window.removeEventListener("keydown", onUserGesture);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      stopChant();
      gainNode.disconnect();
      ctx.close().catch(() => {});
    };
  }, []);

  return (
    <div ref={containerRef} className="flex w-full flex-col items-center">
      <div
        onClick={() => manualStartRef.current?.()}
        className="relative mx-auto flex aspect-square w-full max-w-[270px] cursor-pointer items-center justify-center sm:max-w-[320px]"
      >
      {/* Outer SVG mandala rings */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0 size-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        {/* Outer dashed arc */}
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="#dc2626"
          strokeWidth="1"
          strokeDasharray="4 6"
          opacity="0.6"
        />
        {/* Petal ring outer */}
        <PetalRing r={78} petals={12} />
        {/* Mid solid ring */}
        <circle
          cx="100"
          cy="100"
          r="63"
          fill="none"
          stroke="#dc2626"
          strokeWidth="0.8"
          opacity="0.45"
        />
        {/* Outer orbit dots on SVG */}
        {orbits8.map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <circle
              key={i}
              cx={100 + Math.cos(rad) * 92}
              cy={100 + Math.sin(rad) * 92}
              r="2.5"
              fill="#dc2626"
              opacity="0.85"
            />
          );
        })}
      </motion.svg>

      {/* Counter-rotating inner mandala */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0 size-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        {/* Inner petal ring */}
        <PetalRing r={50} petals={8} />
        {/* Inner dashed ring */}
        <circle
          cx="100"
          cy="100"
          r="42"
          fill="none"
          stroke="#dc2626"
          strokeWidth="1"
          strokeDasharray="2 4"
          opacity="0.6"
        />
        {/* Inner orbit dots */}
        {orbits12.map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <circle
              key={i}
              cx={100 + Math.cos(rad) * 63}
              cy={100 + Math.sin(rad) * 63}
              r="2"
              fill="#ef4444"
              opacity="0.9"
            />
          );
        })}
      </motion.svg>

      {/* Pulsing red glow rings */}
      <motion.div
        className="absolute rounded-full bg-red-600/20"
        style={{ width: "42%", height: "42%" }}
        animate={{ scale: [1, 1.25, 1], opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute rounded-full bg-red-500/30"
        style={{ width: "30%", height: "30%" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
      />

      {/* Solid center circle */}
      <div
        className="absolute rounded-full border border-red-500/70 bg-background shadow-inner"
        style={{ width: "24%", height: "24%" }}
      />

      {/* ॐ symbol — center, glowing red */}
      <motion.span
        className="relative z-10 select-none font-display text-3xl sm:text-4xl leading-none text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.7)]"
        animate={{ scale: [1, 1.08, 1], opacity: [0.92, 1, 0.92] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        ॐ
      </motion.span>
      </div>

      {needsTap && (
        <button
          type="button"
          onClick={() => manualStartRef.current?.()}
          className={`mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold ${BTN_3D_RED_SOFT}`}
        >
          <Volume2 className="size-4" />
          {lang === "hi" ? "ॐ ध्वनि सुनने के लिए टैप करें" : "Tap to play Om chant"}
        </button>
      )}
    </div>
  );
}

/* ─── Section ──────────────────────────────────────────────── */
export function HavanAbout() {
  const { lang } = useLanguage();

  const content =
    lang === "hi"
      ? {
          eyebrow: "हवन एवं पूजा के विषय में",
          title: "शास्त्रोक्त विधि, सच्चा मार्गदर्शन",
          p1: "हवन एक वैदिक अग्नि अनुष्ठान है जिसमें पवित्र मंत्रों के उच्चारण के साथ अग्नि में आहुतियाँ दी जाती हैं। प्रत्येक हवन श्रद्धालु के नाम एवं गोत्र से संकल्प लेकर आरंभ होता है।",
          p2: "नलखेड़ा सिद्धपीठ पर पंडित यतिन शर्मा सभी अनुष्ठान शास्त्रोक्त विधि से, उचित सामग्री एवं शुभ मुहूर्त में संपन्न कराते हैं। अनुष्ठान के पश्चात प्रसाद, रक्षा सूत्र एवं संकल्प पत्र डाक द्वारा आपके घर भेजा जाता है।",
          p3: "आप मंदिर में उपस्थित होकर या वीडियो कॉल के माध्यम से कहीं से भी सम्मिलित हो सकते हैं। पहले अपनी स्थिति बताएँ — आपको केवल वही अनुष्ठान बताया जाता है जो वास्तव में उपयुक्त है।",
          cta: "पंडित जी से बात करें",
        }
      : {
          eyebrow: "About Havan & Pooja",
          title: "Authentic rituals, honest guidance",
          p1: "Havan is a Vedic fire ritual where offerings are made into a consecrated fire while chanting sacred mantras. Every Havan begins with a sankalp — a formal intention taken in the devotee's name and gotra.",
          p2: "At the Nalkheda Siddhpeeth, Pandit Yatin Sharma performs all rituals as prescribed in the scriptures, using the correct samagri and muhurat. After the ceremony, prasad, raksha sutra and sankalp patra are sent to the devotee's home by speed post.",
          p3: "You can participate by visiting the temple in person or joining live over a video call from anywhere. Share your situation first — you are advised only the ritual that genuinely fits.",
          cta: "Talk to Pandit Ji",
        };

  return (
    <section id="about" className="py-12 md:py-16 overflow-hidden">
      <div className="mx-auto max-w-3xl px-5">
        {/* Heading */}
        <Reveal className="text-center">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 className="mt-3 text-2xl leading-tight text-primary sm:text-3xl md:text-4xl">
            {content.title}
          </h2>
        </Reveal>

        {/* Om Animation divider */}
        <div className="mt-8 flex items-center justify-center">
          <OmAnimation lang={lang} />
        </div>

        {/* Body paragraphs */}
        <Reveal>
          <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>{content.p1}</p>
            <p>{content.p2}</p>
            <p>{content.p3}</p>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal className="mt-8 text-center">
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noreferrer"
            className={`group/cta relative inline-flex items-center gap-2.5 overflow-hidden rounded-full px-8 py-4 text-base font-bold ${BTN_3D_GREEN}`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover/cta:translate-x-[380%]"
            />
            <MessageCircle className="size-5" />
            {content.cta}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
