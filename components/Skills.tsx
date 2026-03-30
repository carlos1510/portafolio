"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import styles from "./Skills.module.css";

type Skill = { name: string; level: number; icon: string };
type Category = { id: string; label: string; skills: Skill[] };

const categories: Category[] = [
  {
    id: "backend",
    label: "Backend",
    skills: [
      { name: "PHP / Laravel", level: 95, icon: "🐘" },
      { name: "Node / Express", level: 90, icon: "🟩" },
      { name: "Python / FastAPI", level: 85, icon: "🐍" },
      { name: "NestJS / Sequelize", level: 88, icon: "🐺" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { name: "React / Next.js", level: 90, icon: "⚛️" },
      { name: "Remix / Tailwind", level: 88, icon: "💿" },
      { name: "TypeScript / JS", level: 85, icon: "🔷" },
      { name: "AngularJs / Bootstrap", level: 80, icon: "🅰️" },
    ],
  },
  {
    id: "databases",
    label: "Bases de Datos",
    skills: [
      { name: "MySQL", level: 95, icon: "🐬" },
      { name: "PostgreSQL", level: 90, icon: "🐘" },
      { name: "SQL Server", level: 80, icon: "🗄️" },
      { name: "Redis", level: 75, icon: "🔴" },
    ],
  },
  {
    id: "tools",
    label: "Herramientas",
    skills: [
      { name: "Git / GitHub", level: 95, icon: "🌿" },
      { name: "Docker", level: 85, icon: "🐳" },
      { name: "Bitbucket", level: 80, icon: "🔵" },
      { name: "Socket.io", level: 88, icon: "🔌" },
    ],
  },
];

export default function Skills() {
  const [active, setActive] = useState("backend");

  const current = categories.find((c) => c.id === active)!;

  return (
    <section id="skills" className={`section-padding ${styles.skills}`}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={styles.header}
        >
          <p className="section-label">
            <span>{"<"}</span> skills <span>{">"}</span>
          </p>
          <h2 className="section-title">
            Mi <span className="gradient-text">Stack Tecnológico</span>
          </h2>
          <p className="section-subtitle">
            Tecnologías que uso día a día para construir sistemas robustos y
            escalables.
          </p>
        </motion.div>

        {/* Category tabs */}
        <div className={styles.tabs}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`${styles.tab} ${active === cat.id ? styles.tabActive : ""}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={styles.grid}
        >
          {current.skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
              className={`card ${styles.skillCard}`}
            >
              <div className={styles.skillTop}>
                <span className={styles.skillIcon}>{skill.icon}</span>
                <span className={styles.skillName}>{skill.name}</span>
                <span className={styles.skillLevel}>{skill.level}%</span>
              </div>
              <div className={styles.bar}>
                <motion.div
                  className={styles.barFill}
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 + 0.2 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
