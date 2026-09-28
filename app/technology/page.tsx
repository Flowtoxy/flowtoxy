import Link from "next/link";
import styles from "./technology.module.css";

const technologies = [
  {
    name: "Next.js",
    category: "Application Architecture",
    description:
      "A modern application foundation for building fast, scalable web experiences with server-side capabilities and structured routing.",
    detail: "Web application layer",
  },
  {
    name: "React",
    category: "Product Interface",
    description:
      "Composable interfaces built from reusable components, keeping complex product experiences maintainable as they evolve.",
    detail: "UI component system",
  },
  {
    name: "TypeScript",
    category: "Engineering Foundation",
    description:
      "Strong typing across application code helps make large systems easier to reason about, refactor, and maintain.",
    detail: "Type-safe development",
  },
  {
    name: "Firebase",
    category: "Cloud & Data",
    description:
      "Authentication and cloud data services provide the foundation for secure identity, application state, and connected product experiences.",
    detail: "Identity & data layer",
  },
  {
    name: "Python",
    category: "Machine Intelligence",
    description:
      "Python supports data processing, feature engineering, model development, evaluation, and the machine-learning pipeline.",
    detail: "ML engineering layer",
  },
  {
    name: "Machine Learning",
    category: "Intelligence",
    description:
      "Models and analytical systems transform historical signals and product data into useful predictions and insights.",
    detail: "Predictive intelligence",
  },
];

const architectureLayers = [
  {
    number: "01",
    title: "Product Experience",
    description:
      "Interfaces and workflows that make complex functionality understandable and actionable.",
  },
  {
    number: "02",
    title: "Application Services",
    description:
      "Business logic, authorization, validation, orchestration, and the services that connect product capabilities.",
  },
  {
    number: "03",
    title: "Data Layer",
    description:
      "Structured application data and identity services that provide the foundation for connected workflows.",
  },
  {
    number: "04",
    title: "Intelligence Layer",
    description:
      "Data processing and machine-learning systems designed to turn meaningful signals into useful intelligence.",
  },
];

const mlStages = [
  {
    label: "01",
    title: "Data",
    description: "Collect meaningful historical and behavioral signals.",
  },
  {
    label: "02",
    title: "Features",
    description: "Transform raw signals into useful model features.",
  },
  {
    label: "03",
    title: "Training",
    description: "Develop models against validated datasets.",
  },
  {
    label: "04",
    title: "Evaluation",
    description: "Measure performance before models become product capabilities.",
  },
  {
    label: "05",
    title: "Serving",
    description: "Expose validated intelligence to the application.",
  },
];

export default function TechnologyPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />

        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>TECHNOLOGY</span>

          <h1>
            Engineering the
            <span> intelligence layer.</span>
          </h1>

          <p className={styles.heroDescription}>
            Flowtoxy combines modern web engineering, cloud infrastructure,
            data systems, Python, and machine learning to build software that
            can understand more, automate more, and become more useful over
            time.
          </p>

          <div className={styles.heroMeta}>
            <span>WEB SYSTEMS</span>
            <span>DATA</span>
            <span>MACHINE LEARNING</span>
          </div>
        </div>
      </section>

      <section className={styles.stackSection}>
        <div className={styles.sectionIntro}>
          <div>
            <span className={styles.sectionLabel}>01 / STACK</span>

            <h2>
              Built on technologies
              <br />
              designed to scale with the product.
            </h2>
          </div>

          <p>
            The technology stack is intentionally practical. Each layer has a
            defined responsibility, allowing the system to evolve without
            turning the product into an unnecessarily complex collection of
            services.
          </p>
        </div>

        <div className={styles.techGrid}>
          {technologies.map((technology, index) => (
            <article className={styles.techCard} key={technology.name}>
              <div className={styles.techCardTop}>
                <span>0{index + 1}</span>
                <span>{technology.category}</span>
              </div>

              <h3>{technology.name}</h3>

              <p>{technology.description}</p>

              <div className={styles.techCardFooter}>
                <span>{technology.detail}</span>
                <span aria-hidden="true">↗</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.architectureSection}>
        <div className={styles.architectureHeader}>
          <div>
            <span className={styles.sectionLabel}>02 / ARCHITECTURE</span>

            <h2>
              Separate responsibilities.
              <br />
              Connect the system.
            </h2>
          </div>

          <p>
            Flowtoxy products are structured around clear system boundaries.
            Product interfaces, application services, data, and intelligence
            can evolve independently while remaining connected through
            deliberate interfaces.
          </p>
        </div>

        <div className={styles.architecture}>
          {architectureLayers.map((layer, index) => (
            <div className={styles.architectureRow} key={layer.number}>
              <div className={styles.layerNumber}>{layer.number}</div>

              <div className={styles.layerMain}>
                <h3>{layer.title}</h3>
                <p>{layer.description}</p>
              </div>

              {index < architectureLayers.length - 1 && (
                <div className={styles.connector} aria-hidden="true">
                  ↓
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.mlSection}>
        <div className={styles.mlIntro}>
          <span className={styles.sectionLabel}>03 / MACHINE LEARNING</span>

          <h2>
            From raw signals
            <br />
            to useful intelligence.
          </h2>

          <p>
            Machine learning is treated as an engineering pipeline rather
            than a black box. Data quality, feature design, model evaluation,
            and serving are all part of the system.
          </p>
        </div>

        <div className={styles.mlPipeline}>
          {mlStages.map((stage, index) => (
            <div className={styles.mlStage} key={stage.label}>
              <div className={styles.mlStageNumber}>{stage.label}</div>

              <div>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </div>

              {index < mlStages.length - 1 && (
                <div className={styles.pipelineArrow} aria-hidden="true">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.engineeringSection}>
        <div className={styles.engineeringGrid}>
          <div>
            <span className={styles.sectionLabel}>04 / ENGINEERING</span>

            <h2>
              Intelligence needs
              <br />
              reliable foundations.
            </h2>

            <p className={styles.engineeringLead}>
              Machine learning is only useful when the software around it is
              reliable. Flowtoxy focuses on the engineering foundations that
              make intelligent functionality usable in real products.
            </p>
          </div>

          <div className={styles.engineeringPoints}>
            <article>
              <span>01</span>

              <div>
                <h3>Type safety</h3>
                <p>
                  Strong contracts reduce accidental inconsistencies as the
                  application grows.
                </p>
              </div>
            </article>

            <article>
              <span>02</span>

              <div>
                <h3>Authorization</h3>
                <p>
                  Access decisions are designed around explicit roles,
                  permissions, and controlled application boundaries.
                </p>
              </div>
            </article>

            <article>
              <span>03</span>

              <div>
                <h3>Data discipline</h3>
                <p>
                  Intelligence depends on meaningful data, validation, and
                  carefully defined features.
                </p>
              </div>
            </article>

            <article>
              <span>04</span>

              <div>
                <h3>Separation of concerns</h3>
                <p>
                  UI, services, data access, and intelligence logic remain
                  independently understandable.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.futureSection}>
        <div className={styles.futureInner}>
          <span className={styles.sectionLabel}>05 / EVOLUTION</span>

          <h2>
            The architecture is built
            <br />
            to evolve with the intelligence.
          </h2>

          <p>
            As Flowtoxy develops new products and capabilities, the underlying
            engineering foundation can expand with them — from richer data
            systems and machine-learning models to increasingly intelligent
            software workflows.
          </p>

          <Link href="/optiwork" className={styles.futureLink}>
            Explore OptiWork
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}