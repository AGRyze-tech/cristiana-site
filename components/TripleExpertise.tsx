"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const EASE = [0.32, 0.72, 0, 1] as [number, number, number, number];

const items = [
  {
    title: "Psicóloga",
    text: "Psicoterapia Sistêmica Familiar, TCC e Psicoterapia Breve.",
  },
  {
    title: "Assistente Social",
    text: "Contexto familiar, comunitário e social que molda quem somos.",
  },
  {
    title: "Neuropsicóloga Clínica",
    text: "Avaliação especializada das funções cognitivas com emissão de documento psicológico.",
  },
];

export default function TripleExpertise() {
  return (
    <section
      style={{
        background: "var(--slate)",
        padding: "clamp(5rem,12vw,8rem) clamp(1.5rem,5vw,5rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient glow */}
      <div style={{
        position: "absolute", top: "-20%", right: "-10%",
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(168,120,136,0.12) 0%, transparent 70%)",
        filter: "blur(60px)", pointerEvents: "none",
      }} />

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(3rem,7vw,5rem)",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
        className="triple-grid"
      >
        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: "blur(5px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span style={{
            display: "inline-flex",
            alignItems: "center",
            fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
            fontSize: 10,
            fontWeight: 500,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.45)",
            border: "1px solid rgba(255,255,255,0.14)",
            borderRadius: 100,
            padding: "5px 14px",
            marginBottom: "1.25rem",
          }}>
            Formação
          </span>

          <h2
            className="balance"
            style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', serif",
              fontStyle: "italic",
              fontSize: "clamp(1.7rem,4vw,2.5rem)",
              fontWeight: 400,
              color: "white",
              marginBottom: "1rem",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            Uma formação construída para ver além do óbvio.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
              fontSize: 15,
              color: "rgba(255,255,255,0.52)",
              marginBottom: "2.5rem",
              lineHeight: 1.68,
            }}
          >
            A maioria dos profissionais escolhe uma especialidade. Cristiana une três.
          </p>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {items.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.1 + i * 0.11, ease: EASE }}
                style={{
                  borderLeft: "2px solid rgba(168,120,136,0.55)",
                  paddingLeft: "1.25rem",
                  marginBottom: i < items.length - 1 ? "1.5rem" : 0,
                }}
              >
                <p style={{
                  fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
                  fontSize: 13,
                  fontWeight: 500,
                  color: "white",
                  marginBottom: "0.3rem",
                  letterSpacing: "0.01em",
                }}>
                  {item.title}
                </p>
                <p style={{
                  fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
                  fontSize: 14,
                  color: "rgba(255,255,255,0.5)",
                  lineHeight: 1.58,
                }}>
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.12, ease: EASE }}
          className="doppelrand"
          style={{
            background: "rgba(255,255,255,0.04)",
            borderColor: "rgba(255,255,255,0.08)",
          }}
        >
          <div style={{
            borderRadius: 18,
            overflow: "hidden",
            aspectRatio: "4/3",
            position: "relative",
            minHeight: 260,
          }}>
            <Image
              src="/SAVE_20251209_185908.jpg.jpeg"
              fill
              alt="Cristiana de França Monteiro"
              style={{ objectFit: "cover", objectPosition: "center top" }}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .triple-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
