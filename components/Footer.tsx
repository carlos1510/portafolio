"use client";
import { Terminal, Github, Linkedin, Mail, Heart } from "lucide-react";
import styles from "./Footer.module.css";

const quickLinks = [
  { href: "#about", label: "Sobre mí" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Proyectos" },
  { href: "#architecture", label: "Arquitectura" },
  { href: "#contact", label: "Contacto" },
];

const socials = [
  { href: "https://github.com/carlos1510", icon: <Github size={18} />, label: "GitHub" },
  { href: "https://www.linkedin.com/in/carlosvasquezc/", icon: <Linkedin size={18} />, label: "LinkedIn" },
  { href: "mailto:carloscle1510@gmail.com", icon: <Mail size={18} />, label: "Email" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              <Terminal size={18} />
              <span>
                carlos<span className={styles.accent}>.dev</span>
              </span>
            </div>
            <p className={styles.tagline}>
              Construyendo sistemas backend robustos y escalables. Especializado
              en Laravel, Node.js, NestJS, Python y arquitecturas limpias.
            </p>
            <div className={styles.socials}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className={styles.links}>
            <h4 className={styles.linksTitle}>Navegación</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className={styles.linkBtn}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack */}
          <div className={styles.stack}>
            <h4 className={styles.linksTitle}>Stack Principal</h4>
            <div className={styles.stackTags}>
              {["Laravel", "Node.js", "NestJS", "Python", "React.js", "PostgreSQL", "Docker", "DDD"].map((t) => (
                <span key={t} className={styles.stackTag}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            © {year} carlos.dev — Todos los derechos reservados
          </span>
          <span className={styles.made}>
            Hecho con <Heart size={13} fill="currentColor" /> en Perú
          </span>
        </div>
      </div>
    </footer>
  );
}
