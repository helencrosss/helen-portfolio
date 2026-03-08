const categories = [
  {
    title: "Marketing Digital",
    color: "var(--rose)",
    borderColor: "var(--rose-dim)",
    bgColor: "rgba(245,184,196,0.12)",
    skills: [
      "Estrategia de contenidos",
      "SEO / SEM",
      "Social Media Marketing",
      "Email Marketing",
      "Analítica web",
      "Google Analytics",
    ],
  },
  {
    title: "Gestión Comercial",
    color: "var(--lavender)",
    borderColor: "#B3A0D4",
    bgColor: "rgba(212,197,232,0.12)",
    skills: [
      "Dirección de ventas",
      "Gestión de CRM",
      "Negociación",
      "KPI & Métricas",
      "Presupuesto",
      "Pipeline comercial",
    ],
  },
  {
    title: "Estrategia de Marca",
    color: "var(--mint)",
    borderColor: "#7ACCA4",
    bgColor: "rgba(188,232,212,0.12)",
    skills: [
      "Branding & Identidad",
      "Posicionamiento",
      "Investigación de mercado",
      "Brief creativo",
      "Customer Journey",
      "Brand storytelling",
    ],
  },
  {
    title: "Herramientas",
    color: "var(--sky)",
    borderColor: "#7ABEE0",
    bgColor: "rgba(188,224,245,0.12)",
    skills: [
      "Canva Pro",
      "Notion",
      "PowerPoint avanzado",
      "Excel / Sheets",
      "Meta Business Suite",
      "Mailchimp",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="habilidades"
      className="section-pad"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "rgba(212,197,232,0.06)",
      }}
    >
      {/* Horizontal guides */}
      <div className="h-guide" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
      <div className="h-guide" style={{ position: "absolute", bottom: 0, left: 0, right: 0 }} />

      {/* Vertical guides */}
      <div className="v-guide" style={{ left: "25%", top: 0, opacity: 0.3 }} />
      <div className="v-guide" style={{ left: "50%", top: 0, opacity: 0.3 }} />
      <div className="v-guide" style={{ left: "75%", top: 0, opacity: 0.3 }} />

      {/* Corner cross-markers at grid intersections */}
      {["25%", "50%", "75%"].map((x, i) => (
        <div key={i} style={{
          position: "absolute",
          left: x,
          top: 0,
          transform: "translateX(-50%)",
          width: "10px",
          height: "10px",
          borderRadius: "50%",
          background: "var(--grid-bold)",
          opacity: 0.5,
          pointerEvents: "none",
        }} />
      ))}

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Section label */}
        <div className="geo-divider" style={{ marginBottom: "64px" }}>
          <span className="geo-tag">SEC. 03 — Habilidades</span>
        </div>

        <h2 style={{
          fontSize: "clamp(2rem, 4vw, 3rem)",
          fontWeight: 800,
          letterSpacing: "-0.02em",
          marginBottom: "64px",
          color: "var(--ink)",
          lineHeight: 1.1,
        }}>
          Áreas de expertise
        </h2>

        {/* 4-column grid (2 on mobile) */}
        <div className="skills-grid">
          {categories.map(({ title, color, borderColor, bgColor, skills }) => (
            <div
              key={title}
              className="geo-card bracket"
              style={{
                padding: "32px 24px",
                background: bgColor,
                border: `1px solid ${borderColor}`,
              }}
            >
              {/* Category header */}
              <div style={{
                width: "8px",
                height: "8px",
                background: color,
                marginBottom: "16px",
                borderRadius: "1px",
              }} />
              <h3 style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--ink)",
                marginBottom: "24px",
                borderBottom: `1px solid ${borderColor}`,
                paddingBottom: "12px",
              }}>
                {title}
              </h3>

              {/* Skills list */}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {skills.map((skill) => (
                  <div
                    key={skill}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      fontSize: "0.8rem",
                      color: "var(--ink)",
                      fontWeight: 400,
                    }}
                  >
                    <div style={{
                      width: "4px",
                      height: "4px",
                      background: borderColor,
                      flexShrink: 0,
                      borderRadius: "1px",
                    }} />
                    {skill}
                  </div>
                ))}
              </div>

              {/* Count */}
              <div className="coord" style={{ marginTop: "24px", textAlign: "right" }}>
                {skills.length} skills
              </div>
            </div>
          ))}
        </div>

        {/* Bottom accent */}
        <div style={{
          marginTop: "64px",
          display: "flex",
          gap: "24px",
          alignItems: "center",
          flexWrap: "wrap",
        }}>
          <div className="h-guide" style={{ flex: 1 }} />
          <span className="coord">Total: {categories.reduce((a, c) => a + c.skills.length, 0)} competencias documentadas</span>
          <div className="h-guide" style={{ flex: 1 }} />
        </div>
      </div>
    </section>
  );
}
