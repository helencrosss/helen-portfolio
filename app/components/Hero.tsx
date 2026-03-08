import Image from "next/image";
import { getYear } from "../lib/getYear";

export default function Hero() {
  return (
    <section
      id="inicio"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        padding: "0 48px",
        overflow: "hidden",
      }}
    >
      {/* Vertical guide lines */}
      <div className="v-guide" style={{ left: "48px" }} />
      <div className="v-guide" style={{ right: "48px" }} />

      {/* Horizontal guides */}
      <div className="h-guide" style={{ position: "absolute", top: "80px", left: 0, right: 0 }} />
      <div className="h-guide" style={{ position: "absolute", bottom: "80px", left: 0, right: 0 }} />
      <div className="h-guide-accent" style={{ position: "absolute", top: "30%", left: "48px", right: "48px" }} />

      {/* Tick marks */}
      {[...Array(13)].map((_, i) => (
        <div key={i} style={{
          position: "absolute", top: "80px", left: `${8.33 * i}%`,
          width: "1px", height: i % 4 === 0 ? "12px" : "6px",
          background: "var(--grid-bold)", pointerEvents: "none",
        }} />
      ))}

      {/* Corner cross-hairs */}
      {[
        { top: "80px",    left: "48px"  },
        { top: "80px",    right: "48px" },
        { bottom: "80px", left: "48px"  },
        { bottom: "80px", right: "48px" },
      ].map((pos, i) => (
        <div key={i} style={{ position: "absolute", ...pos, width: "16px", height: "16px", pointerEvents: "none" }}>
          <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: "1px", background: "var(--rose-dim)", opacity: 0.7 }} />
          <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: "1px", background: "var(--rose-dim)", opacity: 0.7 }} />
        </div>
      ))}

      {/* ── Desktop photo — absolute right side ── */}
      <div className="hero-photo-wrap" style={{
        position: "absolute",
        right: "48px",
        top: "50%",
        transform: "translateY(-50%)",
        width: "420px",
        height: "420px",
        pointerEvents: "none",
      }}>
        <div style={{ position: "absolute", inset: "-50px", borderRadius: "50%", border: "1px solid var(--lavender)", opacity: 0.6 }} />
        <div style={{ position: "absolute", inset: "-20px", borderRadius: "50%", border: "1px solid var(--rose)", opacity: 0.45 }} />
        <div style={{ position: "absolute", left: "50%", top: "-50px", bottom: "-50px", width: "1px", background: "var(--grid-bold)", opacity: 0.35 }} />
        <div style={{ position: "absolute", top: "50%", left: "-50px", right: "-50px", height: "1px", background: "var(--grid-bold)", opacity: 0.35 }} />
        <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", border: "3px solid white", boxShadow: "0 0 0 1px var(--grid-bold)", position: "relative" }}>
          <Image src="/helen.png" alt="Helen Cross" fill style={{ objectFit: "cover", objectPosition: "center top" }} priority unoptimized />
        </div>
        <div style={{ position: "absolute", top: "-8px", left: "-8px", width: "20px", height: "20px", borderTop: "2px solid var(--rose-dim)", borderLeft: "2px solid var(--rose-dim)" }} />
        <div style={{ position: "absolute", bottom: "-8px", right: "-8px", width: "20px", height: "20px", borderBottom: "2px solid var(--rose-dim)", borderRight: "2px solid var(--rose-dim)" }} />
        <div className="coord" style={{ position: "absolute", bottom: "-40px", left: "50%", transform: "translateX(-50%)", whiteSpace: "nowrap", background: "var(--cream)", padding: "2px 8px", border: "1px solid var(--grid-bold)" }}>
          HELEN CROSS · MKT
        </div>
      </div>

      {/* ── Main content ── */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%", paddingTop: "80px", position: "relative", zIndex: 1 }}>

        <div className="geo-tag fade-in-up" style={{ marginBottom: "24px" }}>
          SEC. 01 — Presentación
        </div>

        {/* ── Mobile photo — in-flow, above name ── */}
        <div className="hero-photo-mobile fade-in-up">
          <div style={{ position: "relative", display: "inline-block" }}>
            {/* Decorative rings */}
            <div style={{ position: "absolute", inset: "-16px", borderRadius: "50%", border: "1px solid var(--lavender)", opacity: 0.6, pointerEvents: "none" }} />
            <div style={{ position: "absolute", inset: "-6px", borderRadius: "50%", border: "1px solid var(--rose)", opacity: 0.5, pointerEvents: "none" }} />
            {/* Photo — explicit size, no fill */}
            <Image
              src="/helen.png"
              alt="Helen Cross"
              width={220}
              height={220}
              style={{
                borderRadius: "50%",
                objectFit: "cover",
                objectPosition: "center top",
                border: "3px solid white",
                boxShadow: "0 0 0 1px var(--grid-bold)",
                display: "block",
              }}
              priority
              unoptimized
            />
            {/* Corner brackets */}
            <div style={{ position: "absolute", top: "-6px", left: "-6px", width: "16px", height: "16px", borderTop: "2px solid var(--rose-dim)", borderLeft: "2px solid var(--rose-dim)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: "-6px", right: "-6px", width: "16px", height: "16px", borderBottom: "2px solid var(--rose-dim)", borderRight: "2px solid var(--rose-dim)", pointerEvents: "none" }} />
          </div>
        </div>

        {/* Name */}
        <h1 className="fade-in-up-1" style={{
          fontSize: "clamp(3.5rem, 10vw, 8rem)", fontWeight: 800,
          lineHeight: 0.9, letterSpacing: "-0.03em", color: "var(--ink)", marginBottom: "24px",
        }}>
          <span style={{ display: "block" }}>Helen</span>
          <span style={{ display: "block", WebkitTextStroke: "2px var(--ink)", WebkitTextFillColor: "transparent", color: "transparent" }}>Cross</span>
        </h1>

        <div className="fade-in-up-2" style={{ height: "3px", width: "340px", background: "linear-gradient(90deg, var(--rose), var(--lavender), var(--mint))", marginBottom: "32px", borderRadius: "2px" }} />

        <p className="fade-in-up-2" style={{ fontSize: "clamp(0.8rem, 2.5vw, 1.25rem)", color: "var(--ink-mid)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500, marginBottom: "16px" }}>
          Egresada de Mercadotecnia Estratégica
        </p>

        <p className="fade-in-up-3" style={{ maxWidth: "520px", lineHeight: 1.75, color: "var(--ink-mid)", fontSize: "1rem", marginBottom: "48px" }}>
          Creando estrategias de marca con visión analítica, creatividad
          y enfoque en resultados. Apasionada por el marketing digital,
          la gestión comercial y el diseño de experiencias.
        </p>

        <div className="fade-in-up-4" style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <a href="#proyectos" style={{
            display: "inline-flex", alignItems: "center", gap: "10px",
            padding: "14px 28px", background: "var(--ink)", color: "var(--cream)",
            fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em",
            textTransform: "uppercase", textDecoration: "none",
          }}>
            Ver proyectos <span style={{ fontSize: "1rem" }}>→</span>
          </a>
          <a href="#contacto" className="bracket" style={{
            display: "inline-flex", alignItems: "center", gap: "10px",
            padding: "14px 28px", background: "transparent", color: "var(--ink)",
            fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em",
            textTransform: "uppercase", textDecoration: "none",
            border: "1px solid var(--grid-bold)",
          }}>
            Contacto
          </a>
        </div>

        <div style={{ marginTop: "80px", display: "flex", gap: "40px", alignItems: "center", flexWrap: "wrap" }}>
          {[
            { label: "Área",    value: "Marketing"          },
            { label: "Enfoque", value: "Estrategia"         },
            { label: "Año",     value: String(getYear())    },
          ].map(({ label, value }) => (
            <div key={label}>
              <div className="coord" style={{ marginBottom: "4px" }}>{label}</div>
              <div style={{ fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.05em" }}>{value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="coord" style={{ position: "absolute", bottom: "90px", right: "60px", textAlign: "right" }}>
        COORD: 01/05<br />HELEN CROSS PORTFOLIO
      </div>
    </section>
  );
}
