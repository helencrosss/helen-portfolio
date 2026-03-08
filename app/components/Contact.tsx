"use client";
import { getYear } from "../lib/getYear";

export default function Contact() {
  return (
    <section
      id="contacto"
      className="section-pad"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "rgba(245,184,196,0.05)",
      }}
    >
      {/* Guides */}
      <div className="h-guide" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
      <div className="h-guide-accent" style={{ position: "absolute", top: "60px", left: "48px", right: "48px" }} />
      <div className="v-guide" style={{ left: "48px", opacity: 0.3 }} />
      <div className="v-guide" style={{ right: "48px", opacity: 0.3 }} />

      {/* Decorative geometric shapes */}
      <div style={{
        position: "absolute",
        left: "80px",
        bottom: "120px",
        width: "160px",
        height: "160px",
        border: "1px solid var(--rose)",
        transform: "rotate(45deg)",
        opacity: 0.3,
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        left: "140px",
        bottom: "180px",
        width: "80px",
        height: "80px",
        border: "1px solid var(--lavender)",
        transform: "rotate(45deg)",
        opacity: 0.4,
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Section label */}
        <div className="geo-divider" style={{ marginBottom: "64px" }}>
          <span className="geo-tag">SEC. 05 — Contacto</span>
        </div>

        <div className="contact-grid">
          {/* Left: text */}
          <div>
            <h2 style={{
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              marginBottom: "24px",
              color: "var(--ink)",
            }}>
              Hablemos
              <span style={{
                display: "block",
                color: "transparent",
                WebkitTextStroke: "2px var(--rose-dim)",
              }}>
                estrategia.
              </span>
            </h2>
            <p style={{
              lineHeight: 1.8,
              color: "var(--ink-mid)",
              fontSize: "1rem",
              maxWidth: "380px",
              marginBottom: "48px",
            }}>
              Estoy disponible para proyectos, colaboraciones y
              oportunidades profesionales. No dudes en escribirme.
            </p>

            {/* Contact cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {[
                { label: "Email", value: "helen.cross@email.com", icon: "✉" },
                { label: "LinkedIn", value: "/in/helencross", icon: "◈" },
                { label: "Ubicación", value: "México · Disponibilidad remota", icon: "◎" },
              ].map(({ label, value, icon }) => (
                <div
                  key={label}
                  className="bracket"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    padding: "18px 20px",
                    border: "1px solid var(--grid-bold)",
                    background: "white",
                  }}
                >
                  <span style={{ fontSize: "1rem", color: "var(--rose-dim)", width: "20px", textAlign: "center" }}>
                    {icon}
                  </span>
                  <div>
                    <div className="coord" style={{ marginBottom: "2px" }}>{label}</div>
                    <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div
            className="geo-card"
            style={{
              padding: "40px",
              background: "white",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            {/* Form header */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingBottom: "16px",
              borderBottom: "2px solid var(--ink)",
            }}>
              <span style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}>
                Formulario de Contacto
              </span>
              <span className="coord">FORM.01</span>
            </div>

            {[
              { id: "name",    label: "Nombre completo", type: "text",  placeholder: "Ej. Ana García" },
              { id: "email",   label: "Correo electrónico", type: "email", placeholder: "correo@ejemplo.com" },
              { id: "subject", label: "Asunto", type: "text", placeholder: "Propuesta / Colaboración..." },
            ].map(({ id, label, type, placeholder }) => (
              <div key={id} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label htmlFor={id} style={{
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--ink-mid)",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}>
                  <span style={{ color: "var(--rose-dim)" }}>+</span>
                  {label}
                </label>
                <input
                  id={id}
                  type={type}
                  placeholder={placeholder}
                  style={{
                    border: "1px solid var(--grid-bold)",
                    padding: "12px 16px",
                    fontSize: "0.875rem",
                    color: "var(--ink)",
                    background: "var(--cream)",
                    outline: "none",
                    fontFamily: "inherit",
                    transition: "border-color 0.15s ease",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--rose-dim)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "var(--grid-bold)")}
                />
              </div>
            ))}

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="msg" style={{
                fontSize: "0.65rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--ink-mid)",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}>
                <span style={{ color: "var(--rose-dim)" }}>+</span>
                Mensaje
              </label>
              <textarea
                id="msg"
                rows={4}
                placeholder="Cuéntame sobre tu proyecto..."
                style={{
                  border: "1px solid var(--grid-bold)",
                  padding: "12px 16px",
                  fontSize: "0.875rem",
                  color: "var(--ink)",
                  background: "var(--cream)",
                  outline: "none",
                  fontFamily: "inherit",
                  resize: "none",
                  transition: "border-color 0.15s ease",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "var(--rose-dim)")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "var(--grid-bold)")}
              />
            </div>

            <button
              style={{
                padding: "16px",
                background: "var(--ink)",
                color: "var(--cream)",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                border: "none",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "background 0.2s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
              }}
            >
              Enviar mensaje
              <span>→</span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        maxWidth: "1200px",
        margin: "80px auto 0",
        borderTop: "1px solid var(--grid-bold)",
        paddingTop: "32px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <span className="coord">© {getYear()} Helen Cross · Mercadotecnia Estratégica</span>
        <div style={{ display: "flex", gap: "24px" }}>
          {["Inicio", "Sobre mí", "Skills", "Proyectos"].map((link) => (
            <a
              key={link}
              href={`#${link === "Inicio" ? "inicio" : link === "Sobre mí" ? "sobre-mi" : link === "Skills" ? "habilidades" : "proyectos"}`}
              style={{ fontSize: "0.65rem", color: "var(--ink-mid)", textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase" }}
            >
              {link}
            </a>
          ))}
        </div>
        <span className="coord">HELEN CROSS · {getYear()}</span>
      </div>
    </section>
  );
}
