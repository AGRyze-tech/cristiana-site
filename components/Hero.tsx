"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { WA_AGENDAR } from "../lib/constants";

const EASE = [0.32, 0.72, 0, 1] as [number, number, number, number];

const lineVariant = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, delay: i * 0.16, ease: EASE },
  }),
};

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        height: "100svh",
        minHeight: 620,
        background: "#1C2432",
        overflow: "hidden",
      }}
    >
      <Image
        src="/SAVE_20251209_185932.jpg.jpeg"
        fill
        priority
        alt="Cristiana de França Monteiro"
        style={{ objectFit: "cover", objectPosition: "60% top" }}
        sizes="100vw"
      />
      {/* Ambient colour orbs */}
      <div style={{
        position: "absolute", top: "8%", right: "12%",
        width: 520, height: 520,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(168,120,136,0.14) 0%, transparent 70%)",
        filter: "blur(60px)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", left: "5%",
        width: 360, height: 360,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(74,95,120,0.2) 0%, transparent 70%)",
        filter: "blur(50px)",
        pointerEvents: "none",
      }} />

      {/* Primary gradient overlay — left heavy */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to right, rgba(28,36,50,0.88) 0%, rgba(28,36,50,0.35) 55%, transparent 100%)",
      }} />
      {/* Bottom vignette */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to top, rgba(28,36,50,0.65) 0%, transparent 45%)",
      }} />

      {/* Decorative frame — desktop only */}
      <div style={{
        position: "absolute", top: "14%", right: "7%",
        width: 320, height: 440,
        borderRadius: 16,
        border: "1px solid rgba(255,255,255,0.07)",
        background: "rgba(168,120,136,0.05)",
      }} className="hero-frame" />

      {/* Content */}
      <div
        style={{
          position: "absolute",
          bottom: "11%",
          left: "5vw",
          maxWidth: 660,
          zIndex: 2,
          padding: "0 clamp(0.5rem, 2vw, 1rem)",
        }}
        className="hero-content"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
        >
          <span style={{
            display: "inline-flex",
            alignItems: "center",
            fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
            fontSize: 10,
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.55)",
            border: "1px solid rgba(255,255,255,0.18)",
            borderRadius: 100,
            padding: "5px 14px",
            marginBottom: "1.5rem",
          }}>
            Psicóloga · Assistente Social · Neuropsicóloga · Maceió, AL
          </span>
        </motion.div>

        {/* Headline */}
        <h1
          className="balance"
          style={{
            fontFamily: "var(--font-playfair), 'Playfair Display', serif",
            fontSize: "clamp(2.8rem, 7vw, 5rem)",
            fontWeight: 400,
            color: "white",
            lineHeight: 1.05,
            margin: 0,
            marginBottom: "1.5rem",
            letterSpacing: "-0.02em",
          }}
        >
          <motion.span
            custom={0}
            initial="hidden"
            animate="visible"
            variants={lineVariant}
            style={{ display: "block" }}
          >
            Seus sintomas
          </motion.span>
          <motion.span
            custom={1}
            initial="hidden"
            animate="visible"
            variants={lineVariant}
            style={{ display: "block", fontStyle: "italic" }}
          >
            têm uma história.
          </motion.span>
        </h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.58, ease: EASE }}
          style={{
            fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
            fontSize: "clamp(15px, 2vw, 18px)",
            color: "rgba(255,255,255,0.68)",
            maxWidth: 500,
            lineHeight: 1.72,
            marginBottom: "2.25rem",
          }}
        >
          Psicoterapia, avaliação psicológica e neuropsicológica — para quem
          quer entender o que está por trás do que sente.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.76, ease: EASE }}
          className="hero-ctas"
          style={{ display: "flex", flexWrap: "wrap", gap: "0.875rem", alignItems: "center" }}
        >
          <a
            href={WA_AGENDAR}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-cta"
            style={{
              background: "white",
              color: "var(--slate)",
              padding: "10px 10px 10px 22px",
              fontSize: 15,
            }}
          >
            Agendar atendimento
            <span className="pill-cta-icon" aria-hidden="true" style={{
              width: 36, height: 36, fontSize: 17,
              background: "var(--slate-soft)",
            }}>→</span>
          </a>

          <span style={{
            fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
            fontSize: 13,
            color: "rgba(255,255,255,0.55)",
            border: "1px solid rgba(255,255,255,0.22)",
            padding: "9px 18px",
            borderRadius: 100,
            minHeight: 44,
            display: "inline-flex",
            alignItems: "center",
          }}>
            Presencial e Online
          </span>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .hero-frame { display: none; }
          .hero-content {
            left: 0 !important;
            right: 0 !important;
            max-width: 100% !important;
            padding: 0 1.5rem !important;
            text-align: center;
          }
          .hero-ctas { justify-content: center; }
        }
      `}</style>
    </section>
  );
}
