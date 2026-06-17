"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { WA_BASE as WA } from "../lib/constants";

const EASE = [0.32, 0.72, 0, 1] as [number, number, number, number];

const cards = [
  {
    id: "psicoterapia",
    num: "01",
    badge: { label: "Presencial e Online", type: "slate" },
    title: "Psicoterapia",
    text: "Atendimento psicológico baseado em evidências científicas para adolescentes e adultos, voltado ao desenvolvimento emocional, saúde mental e qualidade de vida.",
    cta: "Agendar Atendimento",
    href: WA + "Ol%C3%A1%2C+Cristiana!+Gostaria+de+agendar+um+atendimento+de+psicoterapia.",
    className: "card-psicoterapia",
  },
  {
    id: "avalpsi",
    num: "02",
    title: "Avaliação Psicológica",
    text: "Processo técnico-científico para compreensão de aspectos emocionais, comportamentais e cognitivos.",
    cta: "Solicitar Avaliação",
    href: WA + "Gostaria+de+solicitar+uma+avalia%C3%A7%C3%A3o+psicol%C3%B3gica.",
    className: "card-avalpsi",
  },
  {
    id: "neuro",
    num: "03",
    badge: { label: "Pacote disponível", type: "rose" },
    title: "Avaliação Neuropsicológica",
    text: "Investigação das funções cognitivas com emissão de documento psicológico.",
    bullets: "Atenção e memória · Aprendizagem · Neurodesenvolvimento · Reabilitação cognitiva",
    cta: "Solicitar Avaliação",
    href: WA + "Gostaria+de+solicitar+uma+avalia%C3%A7%C3%A3o+neuropsicol%C3%B3gica.",
    className: "card-neuro",
  },
  {
    id: "consultoria",
    num: "04",
    title: "Consultoria Psicossocial",
    text: "Projetos para empresas, escolas, terceiro setor e órgãos públicos.",
    cta: "Solicitar Proposta",
    href: WA + "Gostaria+de+solicitar+uma+proposta+de+consultoria.",
    className: "card-consultoria",
  },
  {
    id: "foto",
    isPhoto: true,
    className: "card-foto-ambiente",
  },
  {
    id: "palestras",
    num: "05",
    title: "Palestras e Capacitações",
    text: "Treinamentos sobre saúde mental, inteligência emocional e desenvolvimento de equipes.",
    cta: "Solicitar Orçamento",
    href: WA + "Gostaria+de+um+or%C3%A7amento+para+palestra+ou+capacita%C3%A7%C3%A3o.",
    className: "card-palestras",
  },
];

export default function Servicos() {
  return (
    <section
      id="servicos"
      style={{
        background: "var(--bg-alt)",
        padding: "clamp(5rem,12vw,8rem) clamp(1.5rem,5vw,5rem)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          style={{ marginBottom: "clamp(2.5rem,5vw,3.5rem)" }}
        >
          <span className="eyebrow">Serviços</span>
          <h2
            className="balance"
            style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', serif",
              fontStyle: "italic",
              fontSize: "clamp(1.7rem,4vw,2.5rem)",
              fontWeight: 400,
              color: "var(--text)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            Como posso caminhar ao seu lado.
          </h2>
        </motion.div>

        {/* Bento grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.07 } },
            hidden: {},
          }}
          className="bento"
        >
          {cards.map(card => (
            <motion.div
              key={card.id}
              variants={{
                hidden: { opacity: 0, y: 28, filter: "blur(4px)" },
                visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: EASE } },
              }}
              className={`doppelrand ${card.className}`}
            >
              {card.isPhoto ? (
                /* Photo card — no inner padding shell */
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    minHeight: 300,
                    borderRadius: 18,
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <Image
                    src="/SAVE_20251209_190045.jpg.jpeg"
                    fill
                    alt="Cristiana de França Monteiro no consultório"
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
              ) : (
                /* Content card — inner core with shine */
                <div
                  className="doppelrand-inner"
                  style={{ padding: "clamp(1.5rem,3vw,2rem)", position: "relative" }}
                >
                  {/* Decorative number */}
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: 0,
                      right: "1.25rem",
                      fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                      fontSize: "5rem",
                      fontWeight: 400,
                      color: "var(--border)",
                      lineHeight: 1,
                      pointerEvents: "none",
                      userSelect: "none",
                      opacity: 0.7,
                    }}
                  >
                    {card.num}
                  </span>

                  {/* Badge */}
                  {card.badge && (
                    <span
                      style={{
                        display: "inline-block",
                        fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
                        fontSize: 11,
                        fontWeight: 500,
                        letterSpacing: "0.04em",
                        padding: "4px 12px",
                        borderRadius: 100,
                        marginBottom: "1rem",
                        ...(card.badge.type === "slate"
                          ? {
                              background: "var(--slate-soft)",
                              border: "1px solid rgba(74,95,120,0.3)",
                              color: "var(--slate)",
                            }
                          : {
                              background: "var(--rose-soft)",
                              border: "1px solid rgba(168,120,136,0.3)",
                              color: "var(--rose)",
                            }),
                      }}
                    >
                      {card.badge.label}
                    </span>
                  )}

                  {/* Divider */}
                  <div style={{
                    width: 28,
                    height: 1.5,
                    background: "var(--slate)",
                    opacity: 0.5,
                    margin: card.badge ? "0.5rem 0 1rem" : "0.75rem 0 1rem",
                  }} />

                  {/* Title */}
                  <h3
                    className="balance"
                    style={{
                      fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                      fontWeight: 700,
                      fontSize: 21,
                      color: "var(--text)",
                      marginBottom: "0.7rem",
                      lineHeight: 1.2,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {card.title}
                  </h3>

                  {/* Text */}
                  <p
                    style={{
                      fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
                      fontSize: 14,
                      color: "var(--text-muted)",
                      lineHeight: 1.68,
                      marginBottom: card.bullets ? "0.6rem" : "1.5rem",
                    }}
                  >
                    {card.text}
                  </p>

                  {/* Bullets */}
                  {card.bullets && (
                    <p
                      style={{
                        fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
                        fontSize: 12,
                        color: "var(--rose)",
                        marginBottom: "1.5rem",
                        lineHeight: 1.6,
                        letterSpacing: "0.01em",
                      }}
                    >
                      {card.bullets}
                    </p>
                  )}

                  {/* Button-in-button CTA */}
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-cta"
                    style={{ fontSize: 13 }}
                  >
                    {card.cta}
                    <span className="pill-cta-icon" aria-hidden="true" style={{ width: 28, height: 28, fontSize: 14 }}>→</span>
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .bento {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }
        .card-psicoterapia  { grid-column: span 2; }
        .card-avalpsi       { grid-column: span 1; }
        .card-neuro         { grid-column: span 1; }
        .card-consultoria   { grid-column: span 1; }
        .card-foto-ambiente { grid-column: span 1; grid-row: span 2; }
        .card-palestras     { grid-column: span 2; }

        @media (max-width: 768px) {
          .bento { grid-template-columns: 1fr !important; }
          .card-psicoterapia,
          .card-avalpsi,
          .card-neuro,
          .card-consultoria,
          .card-foto-ambiente,
          .card-palestras {
            grid-column: span 1 !important;
            grid-row: span 1 !important;
          }
        }
      `}</style>
    </section>
  );
}
