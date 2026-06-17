"use client";
import { useEffect, useRef, useState } from "react";
import { WA_AGENDAR } from "../lib/constants";

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const atBottom = useRef(false);

  useEffect(() => {
    let rafId: number | null = null;

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (!atBottom.current) setVisible(window.scrollY > 500);
      });
    };

    // Immediate check on mount — handles bfcache page restore with scroll already set
    if (!atBottom.current) setVisible(window.scrollY > 500);

    window.addEventListener("scroll", onScroll, { passive: true });

    const ctaSection = document.getElementById("cta-final");
    let observer: IntersectionObserver | null = null;
    if (ctaSection) {
      observer = new IntersectionObserver(
        ([entry]) => {
          atBottom.current = entry.isIntersecting;
          if (entry.isIntersecting) setVisible(false);
        },
        { threshold: 0.25 }
      );
      observer.observe(ctaSection);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  return (
    <div
      className="sticky-cta-wrap"
      style={{
        position: "fixed",
        bottom: "1.5rem",
        right: "1.5rem",
        zIndex: 200,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(14px)",
        transition: "opacity 0.35s cubic-bezier(0.32,0.72,0,1), transform 0.35s cubic-bezier(0.32,0.72,0,1)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <a
        href={WA_AGENDAR}
        target="_blank"
        rel="noopener noreferrer"
        className="pill-cta"
        tabIndex={visible ? 0 : -1}
        style={{
          boxShadow: "0 4px 24px rgba(74,95,120,0.28)",
          fontSize: 14,
        }}
      >
        Agendar atendimento
        <span className="pill-cta-icon" aria-hidden="true" style={{ width: 30, height: 30, fontSize: 15 }}>→</span>
      </a>
    </div>
  );
}
