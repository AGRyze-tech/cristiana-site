"use client";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { WA_AGENDAR } from "../lib/constants";

const EASE = "cubic-bezier(0.32,0.72,0,1)";

const navLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-lock + body class for coordinating StickyCTA hiding
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    document.body.classList.toggle("nav-open", menuOpen);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("nav-open");
    };
  }, [menuOpen]);

  // Focus trap + Escape key for the dialog overlay
  useEffect(() => {
    if (!menuOpen || !overlayRef.current) return;

    const FOCUSABLE = 'a[href], button:not([disabled])';
    const els = Array.from(
      overlayRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
    ).filter(el => el.tabIndex !== -1);
    if (!els.length) return;

    els[0].focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMenuOpen(false); return; }
      if (e.key !== "Tab") return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* ── Floating Island Nav ── */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? "0" : "18px clamp(1rem, 4vw, 2.5rem)",
          transition: `padding 0.55s ${EASE}`,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            maxWidth: scrolled ? "100%" : 1080,
            margin: "0 auto",
            background: scrolled ? "var(--nav-bg)" : "rgba(28,36,50,0.45)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            borderRadius: scrolled ? 0 : 100,
            border: scrolled ? "none" : "1px solid rgba(255,255,255,0.14)",
            borderBottom: scrolled ? "1px solid var(--border)" : "none",
            padding: "0 clamp(1rem, 3vw, 2rem)",
            height: scrolled ? 62 : 54,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transition: `max-width 0.55s ${EASE}, background-color 0.55s ${EASE}, border-radius 0.55s ${EASE}, height 0.55s ${EASE}, border-color 0.55s ${EASE}`,
            pointerEvents: "auto",
          }}
        >
          {/* Brand */}
          <a href="#" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: 1 }}>
            <span
              style={{
                fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 17,
                color: scrolled ? "var(--text)" : "white",
                lineHeight: 1.1,
                transition: `color 0.4s ${EASE}`,
              }}
            >
              Cristiana Monteiro
            </span>
            <span
              style={{
                fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
                fontSize: 10,
                color: scrolled ? "var(--text-muted)" : "rgba(255,255,255,0.5)",
                letterSpacing: "0.06em",
                transition: `color 0.4s ${EASE}`,
              }}
            >
              Psicóloga · CRP 15/7813
            </span>
          </a>

          {/* Right side — ThemeToggle always; CTA desktop only; hamburger mobile only */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
            <ThemeToggle />
            <a
              href={WA_AGENDAR}
              target="_blank"
              rel="noopener noreferrer"
              className={`pill-cta nav-cta ${!scrolled ? "pill-cta-on-dark" : ""}`}
              style={{
                background: scrolled ? "var(--slate)" : "white",
                color: scrolled ? "white" : "var(--slate)",
              }}
            >
              Agendar atendimento
              <span className="pill-cta-icon" aria-hidden="true" style={{
                background: scrolled ? "rgba(255,255,255,0.15)" : "var(--slate-soft)",
              }}>
                →
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen ? "true" : "false"}
              aria-controls="nav-overlay"
              className="nav-hamburger"
              style={{
                display: "none",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: "10px",
                minWidth: 44,
                minHeight: 44,
                alignItems: "center",
                justifyContent: "center",
                touchAction: "manipulation",
              }}
            >
              <div style={{ position: "relative", width: 22, height: 14 }}>
                {/* Line 1 */}
                <span style={{
                  position: "absolute", left: 0, top: 0,
                  width: 22, height: 1.5,
                  background: scrolled ? "var(--text)" : "white",
                  borderRadius: 2,
                  transformOrigin: "center",
                  transform: menuOpen ? "translateY(6.25px) rotate(45deg)" : "none",
                  transition: `transform 0.42s ${EASE}, background-color 0.42s ${EASE}`,
                }} />
                {/* Line 2 */}
                <span style={{
                  position: "absolute", left: 0, top: "50%",
                  width: 22, height: 1.5,
                  background: scrolled ? "var(--text)" : "white",
                  borderRadius: 2,
                  transform: "translateY(-50%)",
                  opacity: menuOpen ? 0 : 1,
                  transition: `opacity 0.22s`,
                }} />
                {/* Line 3 */}
                <span style={{
                  position: "absolute", left: 0, bottom: 0,
                  width: 22, height: 1.5,
                  background: scrolled ? "var(--text)" : "white",
                  borderRadius: 2,
                  transformOrigin: "center",
                  transform: menuOpen ? "translateY(-6.25px) rotate(-45deg)" : "none",
                  transition: `transform 0.42s ${EASE}, background-color 0.42s ${EASE}`,
                }} />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile full-screen overlay menu ── */}
      <div
        id="nav-overlay"
        ref={overlayRef}
        {...(menuOpen
          ? { role: "dialog" as const, "aria-modal": "true" as const, "aria-label": "Menu de navegação" }
          : { "aria-hidden": "true" as const }
        )}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 101,  // above header (100) — overlay must cover the nav bar
          background: "rgba(12,18,28,0.96)",
          backdropFilter: "blur(32px)",
          WebkitBackdropFilter: "blur(32px)",
          opacity: menuOpen ? 1 : 0,
          visibility: menuOpen ? "visible" : "hidden",
          transition: `opacity 0.42s ${EASE}, visibility 0.42s`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 clamp(2rem, 8vw, 4rem)",
          pointerEvents: menuOpen ? "auto" : "none",
          overscrollBehavior: "contain",
        }}
      >
        {/* Links */}
        <nav style={{ marginBottom: "2.5rem" }}>
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              style={{
                display: "block",
                fontFamily: "var(--font-playfair), 'Playfair Display', serif",
                fontSize: "clamp(2.2rem, 9vw, 3.8rem)",
                fontStyle: "italic",
                fontWeight: 400,
                color: "white",
                textDecoration: "none",
                padding: "0.35rem 0",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                transform: menuOpen ? "translateY(0)" : "translateY(40px)",
                opacity: menuOpen ? 1 : 0,
                transition: `transform 0.6s ${EASE} ${90 + i * 55}ms, opacity 0.45s ${70 + i * 55}ms`,
                letterSpacing: "-0.02em",
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA in menu */}
        <div
          style={{
            transform: menuOpen ? "translateY(0)" : "translateY(40px)",
            opacity: menuOpen ? 1 : 0,
            transition: `transform 0.6s ${EASE} ${90 + navLinks.length * 55}ms, opacity 0.45s ${70 + navLinks.length * 55}ms`,
          }}
        >
          <a
            href={WA_AGENDAR}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-cta"
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
            style={{ fontSize: 15, padding: "12px 12px 12px 24px" }}
          >
            Agendar atendimento
            <span className="pill-cta-icon" aria-hidden="true" style={{ width: 38, height: 38, fontSize: 18 }}>→</span>
          </a>
        </div>

        {/* Sub-info */}
        <p
          style={{
            marginTop: "2.5rem",
            fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
            fontSize: 12,
            color: "rgba(255,255,255,0.3)",
            transform: menuOpen ? "translateY(0)" : "translateY(20px)",
            opacity: menuOpen ? 1 : 0,
            transition: `transform 0.6s ${EASE} ${90 + (navLinks.length + 1) * 55}ms, opacity 0.45s ${70 + (navLinks.length + 1) * 55}ms`,
          }}
        >
          Maceió, AL · Presencial e Online
        </p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-cta { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}
