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
    title: "API REST – E-commerce",
    description:
      "Backend completo para plataforma de comercio electrónico con autenticación JWT, manejo de inventario, pagos y notificaciones.",
    tags: ["Laravel", "PostgreSQL"],
    stack: ["Laravel", "PostgreSQL", "Redis", "Docker"],
    github: "#",
    demo: "#",
    color: "#10b981",
  },
  {
    title: "Microservicio de Pagos",
    description:
      "Servicio de procesamiento de pagos con NestJS, integración con Stripe/PayPal y arquitectura hexagonal.",
    tags: ["NestJS", "Node.js"],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "RabbitMQ"],
    github: "#",
    color: "#8b5cf6",
  },
  {
    title: "Sistema de Gestión DDD",
    description:
      "Aplicación empresarial con Domain Driven Design, CQRS y Event Sourcing para gestión de recursos humanos.",
    tags: ["Python", "DDD"],
    stack: ["Python", "FastAPI", "PostgreSQL", "DDD", "CQRS"],
    github: "#",
    demo: "#",
    color: "#06b6d4",
  },
  {
    title: "Dashboard Analytics",
    description:
      "Panel de control en tiempo real con WebSockets, visualización de métricas y generación de reportes.",
    tags: ["Node.js", "React.js"],
    stack: ["Node.js", "React.js", "MySQL", "Socket.io"],
    github: "#",
    demo: "#",
    color: "#f59e0b",
  },
  {
    title: "CLI DevOps Tool",
    description:
      "Herramienta de línea de comandos en Python para automatizar despliegues, backups y monitoreo de servidores.",
    tags: ["Python", "Docker"],
    stack: ["Python", "Docker", "Bash", "Linux"],
    github: "#",
    color: "#ec4899",
  },
  {
    title: "Auth Service – OAuth2",
    description:
      "Servicio de autenticación con OAuth2, soporte multi-tenant, refresh tokens y control de sesiones.",
    tags: ["NestJS", "PostgreSQL"],
    stack: ["NestJS", "PostgreSQL", "JWT", "Redis"],
    github: "#",
    demo: "#",
    color: "#10b981",
  },
];

const allTags = ["Todos", "Laravel", "Node.js", "NestJS", "Python", "React.js", "DDD", "Docker", "PostgreSQL"];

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
