"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send, MapPin } from "lucide-react";
import styles from "./Contact.module.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Error al enviar el mensaje");

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className={`section-padding ${styles.contact}`}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={styles.header}
        >
          <p className="section-label">
            <span>{"<"}</span> contacto <span>{">"}</span>
          </p>
          <h2 className="section-title">
            Hablemos de tu{" "}
            <span className="gradient-text">próximo proyecto</span>
          </h2>
          <p className="section-subtitle">
            ¿Tienes un proyecto en mente? Estoy disponible para nuevas
            oportunidades y colaboraciones.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {/* Info side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={styles.info}
          >
            <div className={`card ${styles.infoCard}`}>
              <h3 className={styles.infoTitle}>Información de contacto</h3>

              <div className={styles.contactItems}>
                <a
                  href="mailto:carloscle1510@gmail.com"
                  className={styles.contactItem}
                >
                  <span className={styles.contactIcon}>
                    <Mail size={18} />
                  </span>
                  <div>
                    <div className={styles.contactLabel}>Email</div>
                    <div className={styles.contactValue}>carloscle1510@gmail.com</div>
                  </div>
                </a>

                <a
                  href="https://github.com/carlos1510"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactItem}
                >
                  <span className={styles.contactIcon}>
                    <Github size={18} />
                  </span>
                  <div>
                    <div className={styles.contactLabel}>GitHub</div>
                    <div className={styles.contactValue}>github.com/carloscle1510</div>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/carlosvasquezc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactItem}
                >
                  <span className={styles.contactIcon} style={{ color: "#0077b5" }}>
                    <Linkedin size={18} />
                  </span>
                  <div>
                    <div className={styles.contactLabel}>LinkedIn</div>
                    <div className={styles.contactValue}>linkedin.com/in/carloscle1510</div>
                  </div>
                </a>

                <div className={styles.contactItem}>
                  <span className={styles.contactIcon}>
                    <MapPin size={18} />
                  </span>
                  <div>
                    <div className={styles.contactLabel}>Ubicación</div>
                    <div className={styles.contactValue}>Perú 🇵🇪 (Remoto)</div>
                  </div>
                </div>
              </div>

              {/* Availability */}
              <div className={styles.availability}>
                <span className={styles.availDot} />
                Disponible para proyectos freelance y tiempo completo
              </div>
            </div>
          </motion.div>

          {/* Form side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className={`card ${styles.form}`}
            >
              <h3 className={styles.infoTitle}>Enviar mensaje</h3>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="name">
                  Nombre *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Tu nombre"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="email">
                  Email *
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="tu@email.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="message">
                  Mensaje *
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  placeholder="Cuéntame sobre tu proyecto..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className={styles.textarea}
                />
              </div>

              <button
                type="submit"
                className={`btn-primary ${styles.submitBtn}`}
                disabled={status === "sending"}
              >
                {status === "sending" ? (
                  "Enviando..."
                ) : status === "success" ? (
                  "¡Mensaje enviado! ✓"
                ) : status === "error" ? (
                  "Error al enviar ✗"
                ) : (
                  <>
                    Enviar mensaje <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
