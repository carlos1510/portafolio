"use client";

import { motion } from "framer-motion";
import styles from "./Architecture.module.css";

const patterns = [
  {
    name: "Domain-Driven Design",
    abbr: "DDD",
    color: "#10b981",
    icon: "🧱",
    desc: "Modelado del dominio de negocio como núcleo del sistema. Entidades, Agregados, Value Objects y Repositorios.",
    pillars: ["Entities", "Aggregates", "Value Objects", "Domain Events"],
  },
  {
    name: "Hexagonal Architecture",
    abbr: "HEX",
    color: "#06b6d4",
    icon: "🔷",
    desc: "Separación entre lógica de negocio y detalles de infraestructura mediante Ports & Adapters.",
    pillars: ["Ports", "Adapters", "Use Cases", "Domain Core"],
  },
  {
    name: "MVC Pattern",
    abbr: "MVC",
    color: "#8b5cf6",
    icon: "🏗️",
    desc: "Separación clásica de responsabilidades en Model, View y Controller. Base de frameworks como Laravel.",
    pillars: ["Model", "View", "Controller", "Routing"],
  },
  {
    name: "Clean Architecture",
    abbr: "CA",
    color: "#f59e0b",
    icon: "✨",
    desc: "Capas concéntricas con la regla de dependencia apuntando siempre hacia el dominio.",
    pillars: ["Entities", "Use Cases", "Interface Adapters", "Frameworks"],
  },
  {
    name: "Modular Monolith",
    abbr: "MOD",
    color: "#ec4899",
    icon: "📦",
    desc: "Monolito con módulos bien definidos y bajo acoplamiento. Preparado para microservicios.",
    pillars: ["Modules", "Bounded Contexts", "Shared Kernel", "Internal APIs"],
  },
  {
    name: "RESTful APIs",
    abbr: "REST",
    color: "#10b981",
    icon: "🔗",
    desc: "Diseño de APIs siguiendo principios REST: stateless, recursos, verbos HTTP y versionado.",
    pillars: ["Resources", "HTTP Verbs", "Status Codes", "Versioning"],
  },
];

export default function Architecture() {
  return (
    <section id="architecture" className={`section-padding ${styles.arch}`}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={styles.header}
        >
          <p className="section-label">
            <span>{"<"}</span> arquitectura <span>{">"}</span>
          </p>
          <h2 className="section-title">
            Patrones & <span className="gradient-text">Arquitecturas</span>
          </h2>
          <p className="section-subtitle">
            Diseño software con patrones probados que garantizan mantenibilidad,
            escalabilidad y bajo acoplamiento.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {patterns.map((pattern, i) => (
            <motion.div
              key={pattern.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`card ${styles.patternCard}`}
            >
              <div className={styles.patternTop}>
                <div
                  className={styles.patternIcon}
                  style={{ color: pattern.color, borderColor: `${pattern.color}30`, background: `${pattern.color}12` }}
                >
                  <span>{pattern.icon}</span>
                </div>
                <div
                  className={styles.patternAbbr}
                  style={{ color: pattern.color, borderColor: `${pattern.color}30` }}
                >
                  {pattern.abbr}
                </div>
              </div>

              <h3 className={styles.patternName}>{pattern.name}</h3>
              <p className={styles.patternDesc}>{pattern.desc}</p>

              <div className={styles.pillars}>
                {pattern.pillars.map((p) => (
                  <span
                    key={p}
                    className={styles.pillar}
                    style={{ borderColor: `${pattern.color}40`, color: pattern.color }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
