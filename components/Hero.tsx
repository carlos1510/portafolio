"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, ChevronRight } from "lucide-react";
import styles from "./Hero.module.css";

const roles = [
  "Full-Stack Web Developer",
  "PHP / Laravel Expert",
  "Node.js & Python Developer",
  "Software Engineer",
];

const terminalLines = [
  { delay: 0.5, text: "$ whoami", type: "cmd" },
  { delay: 1.0, text: "→ Carlos Clemente — Full-Stack Developer", type: "out" },
  { delay: 1.6, text: "$ tech --stack", type: "cmd" },
  { delay: 2.1, text: "→ PHP · Node · Python · React", type: "out" },
  { delay: 2.7, text: "→ MySQL · Postgres · Redis · Docker", type: "out" },
  { delay: 3.3, text: "$ exp --total", type: "cmd" },
  { delay: 3.8, text: "→ 6+ years in Tech/Health sectors", type: "out" },
  { delay: 4.4, text: "$ status", type: "cmd" },
  { delay: 4.9, text: "→ Ready to build solutions ✓", type: "success" },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [typing, setTyping] = useState(true);
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Role typing effect
  useEffect(() => {
    const role = roles[roleIndex];
    if (typing) {
      let i = 0;
      intervalRef.current = setInterval(() => {
        setDisplayedRole(role.slice(0, i + 1));
        i++;
        if (i >= role.length) {
          clearInterval(intervalRef.current!);
          setTimeout(() => setTyping(false), 2000);
        }
      }, 60);
    } else {
      let i = roles[roleIndex].length;
      intervalRef.current = setInterval(() => {
        setDisplayedRole(roles[roleIndex].slice(0, i - 1));
        i--;
        if (i <= 0) {
          clearInterval(intervalRef.current!);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setTyping(true);
        }
      }, 40);
    }
    return () => clearInterval(intervalRef.current!);
  }, [roleIndex, typing]);

  // Terminal reveal
  useEffect(() => {
    terminalLines.forEach((line, idx) => {
      setTimeout(
        () => setVisibleLines((prev) => [...prev, idx]),
        line.delay * 1000
      );
    });
  }, []);

  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className={styles.hero}>
      {/* Animated background */}
      <div className={styles.bgGrid} />
      <div className={styles.bgGlow1} />
      <div className={styles.bgGlow2} />

      <div className={`container ${styles.content}`}>
        {/* Left: Text */}
        <div className={styles.text}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.badge}
          >
            <span className={styles.badgeDot} />
            Disponible para proyectos
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className={styles.name}
          >
            Hola, soy <span className="gradient-text">Carlos Vásquez</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className={styles.roleWrapper}
          >
            <span className={styles.role}>{displayedRole}</span>
            <span className={styles.cursor}>|</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className={styles.desc}
          >
            Desarrollador Full-Stack con más de 6 años de experiencia creando
            soluciones robustas en PHP, Node.js y Python. Especializado en
            el sector salud y apasionado por la escalabilidad.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className={styles.actions}
          >
            <button
              className="btn-primary"
              onClick={() => handleScroll("#projects")}
            >
              Ver Proyectos <ChevronRight size={18} />
            </button>
            <button
              className="btn-secondary"
              onClick={() => handleScroll("#contact")}
            >
              Contactar
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className={styles.socials}
          >
            <a
              href="https://github.com/carloscle1510"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com/in/carloscle1510"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
          </motion.div>
        </div>

        {/* Right: Terminal */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={styles.terminal}
        >
          <div className={styles.terminalHeader}>
            <span className={`${styles.dot} ${styles.red}`} />
            <span className={`${styles.dot} ${styles.yellow}`} />
            <span className={`${styles.dot} ${styles.green}`} />
            <span className={styles.terminalTitle}>portfolio.sh</span>
          </div>
          <div className={styles.terminalBody}>
            {terminalLines.map((line, idx) =>
              visibleLines.includes(idx) ? (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`${styles.terminalLine} ${line.type === "cmd"
                      ? styles.termCmd
                      : line.type === "success"
                        ? styles.termSuccess
                        : styles.termOut
                    }`}
                >
                  {line.text}
                </motion.div>
              ) : null
            )}
            <span className={styles.terminalCursor}>█</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={() => handleScroll("#about")}
        className={styles.scrollBtn}
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  );
}
