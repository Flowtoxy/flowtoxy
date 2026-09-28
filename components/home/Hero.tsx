"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./Hero.module.css";

export function Hero() {
  const [active, setActive] = useState(false);

  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div
          className={`${styles.wordmark} ${active ? styles.active : ""}`}
          role="img"
          aria-label="Flowtoxy"
          onMouseEnter={() => setActive(true)}
          onMouseLeave={() => setActive(false)}
          onTouchStart={() => setActive(true)}
          onTouchEnd={() => setActive(false)}
          onFocus={() => setActive(true)}
          onBlur={() => setActive(false)}
          tabIndex={0}
        >
          <span className={styles.flow}>FLOW</span>
          <span className={styles.toxy}>TOXY</span>
        </div>

        <div className={styles.content}>
          <p className={styles.eyebrow}>
            Intelligent software company
          </p>

          <h1>
            Building intelligent systems
            <br />
            for the future of work.
          </h1>

          <p className={styles.description}>
            Flowtoxy develops software at the intersection of artificial
            intelligence, automation, productivity intelligence, and
            machine learning.
          </p>

          <div className={styles.actions}>
            <Link href="/optiwork" className={styles.primaryButton}>
              Explore OptiWork
              <span aria-hidden="true">↗</span>
            </Link>

            <Link href="/technology" className={styles.secondaryButton}>
              Our Technology
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.bottomLine}>
        <span>FLOWTOXY</span>
        <span>Intelligent software · Automation · ML</span>
        <span>01 / 01</span>
      </div>
    </section>
  );
}