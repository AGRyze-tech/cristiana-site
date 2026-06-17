"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.32, 0.72, 0, 1] as [number, number, number, number];

const faqs = [
  {
    q: "Qual o valor das sessões?",
    a: "Os valores são informados diretamente pelo WhatsApp, de acordo com o serviço e suas necessidades.",
  },
  {
    q: "Como é a primeira sessão?",
    a: "Um momento de escuta — para entender sua história e o que você busca. A partir daí, construímos o caminho juntos.",
  },
  {
    q: "Qual a diferença entre avaliação psicológica e neuropsicológica?",
    a: "A psicológica avalia aspectos emocionais e de personalidade. A neuropsicológica investiga funções cognitivas como atenção e memória, com emissão de documento formal.",
  },
  {
    q: "Atende planos de saúde?",
    a: "O atendimento é particular. Emito recibo para reembolso quando o plano prevê essa possibilidade.",
  },
  {
    q: "Como funciona o online?",
    a: "Por videochamada, em horário agendado. Você precisa de um lugar tranquilo e conexão à internet.",
  },
];

function AccordionItem({
  q, a, open, onToggle, id,
}: {
  q: string; a: string; open: boolean; onToggle: () => void; id: string;
}) {
  const panelId = `${id}-panel`;
  return (
    <div style={{ borderBottom: "1px solid var(--border)" }}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open ? "true" : "false"}
        aria-controls={panelId}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1.25rem 0",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          minHeight: 44,
          gap: "1rem",
          touchAction: "manipulation",
        }}
      >
        <span style={{
          fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
          fontSize: 15,
          fontWeight: 500,
          color: "var(--text)",
          lineHeight: 1.45,
        }}>
          {q}
        </span>
        <span aria-hidden="true" style={{
          fontFamily: "var(--font-playfair), 'Playfair Display', serif",
          fontSize: 20,
          color: "var(--slate)",
          flexShrink: 0,
          lineHeight: 1,
          display: "block",
          width: 28,
          height: 28,
          textAlign: "center",
          transform: open ? "rotate(45deg)" : "rotate(0deg)",
          transition: `transform 0.38s cubic-bezier(0.32,0.72,0,1)`,
        }}>
          +
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: EASE }}
            style={{ overflow: "hidden" }}
          >
            <p style={{
              fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
              fontSize: 14,
              color: "var(--text-muted)",
              lineHeight: 1.72,
              paddingBottom: "1.25rem",
            }}>
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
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
          gridTemplateColumns: "60% 38%",
          gap: "clamp(2rem,6vw,5rem)",
          alignItems: "start",
        }}
        className="faq-grid"
      >
        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(5px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          <span className="eyebrow">Dúvidas Frequentes</span>
          <h2 className="balance" style={{
            fontFamily: "var(--font-playfair), 'Playfair Display', serif",
            fontSize: "clamp(1.4rem,3.5vw,1.9rem)",
            fontWeight: 400,
            color: "var(--text)",
            marginBottom: "2.25rem",
            lineHeight: 1.22,
            letterSpacing: "-0.015em",
          }}>
            Perguntas comuns.
          </h2>

          <div style={{ borderTop: "1px solid var(--border)" }}>
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                id={`faq-${i}`}
                q={f.q}
                a={f.a}
                open={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? null : i)}
              />
            ))}
          </div>
        </motion.div>

        {/* Photo — desktop only */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.14, ease: EASE }}
          className="faq-photo doppelrand"
          style={{ position: "sticky", top: 90 }}
        >
          <div style={{
            borderRadius: 18,
            overflow: "hidden",
            height: 460,
            position: "relative",
            boxShadow: "var(--inner-shine)",
          }}>
            <Image
              src="/SAVE_20251209_190057.jpg.jpeg"
              fill
              alt="Cristiana de França Monteiro"
              style={{ objectFit: "cover", objectPosition: "center top" }}
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .faq-grid { grid-template-columns: 1fr !important; }
          .faq-photo { display: none !important; }
        }
      `}</style>
    </section>
  );
}
