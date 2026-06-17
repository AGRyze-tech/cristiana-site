export default function Footer() {
  return (
    <footer
      style={{
        background: "#0F1520",
        padding: "2rem clamp(1.5rem,5vw,4rem)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1.5rem",
        }}
      >
        <div>
          <p
            style={{
              fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
              fontSize: 13,
              color: "rgba(255,255,255,0.35)",
              marginBottom: "0.25rem",
            }}
          >
            Cristiana Monteiro · Psicóloga · CRP 15/7813
          </p>
          <p
            style={{
              fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
              fontSize: 13,
              color: "rgba(255,255,255,0.25)",
            }}
          >
            Maceió, AL · Presencial e Online
          </p>
        </div>

        <div>
          <p
            style={{
              fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
              fontSize: 13,
              color: "rgba(255,255,255,0.25)",
              textAlign: "right",
              lineHeight: 1.7,
            }}
          >
            Psicoterapia · Avaliação Psicológica
            <br />
            Avaliação Neuropsicológica · Consultoria · Palestras
          </p>
        </div>
      </div>

      <div
        style={{
          maxWidth: 1200,
          margin: "1rem auto 0",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          paddingTop: "1rem",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-dm), 'DM Sans', sans-serif",
            fontSize: 12,
            color: "rgba(255,255,255,0.2)",
          }}
        >
          Desenvolvido por RyzeSystems
        </p>
      </div>
    </footer>
  );
}
