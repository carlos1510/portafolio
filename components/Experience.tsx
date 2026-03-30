"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import styles from "./Experience.module.css";

const experiences = [
  {
    company: "Codeable Labs",
    role: "Backend Developer",
    period: "Oct 2024 - Dic 2025",
    description: [
      "Desarrollo del proyecto web Trendo: postulación de influencers a campañas de marcas con NodeJs, Express, Sequelize y Meta API.",
      "Mantenibilidad de plataforma Campus: integración de SDK Zoom y gestión de accesos con Remix JS y Directus API.",
      "Desarrollo de Spenza Scraping: backend escalable con NodeJs, TypeScript, Python, Redis y Docker."
    ],
    stack: ["Node.js", "Express", "TypeScript", "Python", "Sequelize", "Redis", "Docker", "Meta API"],
    current: false,
  },
  {
    company: "KIURA",
    role: "Backend Developer Intern",
    period: "Jul 2024 - Oct 2024",
    description: [
      "Desarrollo del proyecto Fluiana: plataforma de atención psicológica virtual con NodeJs, Express, Sequelize y MySQL."
    ],
    stack: ["Node.js", "Express", "Sequelize", "MySQL"],
    current: false,
  },
  {
    company: "Red de Salud N 01 - Coronel Portillo",
    role: "Full-Stack Web Developer",
    period: "Feb 2020 - Actualidad",
    description: [
      "Liderazgo en proyectos de georeferenciación, indicadores y reportes estadísticos para toma de decisiones regionales.",
      "Desarrollo de backends robustos en PHP Laravel y frontends interactivos con AngularJS y Bootstrap.",
      "Optimización de consultas y reportes estadísticos complejos en bases de datos MySQL."
    ],
    stack: ["PHP", "Laravel", "AngularJS", "Bootstrap", "MySQL"],
    current: true,
  },
  {
    company: "Dirección Regional de Salud Ucayali",
    role: "Full-Stack Web Developer",
    period: "Jun 2018 - Dic 2019",
    description: [
      "Desarrollo del Sistema Informático de la Gestante (SIGEST) mejorando el seguimiento y monitoreo regional.",
      "Implementación full-stack utilizando PHP Laravel, AngularJS y MySQL."
    ],
    stack: ["PHP", "Laravel", "AngularJS", "MySQL"],
    current: false,
  },
  {
    company: "Nativa TEC",
    role: "Full-Stack Web Developer",
    period: "Set 2017 - Feb 2018",
    description: [
      "Desarrollo del Sistema de Monitoreo Regional de Educación (SISMORE-EDUCACION).",
      "Arquitectura monolítica robusta con PHP, JavaScript y Bootstrap."
    ],
    stack: ["PHP", "JavaScript", "Bootstrap", "MySQL"],
    current: false,
  },
];

export default function Experience() {
  return (
    <section id="experience" className={`section-padding ${styles.experience}`}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-label">
            <span>{"<"}</span> trayectoria <span>{">"}</span>
          </p>
          <h2 className="section-title">
            Experiencia <span className="gradient-text">Profesional</span>
          </h2>
          <p className="section-subtitle">
            Más de 6 años construyendo sistemas de alto impacto en diversos sectores.
          </p>
        </motion.div>

        <div className={styles.timeline}>
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company + exp.period}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={styles.item}
            >
              <div
                className={`${styles.dot} ${exp.current ? styles.activeDot : ""}`}
              />

              <div className={styles.header}>
                <span className={styles.company}>{exp.company}</span>
                <h3 className={styles.role}>{exp.role}</h3>
                <div className={styles.duration}>
                  <Calendar size={14} />
                  {exp.period}
                </div>
              </div>

              <div className={styles.content}>
                <ul className={styles.description}>
                  {exp.description.map((item, idx) => (
                    <li key={idx} className={styles.descItem}>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className={styles.stack}>
                  {exp.stack.map((tech) => (
                    <span key={tech} className={styles.tag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
