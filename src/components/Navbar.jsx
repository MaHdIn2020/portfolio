// src/components/Navbar.jsx
// Portfolio-style fixed header: brand, mono nav across all 6 sections, scroll progress hairline, availability dot.
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import Magnetic from "./Magnetic";

const links = [
  { label: "About", to: "about" },
  { label: "Work", to: "work", badge: "09" },
  { label: "Skills", to: "skills" },
  { label: "Research", to: "research", badge: "02" },
  { label: "Journey", to: "experience" },
  { label: "Contact", to: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", "about", "work", "skills", "research", "experience", "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const handleNav = (id) => {
    setOpen(false);
    if (window.scrollToSection) {
      window.scrollToSection(id, -72);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 90,
        background: scrolled ? "rgba(8,8,13,0.84)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,229,255,0.12)" : "1px solid transparent",
        transition: "background .35s, border-color .35s",
      }}
    >
      <div
        style={{
          maxWidth: "100%",
          padding: "0 var(--gutter)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        <Magnetic strength={0.22}>
          <button
            type="button"
            onClick={() => handleNav("home")}
            className="brand"
            aria-label="Scroll to top"
            style={{
              fontFamily: "var(--display)",
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "-0.05em",
              cursor: "pointer",
              border: "none",
              background: "none",
              padding: 0,
            }}
          >
            TS<span style={{ color: "var(--accent)" }}>M</span>
            <sup style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--accent)", marginLeft: 6 }}>®</sup>
          </button>
        </Magnetic>

        <nav aria-label="Main" style={{ display: "flex", alignItems: "center", gap: 24 }} className="nav-desktop">
          {links.map((l) => {
            const isActive = active === l.to;
            return (
              <button
                key={l.to}
                type="button"
                onClick={() => handleNav(l.to)}
                className={`nav-link${isActive ? " active" : ""}`}
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 11,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: isActive ? "var(--accent)" : "var(--muted)",
                  cursor: "pointer",
                  border: "none",
                  background: "none",
                  padding: 0,
                }}
              >
                {l.label}
                {l.badge && (
                  <sup style={{ marginLeft: 4, color: "var(--accent)", fontSize: 9 }}>{l.badge}</sup>
                )}
              </button>
            );
          })}
          <Magnetic strength={0.25}>
            <a
              href="/resume.pdf"
              download
              className="nav-resume"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                border: "1px solid rgba(0,229,255,0.5)",
                color: "var(--accent)",
                padding: "8px 16px",
                borderRadius: 999,
                fontFamily: "var(--mono)",
                fontSize: 11,
                letterSpacing: "0.06em",
                transition: "background .25s, color .25s, box-shadow .25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--accent)";
                e.currentTarget.style.color = "#001318";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,229,255,0.28)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--accent)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Resume <span aria-hidden="true">↗</span>
            </a>
          </Magnetic>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "var(--mono)",
              fontSize: 11,
              color: "var(--muted)",
            }}
            className="nav-avail"
          >
            <motion.span
              animate={{ scale: [1, 1.35, 1], opacity: [1, 0.6, 1] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "var(--accent)",
                boxShadow: "0 0 10px rgba(0,229,255,0.65)",
                display: "inline-block",
              }}
            />
            AVAILABLE
          </span>
        </nav>

        <button
          className="nav-burger"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          style={{ background: "none", border: "none", color: "var(--accent)", fontSize: 22, display: "none" }}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Scroll progress hairline */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 2,
          background: "transparent",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            background: "linear-gradient(90deg, rgba(0,229,255,0.25), var(--accent))",
            boxShadow: progress > 1 ? "0 0 10px rgba(0,229,255,0.55)" : "none",
            transition: "width 0.08s linear",
          }}
        />
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            style={{
              padding: "16px var(--gutter) 24px",
              background: "rgba(8,8,13,0.96)",
              backdropFilter: "blur(16px)",
              borderBottom: "1px solid rgba(0,229,255,0.18)",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            {links.map((l) => (
              <button
                key={l.to}
                type="button"
                onClick={() => handleNav(l.to)}
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 12,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: active === l.to ? "var(--accent)" : "#e6edf2",
                  cursor: "pointer",
                  textAlign: "left",
                  border: "none",
                  background: "none",
                  padding: "4px 0",
                }}
              >
                {l.label}
                {l.badge && <sup style={{ marginLeft: 5, color: "var(--accent)", fontSize: 9 }}>{l.badge}</sup>}
              </button>
            ))}
            <a
              href="/resume.pdf"
              download
              style={{
                fontFamily: "var(--mono)",
                fontSize: 12,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--accent)",
                paddingTop: 4,
              }}
            >
              Resume ↗
            </a>
          </motion.nav>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 960px) {
          .nav-desktop { display: none !important; }
          .nav-burger { display: block !important; }
        }
      `}</style>
    </header>
  );
}
