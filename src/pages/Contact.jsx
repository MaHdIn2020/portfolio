// src/pages/Contact.jsx
// Contact — giant invitation + working EmailJS form + quick-copy direct contact rows.
import { useState } from "react";
import { motion } from "framer-motion";
import { FiSend, FiCopy, FiCheck } from "react-icons/fi";
import emailjs from "@emailjs/browser";
import DecryptedText from "../components/DecryptedText";
import SpotlightCard from "../components/SpotlightCard";
import { profile } from "../data/profile";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const handleChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const copyValue = async (key, text, e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      /* noop */
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    emailjs
      .send("service_0jvjsyb", "template_u1xq09s", { name: formData.name, email: formData.email, message: formData.message }, "yt00LSJjV_bZpV8-P")
      .then(() => {
        setStatus({ ok: true, msg: "Message sent successfully! I'll get back to you soon." });
        setFormData({ name: "", email: "", message: "" });
        setLoading(false);
      })
      .catch(() => {
        setStatus({ ok: false, msg: "Failed to send. Please try again or email me directly." });
        setLoading(false);
      });
  };

  const directLinks = [
    { label: "EMAIL", value: profile.links.email, href: `mailto:${profile.links.email}`, copyable: true },
    { label: "PHONE", value: profile.links.phone, href: profile.links.phoneHref, copyable: true },
    { label: "WHATSAPP", value: profile.links.phone, href: profile.links.whatsapp, copyable: false },
  ];

  return (
    <section id="contact" className="section" aria-label="Contact" style={{ paddingBottom: 60 }}>
      <div className="kicker" data-reveal>
        <span><em>06</em> SAY HELLO</span>
        <span className="k-right">GOT AN IDEA?</span>
      </div>

      <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="display-title" style={{ fontSize: "clamp(56px, 9vw, 128px)", margin: "40px 0 8px", lineHeight: 0.9 }}>
        Drop a line<br /><span style={{ color: "var(--accent)" }}>
          <DecryptedText text="and we ship it" animateOn="both" encryptedClassName="decrypted-glyph" speed={38} sequential characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%&*" />
        </span>.
      </motion.h2>
      <p style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.14em", marginBottom: 48 }}>OPEN TO OPPORTUNITIES · I USUALLY RESPOND WITHIN 24 HOURS</p>

      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 1.1fr)", gap: "clamp(24px,4vw,56px)", alignItems: "start" }} className="contact-grid">
        <motion.div initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="index-num" style={{ marginBottom: 14 }}>REACH ME DIRECTLY</p>
          {directLinks.map((c) => {
            const isCopied = copiedKey === c.label;
            return (
              <div
                key={c.label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                  padding: "16px 0",
                  borderBottom: "1px solid var(--line)",
                }}
              >
                <a
                  href={c.href}
                  target={c.label === "WHATSAPP" ? "_blank" : undefined}
                  rel="noreferrer"
                  style={{ flex: 1, minWidth: 0 }}
                >
                  <span style={{ display: "block", fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.12em", color: "var(--muted)" }}>{c.label}</span>
                  <span style={{ display: "block", fontSize: 16, fontWeight: 600, marginTop: 3, overflowWrap: "anywhere" }}>{c.value}</span>
                </a>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {c.copyable && (
                    <button
                      type="button"
                      onClick={(e) => copyValue(c.label, c.value, e)}
                      aria-label={`Copy ${c.label}`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        padding: "5px 10px",
                        borderRadius: 999,
                        border: "1px solid rgba(0,229,255,0.28)",
                        background: isCopied ? "rgba(0,229,255,0.16)" : "rgba(255,255,255,0.03)",
                        color: isCopied ? "var(--accent)" : "var(--muted)",
                        fontFamily: "var(--mono)",
                        fontSize: 10,
                        letterSpacing: "0.08em",
                      }}
                    >
                      {isCopied ? <><FiCheck size={11} /> COPIED</> : <><FiCopy size={11} /> COPY</>}
                    </button>
                  )}
                  <a
                    href={c.href}
                    target={c.label === "WHATSAPP" ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={`Open ${c.label}`}
                    style={{ color: "var(--accent)", fontSize: 16, padding: "4px" }}
                  >
                    ↗
                  </a>
                </div>
              </div>
            );
          })}
          <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.7, marginTop: 20 }}>
            Prefer email? The form opposite ships via EmailJS — no account needed on your end. I read every message personally.
          </p>
        </motion.div>

        <SpotlightCard
          as="form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            border: "1px solid rgba(0,229,255,0.26)",
            padding: "clamp(22px,3vw,38px)",
            background: "rgba(255,255,255,0.015)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }} className="form-row">
              <div>
                <label htmlFor="contact-name" style={{ display: "block", fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.12em", color: "var(--muted)", marginBottom: 6 }}>YOUR NAME</label>
                <input id="contact-name" type="text" name="name" placeholder="Jane Doe" required value={formData.name} onChange={handleChange} disabled={loading} className="editorial-input" />
              </div>
              <div>
                <label htmlFor="contact-email" style={{ display: "block", fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.12em", color: "var(--muted)", marginBottom: 6 }}>YOUR EMAIL</label>
                <input id="contact-email" type="email" name="email" placeholder="jane@company.com" required value={formData.email} onChange={handleChange} disabled={loading} className="editorial-input" />
              </div>
            </div>
            <div>
              <label htmlFor="contact-msg" style={{ display: "block", fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.12em", color: "var(--muted)", marginBottom: 6 }}>PROJECT OR OPPORTUNITY</label>
              <textarea id="contact-msg" name="message" rows={5} placeholder="Tell me about your team, project, or research idea..." required value={formData.message} onChange={handleChange} disabled={loading} className="editorial-input" style={{ resize: "vertical" }} />
            </div>
            <button type="submit" disabled={loading} className="btn-primary" style={{ justifyContent: "center", opacity: loading ? 0.7 : 1, marginTop: 4 }}>
              <FiSend size={15} /> {loading ? "Sending..." : "Send Message"}
            </button>
            {status && (
              <p role="status" style={{ textAlign: "center", fontSize: 13, margin: 0, color: status.ok ? "var(--accent)" : "#f87171" }}>{status.msg}</p>
            )}
          </div>
        </SpotlightCard>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
