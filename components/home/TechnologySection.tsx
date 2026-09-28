import styles from "./TechnologySection.module.css";

const technologies = [
  {
    number: "01",
    name: "Next.js",
    category: "Application",
    description:
      "Modern application architecture for fast, scalable, production-ready web experiences.",
  },
  {
    number: "02",
    name: "TypeScript",
    category: "Engineering",
    description:
      "Strong typing and predictable interfaces across the application and its underlying systems.",
  },
  {
    number: "03",
    name: "React",
    category: "Interface",
    description:
      "Composable interfaces built from reusable components and maintainable product primitives.",
  },
  {
    number: "04",
    name: "Firebase",
    category: "Infrastructure",
    description:
      "Authentication, application data, and cloud infrastructure supporting connected product experiences.",
  },
  {
    number: "05",
    name: "Python",
    category: "Machine Learning",
    description:
      "A dedicated environment for data processing, feature engineering, model training, evaluation, and serving.",
  },
  {
    number: "06",
    name: "Machine Learning",
    category: "Intelligence",
    description:
      "Data-driven models designed to turn historical signals into predictions, insights, and useful intelligence.",
  },
];

export function TechnologySection() {
  return (
    <section className={styles.section} id="technology">
      <div className={styles.shell}>
        <div className={styles.topRow}>
          <div className={styles.label}>
            <span>03</span>
            <span>TECHNOLOGY</span>
          </div>

          <span className={styles.meta}>
            ENGINEERED FOR THE LONG TERM
          </span>
        </div>

        <div className={styles.introduction}>
          <div className={styles.headingColumn}>
            <p className={styles.eyebrow}>How we build</p>

            <h2>
              Intelligence
              <br />
              meets <span>engineering.</span>
            </h2>
          </div>

          <div className={styles.copyColumn}>
            <p>
              Flowtoxy combines modern application engineering with
              data-driven intelligence to build software that can evolve with
              the way people work.
            </p>

            <p>
              Our technology foundation spans application development,
              cloud infrastructure, data systems, automation, and machine
              learning.
            </p>
          </div>
        </div>

        <div className={styles.architecture}>
          <div className={styles.architectureHeader}>
            <span>FLOWTOXY / TECHNOLOGY STACK</span>
            <span>06 SYSTEM LAYERS</span>
          </div>

          <div className={styles.technologyGrid}>
            {technologies.map((technology) => (
              <article
                key={technology.number}
                className={styles.technologyCard}
              >
                <div className={styles.cardTop}>
                  <span>{technology.number}</span>

                  <span className={styles.category}>
                    {technology.category}
                  </span>
                </div>

                <div className={styles.techMark}>
                  {technology.name.slice(0, 1)}
                </div>

                <h3>{technology.name}</h3>

                <p>{technology.description}</p>

                <div className={styles.cardLine}>
                  <span />
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.intelligence}>
          <div className={styles.intelligenceVisual}>
            <div className={styles.intelligenceCore}>
              <span>FLOW</span>
              <strong>INTELLIGENCE</strong>
              <span>TOXY</span>
            </div>

            <div className={`${styles.node} ${styles.nodeOne}`}>
              DATA
            </div>

            <div className={`${styles.node} ${styles.nodeTwo}`}>
              MODELS
            </div>

            <div className={`${styles.node} ${styles.nodeThree}`}>
              SYSTEMS
            </div>

            <div className={`${styles.node} ${styles.nodeFour}`}>
              INSIGHTS
            </div>
          </div>

          <div className={styles.intelligenceCopy}>
            <p className={styles.eyebrow}>Intelligence layer</p>

            <h3>
              From data
              <br />
              to useful intelligence.
            </h3>

            <p>
              Machine learning becomes valuable when it is connected to real
              product workflows. Flowtoxy&apos;s intelligence layer is
              designed to connect data, engineered features, models, and
              product experiences into a practical system.
            </p>

            <div className={styles.principles}>
              <div>
                <span>01</span>
                <strong>Data</strong>
              </div>

              <div>
                <span>02</span>
                <strong>Features</strong>
              </div>

              <div>
                <span>03</span>
                <strong>Models</strong>
              </div>

              <div>
                <span>04</span>
                <strong>Insights</strong>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bottomLine}>
          <span>BUILT WITH PURPOSE</span>

          <p>
            Technology is not the product by itself. It is the foundation
            that makes better products possible.
          </p>
        </div>
      </div>
    </section>
  );
}