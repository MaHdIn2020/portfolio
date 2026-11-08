// src/pages/Skills.jsx
// Technologies — grouped, staggered reveal with accurate vector icons and interactive hover pills.
import { motion } from "framer-motion";
import {
  SiPython, SiJavascript, SiCplusplus, SiHtml5, SiCss3,
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiTailwindcss, SiFirebase,
  SiStreamlit, SiScikitlearn, SiTensorflow, SiPandas, SiNumpy,
  SiGit, SiGithub, SiVercel, SiPostman, SiFigma,
} from "react-icons/si";
import { FiCpu, FiLayers } from "react-icons/fi";
import DecryptedText from "../components/DecryptedText";

const skillGroups = [
  { category: "CODE & INTERFACE", skills: [
    { name: "Python", icon: <SiPython /> }, { name: "JavaScript", icon: <SiJavascript /> },
    { name: "C++", icon: <SiCplusplus /> }, { name: "HTML5", icon: <SiHtml5 /> },
    { name: "CSS3", icon: <SiCss3 /> }, { name: "React", icon: <SiReact /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> }, { name: "Figma", icon: <SiFigma /> },
  ]},
  { category: "SERVERS & STORAGE", skills: [
    { name: "Node.js", icon: <SiNodedotjs /> }, { name: "Express.js", icon: <SiExpress /> },
    { name: "MongoDB", icon: <SiMongodb /> }, { name: "Firebase", icon: <SiFirebase /> },
    { name: "Streamlit", icon: <SiStreamlit /> },
  ]},
  { category: "MODELS & DATA", skills: [
    { name: "scikit-learn", icon: <SiScikitlearn /> }, { name: "TensorFlow / Keras", icon: <SiTensorflow /> },
    { name: "Pandas", icon: <SiPandas /> }, { name: "NumPy", icon: <SiNumpy /> },
    { name: "XGBoost", icon: <FiCpu /> }, { name: "Gensim / NLP", icon: <FiLayers /> },
  ]},
  { category: "EVERYDAY TOOLS", skills: [
    { name: "Git", icon: <SiGit /> }, { name: "GitHub", icon: <SiGithub /> },
    { name: "Vercel", icon: <SiVercel /> }, { name: "Postman", icon: <SiPostman /> },
  ]},
];

export default function Skills() {
  return (
    <section id="skills" className="section" aria-label="Toolbox">
      <div className="kicker" data-reveal>
        <span><em>03</em> TOOLBOX</span>
        <span className="k-right">WHAT&apos;S IN THE BAG</span>
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
        className="display-title"
        style={{ fontSize: "clamp(52px, 7vw, 96px)", margin: "36px 0 56px" }}
      >
        <DecryptedText
          text="The toolbox"
          animateOn="both"
          effect="scramble"
          sequential
          revealDirection="start"
          speed={40}
          maxIterations={8}
          scrambleColor="#00e5ff"
          encryptedClassName="decrypted-glyph"
          characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%&*"
        />
        <span style={{ color: "var(--accent)" }}>.</span>
      </motion.h2>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {skillGroups.map((group, gi) => (
          <motion.div
            key={gi}
            className="technology-group"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04 } } }}
            style={{ display: "grid", gridTemplateColumns: "minmax(200px, 0.32fr) 1fr", gap: 24, padding: "26px 0", borderTop: "1px solid var(--line)" }}
          >
            <motion.div variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }} style={{ paddingTop: 6 }}>
              <p style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.14em", color: "var(--muted)", margin: 0 }}>
                <span style={{ color: "var(--accent)", marginRight: 8 }}>0{gi + 1}</span>{group.category}
              </p>
              <p style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.1em", color: "rgba(139,148,163,0.65)", marginTop: 6 }}>
                {group.skills.length} TECHNOLOGIES
              </p>
            </motion.div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(156px, 1fr))", gap: "10px 14px" }}>
              {group.skills.map((skill, si) => (
                <motion.div
                  key={si}
                  variants={{ hidden: { opacity: 0, y: 16, scale: 0.97 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45 } } }}
                  whileHover={{ y: -3, borderColor: "rgba(0,229,255,0.45)", background: "rgba(0,229,255,0.06)", color: "var(--accent)" }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 11,
                    color: "#9aa5b1",
                    padding: "11px 14px",
                    border: "1px solid rgba(255,255,255,0.07)",
                    borderRadius: 10,
                    background: "rgba(255,255,255,0.014)",
                    transition: "border-color .25s, background .25s, color .25s",
                  }}
                >
                  <span style={{ fontSize: 19, color: "currentColor", display: "inline-flex" }}>{skill.icon}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#e6edf2" }}>{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      <style>{`
        @media (max-width: 900px) {
          .technology-group { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
