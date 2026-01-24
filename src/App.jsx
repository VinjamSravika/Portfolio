import React, { useState } from "react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  const skills = [
    { name: "Java", level: 90 },
    { name: "SQL", level: 85 },
    { name: "Python", level: 65 },
    { name: "HTML & CSS", level: 85 },
    { name: "React", level: 70 },
    { name: "Data Analytics", level: 60 },
  ];

  const projects = [
    {
      name: "E-Commerce Web Application",
      desc: "Full-featured shopping platform with login, cart, wishlist, admin panel, and order tracking.",
      tech: ["HTML", "CSS", "JavaScript", "LocalStorage"],
      code: "https://github.com/VinjamSravika/ecommerce",
    },
    {
      name: "Auto Trading Rule Engine",
      desc: "Automated stock trading system using Java microservices, TwelveData API, H2db, and React dashboard,PostmanApI.",
      tech: ["Java", "React", "H2 database", "Sql","Postman API"],
      code: "https://github.com/VinjamSravika/first_java_project",
    },
  ];

  const analyticsData = [
    { month: "Jan", score: 40 },
    { month: "Feb", score: 55 },
    { month: "Mar", score: 70 },
    { month: "Apr", score: 80 },
    { month: "May", score: 95 },
  ];

  const sections = [
    "About Me",
    "Education",
    "Skills",
    "Projects",
    "Data Analytics",
    "Achievements",
    "Contact",
  ];

  return (
    <div style={styles.page(darkMode)}>
      {/* TOGGLE */}
      <button onClick={() => setDarkMode(!darkMode)} style={styles.toggle}>
        {darkMode ? "🌙 Dark Mode" : "☀ Light Mode"}
      </button>

      {/* HERO */}
      <motion.header style={styles.hero} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1>Vinjam Sravika</h1>
        <p>Final-Year B.Tech CSE | Software Developer | Data Analytics Learner</p>
        <div style={styles.heroButtons}>
          <a href="#Projects" style={styles.btnPrimary}>View Projects</a>
          <a href="/resume.pdf" style={styles.btnPrimary} download>Download Resume</a>
        </div>
      </motion.header>

      {/* ABOUT */}
      <motion.section style={styles.card} whileHover={{ scale: 1.02 }}>
        <SectionHeader title="About Me" />
        <p>
          High-performing Computer Science student with a <b>9.34 CGPA</b>, strong skills in 
          <b> Java, SQL, React, Web Development</b>, and real-world experience building an 
          <b> Auto Trading System</b> and a <b>Full-Stack E-Commerce Platform</b>.  
          Currently learning <b>Data Analytics</b> to combine engineering with data-driven insights.
        </p>
      </motion.section>

      {/* EDUCATION */}
      <motion.section style={styles.card}>
        <SectionHeader title="Education" />
        <ul>
          <li><b>B.Tech CSE</b> — N.B.K.R Institute (CGPA: 9.34, 2026)</li>
          <li><b>Intermediate MPC</b> — 92%</li>
        </ul>
      </motion.section>

      {/* SKILLS */}
      <motion.section style={styles.card}>
        <SectionHeader title="Skills" />
        {skills.map((s) => (
          <div key={s.name} style={{ marginBottom: 14 }}>
            <span>{s.name}</span>
            <div style={styles.bar}>
              <motion.div style={{ ...styles.fill, width: s.level + "%" }} />
            </div>
          </div>
        ))}
      </motion.section>

      {/* PROJECTS */}
      <motion.section style={styles.card} id="Projects">
        <SectionHeader title="Projects" />
        <div style={styles.projectContainer}>
          {projects.map((p) => (
            <div key={p.name} style={styles.project}>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <div style={styles.badgeContainer}>
                {p.tech.map((t) => (
                  <span key={t} style={styles.badge}>{t}</span>
                ))}
              </div>
              <a href={p.code} target="_blank" rel="noreferrer" style={styles.btnOutline}>
                View Code
              </a>
            </div>
          ))}
        </div>
      </motion.section>

      {/* DATA ANALYTICS */}
      <motion.section style={styles.card}>
        <SectionHeader title="Data Analytics Progress" />
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={analyticsData}>
            <XAxis dataKey="month" stroke="#888" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </motion.section>

      {/* ACHIEVEMENTS */}
      <motion.section style={styles.card}>
        <SectionHeader title="Achievements" />
        <ul>
          <li>Flipkart GRID 7.0 — National Semi-finalist</li>
          <li>Coding Ninjas Workshop Participation</li>
          <li>Technical Presentations</li>
          <li>Lumen Hackathon 2025 — Participated & Cleared</li>
        </ul>
      </motion.section>

      {/* CONTACT */}
      <motion.section style={styles.card}>
        <SectionHeader title="Contact" />
        <div style={styles.contactButtons}>
          <a href="mailto:sravikavinjam@gmail.com" style={styles.btnPrimary}>Email Me</a>
          <a href="https://github.com/VinjamSravika" style={styles.btnOutline}>GitHub</a>
          <a href="https://linkedin.com" style={styles.btnOutline}>LinkedIn</a>
        </div>
      </motion.section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        © 2026 Vinjam Sravika — Built with React
      </footer>
    </div>
  );
}

// SECTION HEADER COMPONENT WITH BUTTON STYLE
const SectionHeader = ({ title }) => (
  <div style={{ marginBottom: 16 }}>
    <span style={{
      background: "linear-gradient(135deg,#6366f1,#22d3ee)",
      padding: "6px 14px",
      borderRadius: 12,
      color: "#fff",
      fontWeight: "600",
      fontSize: 16,
    }}>
      {title}
    </span>
  </div>
);

const styles = {
  page: (dark) => ({
    minHeight: "100vh",
    padding: "40px 20px",
    background: dark 
      ? "linear-gradient(135deg, #020617, #0f172a)"
      : "#f8fafc",
    color: dark ? "#e5e7eb" : "#111",
    transition: "0.3s",
    fontFamily: "Poppins, sans-serif",
  }),

  toggle: {
    position: "fixed",
    top: 15,
    right: 15,
    padding: "8px 14px",
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
    background: "#6366f1",
    color: "#fff",
    fontWeight: "bold",
  },

  hero: {
    textAlign: "center",
    marginBottom: 60,
  },

  heroButtons: {
    marginTop: 20,
    display: "flex",
    justifyContent: "center",
    gap: 12,
    flexWrap: "wrap",
  },

  card: {
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(14px)",
    padding: 24,
    borderRadius: 16,
    marginBottom: 26,
    boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
  },

  btnPrimary: {
    padding: "10px 18px",
    borderRadius: 10,
    margin: 6,
    background: "linear-gradient(135deg,#6366f1,#22d3ee)",
    color: "white",
    textDecoration: "none",
    fontWeight: 600,
  },

  btnOutline: {
    padding: "10px 18px",
    borderRadius: 10,
    margin: 6,
    border: "1px solid #6366f1",
    color: "#a5b4fc",
    textDecoration: "none",
    display: "inline-block",
  },

  bar: {
    height: 10,
    background: "#1e293b",
    borderRadius: 10,
    overflow: "hidden",
  },

  fill: {
    height: "100%",
    background: "linear-gradient(135deg,#6366f1,#22d3ee)",
  },

  projectContainer: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },

  project: {
    background: "rgba(255,255,255,0.05)",
    padding: 16,
    borderRadius: 14,
  },

  badgeContainer: {
    margin: "10px 0",
    display: "flex",
    flexWrap: "wrap",
    gap: 6,
  },

  badge: {
    background: "rgba(99,102,241,0.15)",
    color: "#a5b4fc",
    padding: "6px 10px",
    borderRadius: 8,
    fontSize: 12,
  },

  contactButtons: {
    display: "flex",
    flexWrap: "wrap",
    gap: 12,
  },

  footer: {
    textAlign: "center",
    marginTop: 40,
    color: "#64748b",
  },
};
