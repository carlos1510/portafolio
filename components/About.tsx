"use client";

import { motion } from "framer-motion";
import { Code2, Server, Globe, Briefcase } from "lucide-react";
import styles from "./About.module.css";

const stats = [
  { value: "6+", label: "Años de experiencia", icon: <Briefcase size={18} /> },
  { value: "30+", label: "Proyectos completados", icon: <Globe size={18} /> },
  { value: "15+", label: "Tecnologías dominadas", icon: <Code2 size={18} /> },
  { value: "5+", label: "Sectores impactados", icon: <Server size={18} /> },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

export default function About() {
  return (
    <section id="about" className={`section-padding ${styles.about}`}>
      <div className="container">
        <div className={styles.grid}>
          {/* Left: Image + decoration */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={styles.imageWrapper}
          >
            <div className={styles.imageFrame}>
              <div className={styles.avatar}>
                <span className={styles.avatarInitials}>CC</span>
              </div>
              <div className={styles.imageGlow} />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className={styles.floatingBadge}
            >
              <span className={styles.floatingDot} />
              Open to work
            </motion.div>

            {/* Experience badge */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 4, delay: 1.5 }}
              className={`${styles.floatingBadge} ${styles.floatingBadgeRight}`}
            >
              <Server size={14} />
              Backend Specialist
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <div className={styles.content}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="section-label">
                <span>{"<"}</span> sobre mí <span>{">"}</span>
              </p>
              <h2 className="section-title">
                Apasionado por construir{" "}
                <span className="gradient-text">sistemas robustos</span>
              </h2>
              <p className={styles.bio}>
                Soy Bachiller en Ingeniería en Informática y Sistemas, con una
                trayectoria de más de 6 años desarrollando soluciones
                tecnológicas, especialmente en el sector salud. Mi enfoque se
                centra en PHP, Python, React y Node, con una fuerte pasión por el
                aprendizaje continuo y la enseñanza.
              </p>
              <p className={styles.bio}>
                Me especializo en crear sistemas integrales, desde el diseño de
                bases de datos relacionales como PostgreSQL y MySQL, hasta el
                desarrollo de backends robustos con Laravel, Express y FastAPI.
                Busco siempre implementar soluciones que impacten positivamente
                en la vida de las personas.
              </p>

              <div className={styles.education}>
                <h3 className={styles.educationTitle}>Educación</h3>
                <div className={styles.eduItem}>
                  <div className={styles.eduDot} />
                  <div className={styles.eduContent}>
                    <p className={styles.eduYear}>2010 - 2017</p>
                    <p className={styles.eduDegree}>Ingeniería en Informática y Sistemas (Bachiller)</p>
                    <p className={styles.eduSchool}>Universidad Nacional Agraria de la Selva</p>
                  </div>
                </div>
                <div className={styles.eduItem}>
                  <div className={styles.eduDot} />
                  <div className={styles.eduContent}>
                    <p className={styles.eduYear}>2023 - 2024</p>
                    <p className={styles.eduDegree}>Full-stack Web Development (Intensivo)</p>
                    <p className={styles.eduSchool}>Codeable</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <div className={styles.stats}>
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className={`card ${styles.statCard}`}
                >
                  <div className={styles.statIcon}>{stat.icon}</div>
                  <div className={styles.statValue}>{stat.value}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
