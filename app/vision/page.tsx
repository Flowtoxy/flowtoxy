import Link from "next/link";
import styles from "./vision.module.css";

const directions = [
  {
    number: "01",
    title: "Intelligent software",
    description:
      "Software should do more than respond to commands. It should understand context, recognize patterns, and help people make better use of their time and information.",
  },
  {
    number: "02",
    title: "Human-centered automation",
    description:
      "Automation should remove repetitive complexity without removing human control. The goal is to make people more capable, not less involved.",
  },
  {
    number: "03",
    title: "Learning systems",
    description:
      "Products can become more useful when they learn from meaningful signals, historical patterns, and real-world usage.",
  },
  {
    number: "04",
    title: "Software that compounds",
    description:
      "Every product should create a foundation for the next one: better infrastructure, better data, better intelligence, and better ways of working.",
  },
];

const principles = [
  "Build useful intelligence, not technology for its own sake.",
  "Keep people in control of consequential decisions.",
  "Treat data quality as a foundation for intelligent systems.",
  "Design products that improve through real-world learning.",
  "Prefer durable engineering over unnecessary complexity.",
];

export default function VisionPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>VISION</span>

          <h1>
            Building software
            <span>that moves work forward.</span>
          </h1>

          <p>
            Flowtoxy is exploring a future where software does more of the
            complexity behind the scenes, while people remain firmly in
            control of what matters.
          </p>

          <div className={styles.heroLine} aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className={styles.statementSection}>
        <div className={styles.statementInner}>
          <span className={styles.sectionLabel}>01 / THE IDEA</span>

          <h2>
            The next generation of software should feel less like a collection
            of tools and more like an intelligent system working alongside you.
          </h2>

          <div className={styles.statementGrid}>
            <p>
              Modern work creates enormous amounts of information, decisions,
              tasks, and context. Much of that complexity is still managed
              manually.
            </p>

            <p>
              Flowtoxy explores how software, automation, data, and machine
              learning can connect those pieces into more coherent experiences.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.directionsSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>02 / DIRECTIONS</span>

          <h2>
            Four directions
            <br />
            shaping the company.
          </h2>
        </div>

        <div className={styles.directionGrid}>
          {directions.map((direction) => (
            <article className={styles.directionCard} key={direction.number}>
              <span className={styles.directionNumber}>
                {direction.number}
              </span>

              <div>
                <h3>{direction.title}</h3>
                <p>{direction.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.futureSection}>
        <div className={styles.futureInner}>
          <div>
            <span className={styles.sectionLabel}>03 / THE FUTURE</span>

            <h2>
              Start with one product.
              <br />
              Build toward a system.
            </h2>
          </div>

          <div className={styles.futureCopy}>
            <p>
              OptiWork is the first product being developed under Flowtoxy.
              It represents the company&apos;s initial exploration of
              intelligent productivity and work intelligence.
            </p>

            <p>
              The longer-term vision extends beyond a single application:
              building a foundation from which new intelligent software
              products can emerge.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.principlesSection}>
        <div className={styles.principlesInner}>
          <div className={styles.principlesIntro}>
            <span className={styles.sectionLabel}>04 / PRINCIPLES</span>

            <h2>
              Ambition needs
              <br />
              discipline.
            </h2>

            <p>
              Building toward the future does not mean sacrificing engineering
              fundamentals today.
            </p>
          </div>

          <div className={styles.principlesList}>
            {principles.map((principle, index) => (
              <div className={styles.principle} key={principle}>
                <span>0{index + 1}</span>
                <p>{principle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.closingSection}>
        <div className={styles.closingInner}>
          <span className={styles.sectionLabel}>05 / FLOWTOXY</span>

          <h2>
            The future is not
            <br />
            something to watch.
            <span>It is something to build.</span>
          </h2>

          <Link href="/optiwork" className={styles.cta}>
            Explore OptiWork
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}