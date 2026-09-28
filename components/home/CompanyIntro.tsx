import styles from "./CompanyIntro.module.css";

const capabilities = [
  {
    number: "01",
    title: "Intelligent Software",
    description:
      "Software systems designed to understand context, connect information, and turn complex workflows into useful experiences.",
  },
  {
    number: "02",
    title: "Automation",
    description:
      "Systems that reduce repetitive work and help people move from manual processes toward intelligent workflows.",
  },
  {
    number: "03",
    title: "Machine Learning",
    description:
      "Data-driven models that can transform historical signals into predictions, insights, and continuously improving intelligence.",
  },
];

export function CompanyIntro() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.shell}>
        <div className={styles.topRow}>
          <span className={styles.label}>01 — ABOUT FLOWTOXY</span>

          <span className={styles.location}>
            Software · Intelligence · Systems
          </span>
        </div>

        <div className={styles.headingArea}>
          <p className={styles.kicker}>What we build</p>

          <h2>
            Software built around
            <span> intelligence.</span>
          </h2>

          <p className={styles.intro}>
            Flowtoxy is a software company focused on building intelligent
            systems for the evolving future of work.
          </p>
        </div>

        <div className={styles.divider} />

        <div className={styles.bodyGrid}>
          <div className={styles.statement}>
            <span className={styles.statementNumber}>/</span>

            <p>
              We combine software engineering, automation, artificial
              intelligence, and machine learning to create products that help
              people work with greater clarity, efficiency, and intelligence.
            </p>
          </div>

          <div className={styles.capabilities}>
            {capabilities.map((capability) => (
              <article
                key={capability.number}
                className={styles.capability}
              >
                <div className={styles.capabilityHeader}>
                  <span>{capability.number}</span>

                  <span className={styles.arrow} aria-hidden="true">
                    ↗
                  </span>
                </div>

                <h3>{capability.title}</h3>

                <p>{capability.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.bottomStatement}>
          <span>FLOWTOXY</span>

          <p>
            From intelligent products to intelligent infrastructure, we are
            building the foundations for what comes next.
          </p>
        </div>
      </div>
    </section>
  );
}