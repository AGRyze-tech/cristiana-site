"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const EASE = [0.32, 0.72, 0, 1] as [number, number, number, number];

const depoimentos = [
  "Eu me senti entendida — e não somente julgada. Acho importante entender as causas, do que só receber tarefas.",
  "O acolhimento foi a parte que mais me tocou. A validação dos meus sentimentos foi importante para que eu entendesse que realmente preciso buscar respostas.",
  "Através do atendimento sistêmico, tive mais visualização e entendimento dos meus hábitos — e como me prejudicaram durante todo esse tempo.",
  "Me senti vista pela atenção que recebi. Gostei do foco na família e de entender melhor os primeiros estágios de vida.",
  "Foi a forma como tudo foi explicado. Ficou muito claro para mim.",
];

export default function Depoimentos() {
  return (
    <section
      id="depoimentos"
      style={{ position: "relative", background: "var(--slate)", overflow: "hidden" }}
    >
      <Image
        src="/SAVE_20251209_190035.jpg.jpeg"
        fill
        alt=""
        aria-hidden="true"
        style={{ objectFit: "cover", objectPosition: "center top", opacity: 0.12 }}
        sizes="100vw"
      />

      {/* Ambient orbs */}
      <div style={{
        position: "absolute", top: "-5%", left: "-5%",
        width: 400, height: 400, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(168,120,136,0.15) 0%, transparent 70%)",
        filter: "blur(60px)", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "-10%", right: "5%",
        width: 350, height: 350, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(74,95,120,0.2) 0%, transparent 70%)",
        filter: "blur(60px)", pointerEvents: "none",
      }} />

      <div style={{
        position: "relative",
        zIndex: 1,
        padding: "clamp(5rem,12vw,9rem) clamp(1.5rem,5vw,5rem)",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24, filter: "blur(5px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: EASE }}
            style={{ textAlign: "center", marginBottom: "clamp(3rem,7vw,5rem)" }}
          >
            <span style={{
              display: "inline-flex",
              alignItems: "center",
              fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
              fontSize: 10,
              fontWeight: 500,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.4)",
              border: "1px solid rgba(255,255,255,0.14)",
              borderRadius: 100,
              padding: "5px 14px",
              marginBottom: "1.25rem",
            }}>
              Feedback de Pacientes
            </span>
            <h2 className="balance" style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', serif",
              fontStyle: "italic",
              fontSize: "clamp(1.7rem,4vw,2.5rem)",
              fontWeight: 400,
              color: "white",
              marginBottom: "0.75rem",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}>
              O que mais importa: ser vista e compreendida.
            </h2>
            <p style={{
              fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
              fontSize: 14,
              color: "rgba(255,255,255,0.42)",
            }}>
              Registros de sessões — compartilhados com autorização.
            </p>
          </motion.div>

          {/* Cards grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.09 } },
              hidden: {},
            }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 14,
            }}
            className="dep-grid"
          >
            {depoimentos.map((dep, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 28, filter: "blur(4px)" },
                  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: EASE } },
                }}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 20,
                  padding: "1.75rem",
                  display: "flex",
                  flexDirection: "column",
                  backdropFilter: "none",
                }}
              >
                <p aria-hidden="true" style={{
                  fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                  fontSize: "3.5rem",
                  color: "rgba(168,120,136,0.38)",
                  lineHeight: 0.8,
                  marginBottom: "0.25rem",
                  userSelect: "none",
                }}>
                  &ldquo;
                </p>
                <p style={{
                  fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                  fontSize: 15,
                  fontStyle: "italic",
                  color: "rgba(255,255,255,0.82)",
                  lineHeight: 1.78,
                  flex: 1,
                  marginBottom: "1.25rem",
                }}>
                  {dep}
                </p>
                <div>
                  <div style={{ height: 1, background: "rgba(255,255,255,0.1)", marginBottom: "0.75rem" }} />
                  <span style={{
                    fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
                    fontSize: 12,
                    color: "rgba(255,255,255,0.4)",
                    letterSpacing: "0.04em",
                  }}>
                    Paciente
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (min-width: 640px) and (max-width: 900px) {
          .dep-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 640px) {
          .dep-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
