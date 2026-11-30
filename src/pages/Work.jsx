// src/pages/Work.jsx
// Work — featured-project showcase: large interactive spotlight card + catalogue list + detail modal with keyboard navigation.
import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { FiExternalLink, FiGithub, FiX, FiFileText, FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import SpotlightCard from "../components/SpotlightCard";

const projects = [
  { id: 1, name: "Fitness Bondhu", category: "Web", tags: "Next.js 15 · Supabase · Gemini AI", metric: "Bilingual (BN/EN) · 197 Static Pages · 111 Tests", shortDesc: "Free bilingual (Bangla + English) Bangladeshi fitness, gym workout, diet plan & food-calorie web app.", description: "Production-deployed full-stack bilingual (Bangla + English) fitness and nutrition web app built for Bangladeshi beginners and gym-goers. Combines zero-login public tools (WHO Asia-Pacific BMI & Mifflin-St Jeor calorie calculator, 80+ Bangladeshi food calorie explorer, 8 bilingual MDX guides) with an authenticated dashboard featuring a guarded Gemini AI Bangladeshi diet planner, a zero-AI-cost deterministic v3 gym/home exercise engine (70 exercises, Ramadan & 30-min quick modes), PDFKit exports with embedded Noto Sans Bengali fonts, automated Resend email check-ins, and an owner-only /admin operations console.", challenges: "Keeping AI costs sustainable on free-tier infrastructure via a shared Plan Library, caching, and global/per-user quota guards, while enforcing Supabase Row Level Security across all 12 Postgres tables and verifying zero client secret leakage with 93 Vitest unit/security tests and 18 live Playwright E2E tests.", technologies: ["Next.js 15", "TypeScript", "Tailwind CSS", "Supabase", "Gemini AI", "PDFKit", "Playwright", "Vercel"], githubLink: "https://github.com/MaHdIn2020/Fitness-Bondhu", liveLink: "https://fitness-bondhu.vercel.app", year: "2026" },
  { id: 2, name: "Yahoo Answers Topic Classification", category: "ML", tags: "NLP · Deep Learning", metric: "10-Class BiLSTM · Best Macro F1", shortDesc: "10-class NLP classification comparing classical ML vs. deep learning on the Yahoo Answers dataset.", description: "Multi-class text classification on the Yahoo Answers dataset (10 classes). Compares classical ML (Naive Bayes, Logistic Regression, SVM, Random Forest, tuned with GridSearchCV) against neural networks (DNN on TF-IDF + Truncated SVD; DNN, RNN, GRU, LSTM, and bidirectional variants on Skip-gram Word2Vec, tuned with KerasTuner). Finding: deep models outperform classical; Bidirectional LSTM achieves the best macro F1.", challenges: "Balancing fair comparison between TF-IDF and Word2Vec feature spaces required separate tuning pipelines; KerasTuner trials for bidirectional models were compute-intensive and needed careful early stopping.", technologies: ["Python", "scikit-learn", "TensorFlow/Keras", "KerasTuner", "Gensim", "NLP"], githubLink: "https://github.com/MaHdIn2020/Yahoo-Answers-Topic-Classification", reportLink: "https://github.com/MaHdIn2020/Yahoo-Answers-Topic-Classification/raw/main/report/Yahoo_Answers_Text_Classification_Report.pdf", year: "2025" },
  { id: 3, name: "Heart Failure Prediction", category: "ML", tags: "Streamlit · Clinical ML", metric: "86.41% Acc · 87.92% F1", shortDesc: "Binary heart-disease classifier deployed as a Streamlit app with a risk gauge and charts.", description: "Binary classifier on the Kaggle Heart Failure Prediction dataset (918 rows, 12 features). Compared five models: Logistic Regression, SVM, KNN, Naive Bayes, Decision Tree. Best result: Logistic Regression with 86.41% accuracy and 87.92% F1. Deployed as an interactive Streamlit app with a sidebar for patient inputs, a risk gauge, and charts.", challenges: "172 zero-values in Cholesterol and RestingBP required imputation; ensuring the exported model matched the preprocessing pipeline required careful joblib serialisation.", technologies: ["Python", "scikit-learn", "Streamlit", "Plotly", "joblib"], githubLink: "https://github.com/MaHdIn2020/Heart-Failure-Prediction", liveLink: "https://heart-failure-prediction0.streamlit.app/", year: "2025" },
  { id: 4, name: "Diabetes Prediction System", category: "ML", tags: "Streamlit · XGBoost", metric: "9 Classifiers · GridSearch Tuned", shortDesc: "Streamlit app for diabetes risk from clinical inputs. Compares nine classifiers including XGBoost.", description: "Interactive Streamlit application for diabetes risk prediction from clinical diagnostic inputs. Preprocessing cleans erroneous zero values via targeted imputation, caps insulin outliers via IQR, and standardises features before training across nine algorithms including XGBoost with GridSearch tuning.", challenges: "Addressing high feature skewness and zero-value measurements in clinical indicators without discarding records, alongside probability threshold calibration.", technologies: ["Python", "scikit-learn", "XGBoost", "Streamlit"], githubLink: "https://github.com/MaHdIn2020/Diabetes-Prediction-System", year: "2025" },
  { id: 5, name: "Predicting Career Changes", category: "ML", tags: "EDA · Imbalance handling", metric: "13 Features · Turnover Modeling", shortDesc: "ML approach to employee retention — predicts career change from 13 variables.", description: "Predicts employee turnover probability using 13 demographic and occupational variables. Incorporates comprehensive EDA, target-preserving missing value handling, ordinal and one-hot encoding, and feature importance analysis to identify primary drivers behind career transitions.", challenges: "Severe class imbalance and preventing target leakage across high-cardinality geographic features during cross-validation.", technologies: ["Python", "Pandas", "NumPy", "Seaborn", "scikit-learn"], githubLink: "https://github.com/MaHdIn2020/-Predicting-Career-Changes-A-Machine-Learning-Approach-to-Employee-Retention", year: "2024" },
  { id: 6, name: "BRAC Research Connect", category: "Web", tags: "MERN · Role-based dashboards", metric: "3 Role Portals · arXiv Sync", shortDesc: "Full-stack thesis workflow platform for BRAC University — team project.", description: "Full-stack thesis management system for BRAC University featuring dedicated, role-based dashboards for Students, Supervisors, and Admins. Core modules include thesis proposal submission, lifecycle status tracking, supervisor feedback and evaluation, meeting scheduling, and arXiv research paper discovery.", challenges: "Coordinating auth tokens, granular authorization levels, and real-time state sync between student submissions and faculty review workflows.", technologies: ["React", "Tailwind CSS", "Firebase", "Node.js", "Express.js", "MongoDB", "Vercel"], githubLink: "https://github.com/MaHdIn2020/BRAC-Research-Connect", year: "2025" },
  { id: 7, name: "Match Finder", category: "Web", tags: "React · Firebase", metric: "Multi-Attribute Matchmaking", shortDesc: "Matrimonial platform with preference-based profile matching and advanced filters.", description: "A matrimonial web platform designed for preference-based profile discovery and matchmaking. Features dynamic search filtering by multiple demographic criteria, authenticated profile management, and interactive animations.", challenges: "Complex client-side multi-attribute filtering while preserving smooth transitions and 60fps card interactions.", technologies: ["React", "Tailwind CSS", "Framer Motion", "Firebase"], githubLink: "https://github.com/MaHdIn2020/MatchFinder", liveLink: "https://match-finder-2c918.web.app/", year: "2024" },
  { id: 8, name: "HobbyHive", category: "Web", tags: "MERN · Group buying", metric: "Pool Orders · Community Reviews", shortDesc: "Group buying platform for hobby enthusiasts with community reviews and orders.", description: "A community-oriented group purchasing platform connecting hobby enthusiasts. Allows buyers to pool collective order quantities to unlock bulk discounts, participate in product discussions, and publish verified community reviews.", challenges: "Maintaining atomic order updates and group pool thresholds as multiple participants join or withdraw simultaneously.", technologies: ["React.js", "Node.js", "MongoDB", "Express.js"], githubLink: "https://github.com/MaHdIn2020/hobbyhive", liveLink: "https://hobbyhive-d81af.web.app/", year: "2024" },
  { id: 9, name: "3D Space Shooter", category: "Game", tags: "PyOpenGL · GLUT", metric: "4 Stages · 3D OpenGL Engine", shortDesc: "3D space combat game in Python + PyOpenGL/GLUT — CSE423 course project.", description: "3D space combat simulator in Python with PyOpenGL and GLUT. Features 4 progressive difficulty stages, 3 enemy vessel classes, an animated final boss, power-up systems, combo score multipliers, and dynamic perspective switching between third-person and cockpit cameras.", challenges: "Real-time 3D projectile collision detection and HUD radar projection while synchronizing frame-rate updates with GLUT rendering loops.", technologies: ["Python", "PyOpenGL", "GLUT"], githubLink: "https://github.com/MaHdIn2020/3D-Space-Shooter_CSE423", year: "2024" },
];

const CATEGORIES = ["All", "ML", "Web", "Game"];

export default function Work() {
  const [category, setCategory] = useState("All");
  const [featuredId, setFeaturedId] = useState(1);
  const [selected, setSelected] = useState(null);
  const visible = category === "All" ? projects : projects.filter((p) => p.category === category);
  const featured = visible.find((p) => p.id === featuredId) || visible[0];

  // Parallax on featured panel
  const { scrollYProgress } = useScroll();
  const featY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  useEffect(() => {
    if (featured) setFeaturedId(featured.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  // Lock Lenis & body scroll when modal is open + support Escape / Left / Right keys
  const stepModal = useCallback((dir) => {
    setSelected((cur) => {
      if (!cur) return null;
      const idx = projects.findIndex((p) => p.id === cur.id);
      const next = projects[(idx + dir + projects.length) % projects.length];
      return next;
    });
  }, []);

  useEffect(() => {
    if (!selected) {
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
      return;
    }
    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();

    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
      else if (e.key === "ArrowRight") stepModal(1);
      else if (e.key === "ArrowLeft") stepModal(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
    };
  }, [selected, stepModal]);

  const others = visible.filter((p) => p.id !== featured?.id);

  return (
    <section id="work" aria-label="Things I've built" style={{ overflow: "hidden", padding: "90px 0 8px" }}>
      <div style={{ padding: "0 var(--gutter)" }}>
        <div className="kicker" data-reveal>
          <span><em>02</em> THINGS I&apos;VE BUILT</span>
          <span className="k-right">ML · WEB · GAMES</span>
        </div>

        <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.75 }} className="display-title" style={{ fontSize: "clamp(56px, 8vw, 108px)", margin: "36px 0 12px" }}>
          Built, <span style={{ color: "var(--accent)" }}>tested, shipped.</span>
        </motion.h2>
        <p style={{ color: "var(--muted)", fontSize: 14, maxWidth: 460, marginBottom: 36 }}>
          One build in the spotlight, the rest in a clean catalogue. Click any project to inspect its architecture or launch the live build.
        </p>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32 }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              style={{
                padding: "8px 16px",
                borderRadius: 999,
                border: category === cat ? "1px solid var(--accent)" : "1px solid var(--line)",
                background: category === cat ? "rgba(0,229,255,0.12)" : "transparent",
                color: category === cat ? "var(--accent)" : "var(--muted)",
                fontFamily: "var(--mono)",
                fontSize: 11,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all .25s ease",
              }}
            >
              {cat}{cat !== "All" && <sup style={{ marginLeft: 6, fontSize: 9 }}>{projects.filter((p) => p.category === cat).length}</sup>}
            </button>
          ))}
          <span className="index-num" style={{ marginLeft: "auto", alignSelf: "center" }}>SHOWING {visible.length} OF {projects.length}</span>
        </div>
      </div>

      {/* Featured + catalogue */}
      <div style={{ padding: "0 var(--gutter)", display: "grid", gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 1fr)", gap: "clamp(20px,3vw,36px)", alignItems: "start" }} className="work-grid">
        {/* Featured */}
        <AnimatePresence mode="wait">
          {featured && (
            <SpotlightCard
              as="article"
              key={featured.id}
              initial={{ opacity: 0, y: 28, clipPath: "inset(0 0 6% 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.55, ease: [0.22, 0.8, 0.3, 1] }}
              onClick={() => setSelected(featured)}
              spotlightColor="rgba(0, 229, 255, 0.14)"
              style={{
                position: "sticky",
                top: 104,
                border: "1px solid rgba(0,229,255,0.38)",
                background: "linear-gradient(150deg, rgba(0,229,255,0.09), rgba(255,255,255,0.02) 55%)",
                padding: "clamp(22px,3vw,40px)",
                minHeight: 520,
                display: "flex",
                flexDirection: "column",
                cursor: "pointer",
              }}
            >
              <motion.div style={{ y: featY, position: "absolute", inset: 0, background: "radial-gradient(ellipse at 18% 0%, rgba(0,229,255,0.14), transparent 55%)", pointerEvents: "none" }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", position: "relative" }}>
                <span className="index-num">
                  <strong>0{featured.id}</strong> · FEATURED PROJECT
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {featured.liveLink && (
                    <span style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.14em", color: "#001318", background: "var(--accent)", fontWeight: 700, padding: "3px 8px", borderRadius: 999 }}>
                      ● LIVE DEMO
                    </span>
                  )}
                  {featured.reportLink && (
                    <span style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.14em", color: "var(--accent)", border: "1px solid rgba(0,229,255,0.4)", padding: "3px 8px", borderRadius: 999 }}>
                      PAPER PDF
                    </span>
                  )}
                  <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)" }}>{featured.year}</span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 38, flexWrap: "wrap", position: "relative" }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--accent)" }}>
                  {featured.category} · {featured.tags}
                </span>
                {featured.metric && (
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.08em", color: "#cbd5e1", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", padding: "4px 10px", borderRadius: 6 }}>
                    {featured.metric}
                  </span>
                )}
              </div>

              <h3 className="display-title" style={{ fontSize: "clamp(36px, 4.4vw, 62px)", margin: "16px 0 16px", lineHeight: 0.96, position: "relative" }}>{featured.name}</h3>
              <p style={{ color: "rgba(216,231,238,0.82)", fontSize: 15, lineHeight: 1.72, maxWidth: 560, position: "relative" }}>{featured.shortDesc}</p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 22, position: "relative" }}>
                {featured.technologies.map((t) => (
                  <span key={t} className="skill-badge" style={{ fontSize: 11, padding: "5px 11px" }}>{t}</span>
                ))}
              </div>

              <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap", borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 20, marginTop: "auto", position: "relative" }}>
                {featured.liveLink && (
                  <a href={featured.liveLink} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} style={{ fontSize: 14, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 6 }}>
                    Live Site <span style={{ color: "var(--accent)" }}>↗</span>
                  </a>
                )}
                <a href={featured.githubLink} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} style={{ fontSize: 14, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 6 }}>
                  GitHub <span style={{ color: "var(--accent)" }}>↗</span>
                </a>
                {featured.reportLink && (
                  <a href={featured.reportLink} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} style={{ fontSize: 14, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 6 }}>
                    Report PDF <span style={{ color: "var(--accent)" }}>↗</span>
                  </a>
                )}
                <span style={{ marginLeft: "auto", fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent)", letterSpacing: "0.1em" }}>
                  INSPECT ARCHITECTURE →
                </span>
              </div>
            </SpotlightCard>
          )}
        </AnimatePresence>

        {/* Catalogue */}
        <div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid var(--line)" }}>
          <AnimatePresence mode="popLayout" initial={false}>
            {others.map((p, idx) => (
              <motion.button
                key={p.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                onClick={() => { setFeaturedId(p.id); }}
                whileHover={{ background: "rgba(0,229,255,0.045)", x: 6 }}
                style={{
                  display: "grid", gridTemplateColumns: "auto minmax(0,1fr) auto", gap: 16, alignItems: "center",
                  padding: "20px 14px", borderBottom: "1px solid var(--line)", textAlign: "left", background: "none", cursor: "pointer", color: "#fff",
                }}
                aria-label={`Feature ${p.name}`}
              >
                <span className="index-num" style={{ fontSize: 12 }}><strong>{p.category}</strong></span>
                <span>
                  <span className="display-title" style={{ display: "block", fontSize: 20, lineHeight: 1.1 }}>{p.name}</span>
                  <span style={{ display: "block", color: "var(--muted)", fontSize: 12, marginTop: 5, lineHeight: 1.55 }}>{p.shortDesc}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.1em", color: "var(--accent)", marginTop: 8, textTransform: "uppercase" }}>
                    <span>{p.category} · {p.tags}</span>
                    {p.liveLink && <span style={{ color: "#fff", background: "rgba(0,229,255,0.18)", padding: "1px 6px", borderRadius: 4, fontSize: 9 }}>LIVE</span>}
                  </span>
                </span>
                <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)" }}>{p.year}</span>
                  <span
                    role="button" tabIndex={0}
                    aria-label={`Open details for ${p.name}`}
                    onClick={(e) => { e.stopPropagation(); setSelected(p); }}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.stopPropagation(); setSelected(p); } }}
                    style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, color: "var(--accent)" }}
                  >
                    Open <FiArrowRight size={13} />
                  </span>
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
          {others.length === 0 && (
            <p style={{ padding: "32px 14px", color: "var(--muted)", fontSize: 14 }}>Nothing else in this filter — pick another category.</p>
          )}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            style={{
              position: "fixed", inset: 0, zIndex: 200,
              background: "rgba(4,4,8,0.84)", backdropFilter: "blur(12px)",
              display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
            }}
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "min(740px, 100%)",
                maxHeight: "88vh",
                overflow: "auto",
                background: "#0d1117",
                border: "1px solid rgba(0,229,255,0.35)",
                boxShadow: "0 28px 90px rgba(0,0,0,0.7)",
                padding: "clamp(24px,4vw,44px)",
                position: "relative",
              }}
            >
              <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, var(--accent), transparent)" }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <span className="index-num">
                  <strong>0{selected.id} / 0{projects.length}</strong> · {selected.category} · {selected.year}
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => stepModal(-1)}
                    aria-label="Previous project"
                    style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid var(--line)", display: "grid", placeItems: "center", background: "none", color: "#fff", cursor: "pointer" }}
                  >
                    <FiChevronLeft />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepModal(1)}
                    aria-label="Next project"
                    style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid var(--line)", display: "grid", placeItems: "center", background: "none", color: "#fff", cursor: "pointer" }}
                  >
                    <FiChevronRight />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close modal"
                    style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid rgba(0,229,255,0.4)", display: "grid", placeItems: "center", background: "rgba(0,229,255,0.08)", color: "var(--accent)", cursor: "pointer" }}
                  >
                    <FiX />
                  </button>
                </div>
              </div>

              <h3 className="display-title" style={{ fontSize: "clamp(32px,4vw,52px)", margin: "18px 0 12px" }}>{selected.name}</h3>
              {selected.metric && (
                <p style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em", color: "var(--accent)", margin: "0 0 16px", textTransform: "uppercase" }}>
                  ✦ KEY OUTCOME: {selected.metric}
                </p>
              )}
              <p style={{ color: "#b9c1cc", lineHeight: 1.75 }}>{selected.description}</p>

              <p style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em", marginTop: 24, textTransform: "uppercase" }}>ENGINEERING CHALLENGE</p>
              <p style={{ color: "#cbd5e1", lineHeight: 1.7, marginTop: 8 }}>{selected.challenges}</p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 22 }}>
                {selected.technologies.map((t) => <span key={t} className="skill-badge" style={{ fontSize: 12 }}>{t}</span>)}
              </div>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginTop: 28, paddingTop: 20, borderTop: "1px solid var(--line)" }}>
                {selected.liveLink && <a href={selected.liveLink} target="_blank" rel="noreferrer" className="btn-primary"><FiExternalLink size={14} /> Live Demo</a>}
                <a href={selected.githubLink} target="_blank" rel="noreferrer" className="btn-outline"><FiGithub size={14} /> GitHub</a>
                {selected.reportLink && <a href={selected.reportLink} target="_blank" rel="noreferrer" className="btn-outline"><FiFileText size={14} /> Report PDF</a>}
                <span style={{ marginLeft: "auto", fontFamily: "var(--mono)", fontSize: 10, color: "var(--muted)", letterSpacing: "0.08em" }}>
                  ← / → TO BROWSE · ESC TO CLOSE
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .work-grid { grid-template-columns: 1fr !important; }
          .work-grid > article { position: static !important; min-height: 0 !important; }
        }
      `}</style>
    </section>
  );
}
