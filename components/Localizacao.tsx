"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { WA_CONVERSAR } from "../lib/constants";

const EASE = [0.32, 0.72, 0, 1] as [number, number, number, number];

export default function Localizacao() {
  return (
    <section
      id="contato"
      style={{
        background: "var(--bg-alt)",
        padding: "clamp(5rem,12vw,9rem) clamp(1.5rem,5vw,5rem)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(2rem,5vw,4rem)",
          alignItems: "center",
        }}
        className="loc-grid"
      >
        {/* Left: photo */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: "blur(5px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          <div className="doppelrand">
            <div style={{
              borderRadius: 18,
              overflow: "hidden",
              height: 340,
              position: "relative",
              boxShadow: "var(--inner-shine)",
            }}>
              <Image
                src="/SAVE_20251209_185921.jpg.jpeg"
                fill
                alt="Cristiana de França Monteiro"
                style={{ objectFit: "cover", objectPosition: "center top" }}
                sizes="(max-width: 768px) 100vw, 35vw"
              />
            </div>
          </div>
          <p style={{
            fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
            fontSize: 13,
            color: "var(--text-muted)",
            marginTop: "0.875rem",
            paddingLeft: "0.25rem",
            letterSpacing: "0.01em",
          }}>
            Edifício Office 203 · Farol · Maceió, AL
          </p>
        </motion.div>

        {/* Right: contact card */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: "blur(5px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
          className="doppelrand"
        >
          <div
            className="doppelrand-inner"
            style={{ padding: "2rem 2rem 2.25rem" }}
          >
            <span className="eyebrow">Localização &amp; Contato</span>

            <h2 className="balance" style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', serif",
              fontStyle: "italic",
              fontSize: "clamp(1.4rem,3vw,1.75rem)",
              fontWeight: 400,
              color: "var(--text)",
              marginBottom: "0.75rem",
              lineHeight: 1.2,
              letterSpacing: "-0.015em",
            }}>
              Vamos conversar?
            </h2>
            <p style={{
              fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
              fontSize: 14,
              color: "var(--text-muted)",
              lineHeight: 1.7,
              marginBottom: "1.75rem",
            }}>
              Escolha o serviço e mande uma mensagem — respondo com agilidade.
            </p>

            {/* Info rows */}
            <div style={{ marginBottom: "1.75rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {[
                { label: "Edifício Office 203, Farol, Maceió — AL" },
                { label: "Atendimento presencial e online" },
              ].map((row, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.7rem 0.875rem",
                    background: "var(--slate-soft)",
                    borderRadius: 10,
                    border: "1px solid var(--border)",
                  }}
                >
                  <span aria-hidden="true" style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "var(--rose)",
                    flexShrink: 0,
                  }} />
                  <span style={{
                    fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
                    fontSize: 13,
                    color: "var(--text-muted)",
                    lineHeight: 1.5,
                  }}>
                    {row.label}
                  </span>
                </div>
              ))}
            </div>

            <a
              href={WA_CONVERSAR}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-cta"
              style={{ width: "100%", justifyContent: "center", borderRadius: 12, padding: "14px 20px", fontSize: 15 }}
            >
              Abrir WhatsApp
              <span className="pill-cta-icon" aria-hidden="true" style={{ width: 36, height: 36, fontSize: 18 }}>→</span>
            </a>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .loc-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
