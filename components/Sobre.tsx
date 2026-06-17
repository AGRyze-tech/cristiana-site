"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const EASE = [0.32, 0.72, 0, 1] as [number, number, number, number];

const chips = ["Sistêmica Familiar", "TCC", "Psicoterapia Breve", "Neuropsicologia", "Maceió, AL"];

export default function Sobre() {
  return (
    <section
      id="sobre"
      style={{
        background: "var(--bg)",
        padding: "clamp(5rem,12vw,9rem) clamp(1.5rem,5vw,5rem)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "45% 55%",
          gap: "clamp(3rem,6vw,5rem)",
          alignItems: "start",
        }}
        className="sobre-grid"
      >
        {/* Left: Z-axis photo composition */}
        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: EASE }}
          style={{ position: "relative", minHeight: 560 }}
          className="sobre-photos"
        >
          {/* Main portrait — outer doppelrand shell */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "78%",
              height: 480,
              background: "var(--shell-bg)",
              border: "1px solid var(--shell-border)",
              borderRadius: 24,
              padding: 6,
              zIndex: 1,
            }}
          >
            <div style={{
              width: "100%",
              height: "100%",
              borderRadius: 18,
              overflow: "hidden",
              position: "relative",
              boxShadow: "var(--inner-shine)",
            }}>
              <Image
                src="/SAVE_20251209_190024.jpg.jpeg"
                fill
                alt="Cristiana de França Monteiro"
                style={{ objectFit: "cover", objectPosition: "center top" }}
                sizes="(max-width: 768px) 100vw, 35vw"
              />
            </div>
          </div>

          {/* Secondary photo — overlapping, delayed entry */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.28, ease: EASE }}
            style={{
              position: "absolute",
              bottom: 0,
              right: 0,
              width: "52%",
              height: 260,
              background: "var(--shell-bg)",
              border: "4px solid var(--bg)",
              borderRadius: 20,
              padding: 5,
              zIndex: 2,
              boxShadow: "0 12px 40px rgba(0,0,0,0.1)",
            }}
          >
            <div style={{
              width: "100%",
              height: "100%",
              borderRadius: 15,
              overflow: "hidden",
              position: "relative",
              boxShadow: "var(--inner-shine)",
            }}>
              <Image
                src="/SAVE_20251209_185915.jpg.jpeg"
                fill
                alt="Cristiana de França Monteiro"
                style={{ objectFit: "cover", objectPosition: "center top" }}
                sizes="(max-width: 768px) 100vw, 20vw"
              />
            </div>
          </motion.div>

          {/* CRP Badge */}
          <div style={{
            position: "absolute",
            top: "1rem",
            right: 0,
            zIndex: 3,
            background: "var(--slate)",
            color: "white",
            padding: "7px 16px",
            borderRadius: "0 10px 10px 0",
            fontSize: 11,
            fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
            fontWeight: 500,
            letterSpacing: "0.06em",
          }}>
            CRP 15/7813
          </div>
        </motion.div>

        {/* Right: text */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: "blur(5px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
        >
          <span className="eyebrow">Sobre mim</span>

          <h2
            className="balance"
            style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', serif",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: "clamp(1.5rem,3.5vw,2.1rem)",
              color: "var(--text)",
              marginBottom: "1.5rem",
              lineHeight: 1.18,
              letterSpacing: "-0.02em",
            }}
          >
            Acredito que o sofrimento carrega mensagens.
          </h2>

          {/* Quote */}
          <blockquote
            style={{
              borderLeft: "2px solid var(--rose)",
              paddingLeft: "1.25rem",
              marginBottom: "1.75rem",
              marginLeft: 0,
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                fontSize: 17,
                fontStyle: "italic",
                color: "var(--text)",
                lineHeight: 1.7,
                opacity: 0.9,
              }}
            >
              &ldquo;Sintomas não surgem por acaso — eles carregam mensagens
              importantes sobre nossa história e a forma como lidamos com os
              desafios da vida.&rdquo;
            </p>
          </blockquote>

          <p style={{
            fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
            fontSize: 15,
            color: "var(--text-muted)",
            lineHeight: 1.78,
            marginBottom: "1rem",
          }}>
            Sou psicóloga, assistente social e neuropsicóloga clínica. Ao longo
            da minha trajetória, acompanhei adolescentes, adultos e famílias em
            processos de autoconhecimento, fortalecimento emocional e superação
            de desafios que impactam a saúde mental.
          </p>

          <p style={{
            fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
            fontSize: 15,
            color: "var(--text-muted)",
            lineHeight: 1.78,
            marginBottom: "2rem",
          }}>
            Minha atuação é baseada na escuta acolhedora e na identificação de
            padrões que muitas vezes se repetem ao longo das gerações —
            influenciando relacionamentos, emoções e até manifestações físicas
            do sofrimento.
          </p>

          {/* Chips */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {chips.map(chip => (
              <span
                key={chip}
                style={{
                  fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
                  fontSize: 12,
                  fontWeight: 500,
                  color: "var(--slate)",
                  background: "var(--slate-soft)",
                  border: "1px solid var(--border)",
                  borderRadius: 100,
                  padding: "5px 14px",
                  display: "inline-block",
                  letterSpacing: "0.01em",
                }}
              >
                {chip}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .sobre-grid { grid-template-columns: 1fr !important; }
          .sobre-photos { min-height: 500px !important; overflow: hidden !important; }
          .sobre-photos > div:first-child { width: 100% !important; }
          .sobre-photos > div:nth-child(2) { display: none !important; }
        }
      `}</style>
    </section>
  );
}
