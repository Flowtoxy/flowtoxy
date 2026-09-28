import Link from "next/link";
import styles from "./ProductShowcase.module.css";

const capabilities = [
  "AI-powered productivity",
  "Smart planning & scheduling",
  "Work intelligence",
  "Analytics & insights",
  "Deep work & focus",
  "Automation",
];

export function ProductShowcase() {
  return (
    <section className={styles.section} id="optiwork">
      <div className={styles.shell}>
        <div className={styles.header}>
          <div className={styles.label}>
            <span>02</span>
            <span>PRODUCT</span>
          </div>

          <span className={styles.status}>
            FLOWTOXY / PRODUCT 01
          </span>
        </div>

        <div className={styles.heroGrid}>
          <div className={styles.productIdentity}>
            <p className={styles.eyebrow}>Built by Flowtoxy</p>

            <h2>
              Opti<span>Work</span>
            </h2>

            <p className={styles.tagline}>
              Intelligent productivity for the modern workplace.
            </p>

            <p className={styles.description}>
              OptiWork is an intelligent productivity and workforce
              intelligence platform designed to bring planning, execution,
              insights, focus, and automation into one connected system.
            </p>

            <div className={styles.actions}>
              <Link
                href="https://optiwork-agent.vercel.app"
                className={styles.primaryButton}
                target="_blank"
                rel="noreferrer"
              >
                Explore OptiWork
                <span aria-hidden="true">↗</span>
              </Link>

              <Link
                href="/optiwork"
                className={styles.secondaryButton}
              >
                Discover the product
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className={styles.visual}>
            <div className={styles.visualGlow} />

            <div className={styles.productCard}>
              <div className={styles.cardTop}>
                <div className={styles.cardBrand}>
                  <span className={styles.brandMark}>O</span>

                  <span>OptiWork</span>
                </div>

                <span className={styles.liveIndicator}>
                  <i />
                  SYSTEM
                </span>
              </div>

              <div className={styles.cardMain}>
                <p>PRODUCTIVITY INTELLIGENCE</p>

                <h3>
                  Work with
                  <br />
                  more clarity.
                </h3>

                <div className={styles.metricRow}>
                  <div className={styles.metric}>
                    <span>01</span>
                    <strong>PLAN</strong>
                    <small>Prioritize</small>
                  </div>

                  <div className={styles.metric}>
                    <span>02</span>
                    <strong>FOCUS</strong>
                    <small>Execute</small>
                  </div>

                  <div className={styles.metric}>
                    <span>03</span>
                    <strong>INSIGHT</strong>
                    <small>Understand</small>
                  </div>
                </div>
              </div>

              <div className={styles.cardFooter}>
                <span>INTELLIGENT WORK SYSTEM</span>

                <span>OPT / 01</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.capabilitySection}>
          <div className={styles.capabilityIntro}>
            <span>01 — CAPABILITIES</span>

            <p>
              A connected system designed around the way work actually
              happens.
            </p>
          </div>

          <div className={styles.capabilityList}>
            {capabilities.map((capability, index) => (
              <div className={styles.capability} key={capability}>
                <span>0{index + 1}</span>
                <strong>{capability}</strong>
                <span className={styles.capabilityArrow}>↗</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}