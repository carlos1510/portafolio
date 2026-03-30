"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Filter } from "lucide-react";
import styles from "./Projects.module.css";

type Project = {
  title: string;
  description: string;
  tags: string[];
  stack: string[];
  github?: string;
  demo?: string;
  color: string;
};

const projects: Project[] = [
  {
    title: "FansFutboll",
    description:
      "Aplicativo web para streaming de fútbol en vivo, consumiendo APIs externas de eventos deportivos y canales disponibles en tiempo real.",
    tags: ["Next.js", "Tailwind"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "API Streaming"],
    github: "https://github.com/carloscle1510",
    color: "#ef4444",
  },
  {
    title: "Aplicación Web Chat",
    description:
      "Sistema de chat grupal en tiempo real con registro de usuarios, avatares y autenticación JWT. Comunicación bidireccional eficiente.",
    tags: ["Node.js", "Angular 16"],
    stack: ["Node.js", "Express", "Socket.io", "MySQL", "Angular 16", "TypeScript"],
    github: "https://github.com/carloscle1510",
    color: "#10b981",
  },
  {
    title: "Sistema de Créditos Prendarios",
    description:
      "Plataforma para gestión de préstamos prendarios, apertura de caja, contratos en PDF y control de pagos.",
    tags: ["Laravel", "React"],
    stack: ["Laravel 8", "React", "JavaScript", "Tailwind CSS", "MySQL"],
    github: "https://github.com/carloscle1510",
    color: "#8b5cf6",
  },
  {
    title: "Boardable",
    description:
      "Aplicación de gestión de tareas con perfiles de usuario, personalización por colores y persistencia en Postgresql.",
    tags: ["Node.js", "React"],
    stack: ["Node.js", "TypeScript", "React", "JavaScript", "PostgreSQL"],
    github: "https://github.com/carloscle1510",
    color: "#06b6d4",
  },
  {
    title: "SISME - Préstamos Diarios",
    description:
      "Sistema de préstamos para cobros diarios/semanales con gestión completa de clientes y estados financieros.",
    tags: ["Laravel", "AngularJS"],
    stack: ["Laravel", "AngularJS", "Bootstrap", "JavaScript", "MySQL"],
    github: "https://github.com/carloscle1510",
    color: "#f59e0b",
  },
];

const allTags = ["Todos", "Laravel", "Node.js", "Next.js", "React", "AngularJS", "Socket.io", "PostgreSQL", "MySQL"];

export default function Projects() {
  const [filter, setFilter] = useState("Todos");

  const filtered =
    filter === "Todos"
      ? projects
      : projects.filter((p) => p.tags.includes(filter));

  return (
    <section id="projects" className={`section-padding ${styles.projects}`}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={styles.header}
        >
          <p className="section-label">
            <span>{"<"}</span> proyectos <span>{">"}</span>
          </p>
          <h2 className="section-title">
            Proyectos <span className="gradient-text">destacados</span>
          </h2>
          <p className="section-subtitle">
            Una selección de proyectos que muestran mi expertise en backend,
            arquitecturas y sistemas escalables.
          </p>
        </motion.div>

        {/* Filter */}
        <div className={styles.filters}>
          <Filter size={14} style={{ color: "var(--text-muted)" }} />
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`${styles.filterBtn} ${filter === tag ? styles.filterActive : ""}`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`card ${styles.projectCard}`}
              >
                {/* Card accent bar */}
                <div
                  className={styles.cardAccent}
                  style={{ background: project.color }}
                />

                <div className={styles.cardBody}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectDesc}>{project.description}</p>

                  <div className={styles.stack}>
                    {project.stack.map((tech) => (
                      <span key={tech} className={styles.tag}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={styles.cardFooter}>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.cardLink}
                      aria-label="GitHub"
                    >
                      <Github size={16} />
                      Código
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.cardLink} ${styles.cardLinkPrimary}`}
                      aria-label="Demo"
                    >
                      <ExternalLink size={16} />
                      Demo
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
