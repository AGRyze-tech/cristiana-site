"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { WA_AGENDAR } from "../lib/constants";

const EASE = [0.32, 0.72, 0, 1] as [number, number, number, number];

export default function CTAFinal() {
  return (
    <section
      id="cta-final"
      style={{
        background: "var(--bg)",
        padding: "clamp(6rem,14vw,10rem) clamp(1.5rem,5vw,5rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient glow */}
      <div style={{
        position: "absolute", top: "0", left: "50%",
        transform: "translateX(-50%)",
        width: 600, height: 300,
        background: "radial-gradient(ellipse, rgba(168,120,136,0.08) 0%, transparent 70%)",
        filter: "blur(40px)",
        pointerEvents: "none",
      }} />

      {/* Photo placeholder — desktop overlap */}
      <div
        className="cta-photo"
        style={{
          position: "absolute",
          left: -60,
          bottom: 0,
          width: 320,
          height: 460,
          borderRadius: "0 16px 16px 0",
          overflow: "hidden",
        }}
      >
        <Image
          src="/SAVE_20251209_190051.jpg.jpeg"
          fill
          alt="Cristiana de França Monteiro"
          style={{ objectFit: "cover", objectPosition: "center top" }}
          sizes="320px"
        />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.85, ease: EASE }}
        style={{
          maxWidth: 620,
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
        className="cta-content"
      >
        <span className="eyebrow" style={{ margin: "0 auto 1.25rem" }}>Próximo Passo</span>

        <h2 className="balance" style={{
          fontFamily: "var(--font-playfair), 'Playfair Display', serif",
          fontStyle: "italic",
          fontSize: "clamp(1.9rem,5vw,3.2rem)",
          fontWeight: 400,
          color: "var(--text)",
          lineHeight: 1.12,
          marginBottom: "1.25rem",
          letterSpacing: "-0.025em",
        }}>
          O caminho começa com uma conversa.
        </h2>

        <p style={{
          fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
          fontSize: 16,
          color: "var(--text-muted)",
          lineHeight: 1.72,
          marginBottom: "2.25rem",
          maxWidth: 480,
          margin: "0 auto 2.25rem",
        }}>
          Se você busca compreender o que está por trás do que sente, estarei aqui.
        </p>

        <a
          href={WA_AGENDAR}
          target="_blank"
          rel="noopener noreferrer"
          className="pill-cta"
          style={{ fontSize: 15, padding: "13px 13px 13px 26px" }}
        >
          Agendar atendimento
          <span className="pill-cta-icon" aria-hidden="true" style={{ width: 40, height: 40, fontSize: 18 }}>→</span>
        </a>

        <p style={{
          fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
          fontSize: 12,
          color: "var(--text-muted)",
          marginTop: "1.25rem",
          letterSpacing: "0.04em",
        }}>
          Maceió, AL · Presencial e Online
        </p>
      </motion.div>

      <style>{`
        @media (max-width: 900px) {
          .cta-photo { display: none !important; }
        }
        @media (min-width: 900px) {
          .cta-content { padding-left: clamp(180px, 20vw, 300px); }
        }
      `}</style>
    </section>
  );
}
