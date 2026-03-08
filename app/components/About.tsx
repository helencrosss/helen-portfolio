const facts = [
  { icon: "◈", label: "Licenciatura",   value: "Mercadotecnia Estratégica" },
  { icon: "◈", label: "Especialidad",   value: "Estrategia de Marca" },
  { icon: "◈", label: "Intereses",      value: "Marketing Digital · Ventas · Branding" },
  { icon: "◈", label: "Idiomas",        value: "Español · Inglés" },
];

export default function About() {
  return (
    <section
      id="sobre-mi"
      className="geo-section section-pad"
      style={{
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Horizontal guides */}
      <div className="h-guide" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
      <div className="h-guide-accent" style={{ position: "absolute", top: "60px", left: "48px", right: "48px" }} />

      {/* Right vertical accent */}
      <div className="v-guide" style={{ right: "48px", opacity: 0.4 }} />

      {/* Decorative rectangle (blueprint style) */}
      <div style={{
        position: "absolute",
        right: "80px",
        top: "120px",
        width: "280px",
        height: "280px",
        border: "1px solid var(--lavender)",
        pointerEvents: "none",
        opacity: 0.6,
      }} />
      <div style={{
        position: "absolute",
        right: "110px",
        top: "150px",
        width: "220px",
        height: "220px",
        border: "1px dashed var(--lavender)",
        pointerEvents: "none",
        opacity: 0.4,
      }} />
      {/* Center dot */}
      <div style={{
        position: "absolute",
        right: "219px",
        top: "259px",
        width: "4px",
        height: "4px",
        background: "var(--lavender)",
        borderRadius: "50%",
        opacity: 0.8,
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Section label */}
        <div className="geo-divider" style={{ marginBottom: "64px" }}>
          <span className="geo-tag">SEC. 02 — Sobre mí</span>
        </div>

        <div className="about-grid">

          {/* Left: text */}
          <div>
            <h2 style={{
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              marginBottom: "32px",
              color: "var(--ink)",
            }}>
              Estratega de
              <span style={{
                display: "block",
                color: "transparent",
                WebkitTextStroke: "2px var(--ink)",
              }}>
                marca con
              </span>
              <span style={{ color: "var(--rose-dim)" }}>propósito.</span>
            </h2>

            <p style={{
              lineHeight: 1.8,
              color: "var(--ink-mid)",
              fontSize: "1rem",
              marginBottom: "24px",
              maxWidth: "440px",
            }}>
              Soy Helen Cross, egresada de Mercadotecnia Estratégica con
              pasión por construir marcas auténticas y estrategias que
              conectan con las personas.
            </p>
            <p style={{
              lineHeight: 1.8,
              color: "var(--ink-mid)",
              fontSize: "1rem",
              maxWidth: "440px",
            }}>
              Mi enfoque combina análisis de mercado, creatividad y
              pensamiento sistémico para diseñar campañas y planes
              comerciales con impacto real.
            </p>

            {/* Colored accent bar */}
            <div style={{
              marginTop: "40px",
              height: "4px",
              width: "200px",
              background: "linear-gradient(90deg, var(--lavender), var(--rose), var(--peach))",
              borderRadius: "2px",
            }} />
          </div>

          {/* Right: fact grid */}
          <div style={{ display: "grid", gap: "2px" }}>
            {/* Header row */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "32px 140px 1fr",
              gap: "16px",
              padding: "12px 0",
              borderBottom: "2px solid var(--ink)",
              marginBottom: "2px",
            }}>
              <span className="coord">#</span>
              <span className="coord">Campo</span>
              <span className="coord">Valor</span>
            </div>

            {facts.map(({ icon, label, value }, i) => (
              <div
                key={label}
                style={{
                  display: "grid",
                  gridTemplateColumns: "32px 140px 1fr",
                  gap: "16px",
                  padding: "18px 0",
                  borderBottom: "1px solid var(--grid)",
                  alignItems: "center",
                  transition: "background 0.15s ease",
                }}
                className="bracket-lavender"
              >
                <span style={{ color: "var(--lavender)", fontSize: "1rem" }}>{icon}</span>
                <span style={{
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--ink-soft)",
                }}>{label}</span>
                <span style={{
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: "var(--ink)",
                }}>{value}</span>
              </div>
            ))}

            {/* Row index labels */}
            <div className="coord" style={{ textAlign: "right", marginTop: "16px" }}>
              {facts.length} registros · actualizado 2025
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
