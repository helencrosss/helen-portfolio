const projects = [
  {
    id: "01",
    title: "Estrategia de Posicionamiento",
    category: "Branding",
    desc: "Desarrollo de estrategia de posicionamiento para empresa B2C local. Análisis competitivo, definición de buyer persona y mapa de propuesta de valor.",
    tags: ["Branding", "Análisis", "Positioning"],
    color: "var(--rose)",
    border: "var(--rose-dim)",
    bg: "rgba(245,184,196,0.08)",
  },
  {
    id: "02",
    title: "Plan de Comunicación Integrada",
    category: "Campaña",
    desc: "Plan 360° de comunicación para lanzamiento de producto. Integración de canales digitales y tradicionales con presupuesto optimizado.",
    tags: ["IMC", "Digital", "Campaña"],
    color: "var(--lavender)",
    border: "#B3A0D4",
    bg: "rgba(212,197,232,0.08)",
  },
  {
    id: "03",
    title: "Auditoría de Redes Sociales",
    category: "Social Media",
    desc: "Auditoría completa de presencia digital, benchmarking competitivo y propuesta de estrategia de contenidos con calendario editorial.",
    tags: ["Social Media", "Análisis", "Contenido"],
    color: "var(--mint)",
    border: "#7ACCA4",
    bg: "rgba(188,232,212,0.08)",
  },
  {
    id: "04",
    title: "Plan Comercial de Ventas",
    category: "Ventas",
    desc: "Diseño de plan comercial con segmentación de mercado, definición de objetivos SMART, estrategia de precios y proyección de resultados.",
    tags: ["Ventas", "Estrategia", "KPIs"],
    color: "var(--peach)",
    border: "#E0A870",
    bg: "rgba(245,217,188,0.08)",
  },
  {
    id: "05",
    title: "Investigación de Mercado",
    category: "Research",
    desc: "Estudio cuali-cuantitativo de comportamiento del consumidor con análisis PESTEL, FODA y recomendaciones estratégicas accionables.",
    tags: ["Research", "FODA", "Consumidor"],
    color: "var(--sky)",
    border: "#7ABEE0",
    bg: "rgba(188,224,245,0.08)",
  },
  {
    id: "06",
    title: "Gerencia de Marca",
    category: "Brand Management",
    desc: "Gestión integral de identidad de marca: arquitectura, manual de uso, lineamientos de voz y tono, y métricas de brand equity.",
    tags: ["Brand", "Identidad", "Manual"],
    color: "var(--lilac)",
    border: "#C08ECC",
    bg: "rgba(232,188,238,0.08)",
  },
];

export default function Projects() {
  return (
    <section
      id="proyectos"
      className="section-pad"
      style={{
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Guides */}
      <div className="h-guide" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
      <div className="v-guide" style={{ right: "48px", opacity: 0.3 }} />

      {/* Background large number */}
      <div style={{
        position: "absolute",
        right: "60px",
        top: "80px",
        fontSize: "18rem",
        fontWeight: 900,
        color: "var(--grid)",
        lineHeight: 1,
        letterSpacing: "-0.05em",
        pointerEvents: "none",
        userSelect: "none",
        fontFamily: "'Courier New', monospace",
      }}>
        04
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Section label */}
        <div className="geo-divider" style={{ marginBottom: "64px" }}>
          <span className="geo-tag">SEC. 04 — Proyectos</span>
        </div>

        <h2 style={{
          fontSize: "clamp(2rem, 4vw, 3rem)",
          fontWeight: 800,
          letterSpacing: "-0.02em",
          marginBottom: "16px",
          color: "var(--ink)",
          lineHeight: 1.1,
        }}>
          Trabajo seleccionado
        </h2>
        <p style={{ color: "var(--ink-mid)", marginBottom: "64px", fontSize: "0.9rem" }}>
          Proyectos académicos y profesionales representativos.
        </p>

        {/* 3-column grid (1 on mobile) */}
        <div className="projects-grid">
          {projects.map(({ id, title, category, desc, tags, color, border, bg }) => (
            <div
              key={id}
              className="geo-card bracket"
              style={{
                padding: "32px",
                background: bg,
                border: `1px solid ${border}`,
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              {/* Top row */}
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}>
                <span className="coord" style={{ fontFamily: "'Courier New', monospace", fontSize: "0.75rem" }}>
                  {id}
                </span>
                <span style={{
                  fontSize: "0.6rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "white",
                  background: color,
                  padding: "4px 8px",
                  opacity: 0.85,
                }}>
                  {category}
                </span>
              </div>

              {/* Divider */}
              <div style={{ height: "1px", background: border, opacity: 0.5 }} />

              {/* Title */}
              <h3 style={{
                fontSize: "1rem",
                fontWeight: 700,
                lineHeight: 1.3,
                color: "var(--ink)",
                letterSpacing: "-0.01em",
              }}>
                {title}
              </h3>

              {/* Description */}
              <p style={{
                fontSize: "0.8rem",
                lineHeight: 1.7,
                color: "var(--ink-mid)",
                flex: 1,
              }}>
                {desc}
              </p>

              {/* Tags */}
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "auto" }}>
                {tags.map((tag) => (
                  <span key={tag} style={{
                    fontSize: "0.6rem",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    padding: "3px 8px",
                    border: `1px solid ${border}`,
                    color: "var(--ink-mid)",
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
