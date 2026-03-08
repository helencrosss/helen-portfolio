"use client";
import { useState, useEffect } from "react";

const links = [
  { href: "#inicio",    label: "Inicio"    },
  { href: "#sobre-mi",  label: "Sobre mí"  },
  { href: "#habilidades", label: "Skills"  },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto",  label: "Contacto"  },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background 0.3s ease, border-color 0.3s ease",
        background: scrolled ? "rgba(250,248,245,0.92)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--grid-bold)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
      }}
    >
      {/* Ruler tick marks */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "3px",
        background: "linear-gradient(90deg, var(--rose) 0%, var(--lavender) 50%, var(--mint) 100%)",
        opacity: 0.7,
      }} />

      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "18px 48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "32px",
            height: "32px",
            border: "2px solid var(--rose-dim)",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "0.65rem",
            fontWeight: 700,
            letterSpacing: "0.05em",
            color: "var(--rose-dim)",
          }}>
            {/* inner cross */}
            <div style={{ position: "absolute", width: "1px", height: "100%", background: "var(--grid-accent)" }} />
            <div style={{ position: "absolute", width: "100%", height: "1px", background: "var(--grid-accent)" }} />
            HC
          </div>
          <span style={{
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--ink)",
          }}>
            Helen Cross
          </span>
        </div>

        {/* Links — hidden on mobile via CSS */}
        <div className="nav-links">
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </div>

        {/* Coord label — hidden on mobile */}
        <span className="coord nav-coord">37.7749° N · 122.4194° W</span>
      </div>
    </nav>
  );
}
