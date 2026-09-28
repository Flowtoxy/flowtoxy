import Link from "next/link";
import styles from "./VisionSection.module.css";

const directions = [
  {
    number: "01",
    title: "More intelligent work",
    description:
      "Software should help people understand what matters, make better decisions, and spend more time on meaningful work.",
  },
  {
    number: "02",
    title: "Systems that adapt",
    description:
      "The next generation of software should become more useful as it learns from context, workflows, and real-world signals.",
  },
  {
    number: "03",
    title: "Human-centered automation",
    description:
      "Automation should remove unnecessary effort while keeping people in control of important decisions and actions.",
  },
];

export function VisionSection() {
  return (
    <section className={styles.section} id="vision">
      <div className={styles.shell}>
        <div className={styles.topRow}>
          <div className={styles.label}>
            <span>05</span>
            <span>VISION</span>
          </div>

          <span className={styles.meta}>
            THE FUTURE OF WORK IS BEING BUILT
          </span>
        </div>

        <div className={styles.hero}>
          <p className={styles.eyebrow}>Looking ahead</p>

          <h2>
            Work is changing.
            <br />
            <span>Software should too.</span>
          </h2>

          <p className={styles.lead}>
            Flowtoxy is building toward a future where intelligent software
            works alongside people — understanding context, reducing friction,
            and turning complexity into clarity.
          </p>
        </div>

        <div className={styles.divider} />

        <div className={styles.directions}>
          <div className={styles.directionIntro}>
            <span>OUR DIRECTION</span>

            <p>
              We are exploring what becomes possible when software,
              automation, and machine intelligence are designed as one
              connected system.
            </p>
          </div>

          <div className={styles.directionList}>
            {directions.map((direction) => (
              <article
                key={direction.number}
                className={styles.direction}
              >
                <div className={styles.directionNumber}>
                  {direction.number}
                </div>

                <div>
                  <h3>{direction.title}</h3>
                  <p>{direction.description}</p>
                </div>

                <span className={styles.arrow} aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.statement}>
          <div className={styles.statementMark}>F</div>

          <div>
            <p className={styles.statementLabel}>
              A LONG-TERM IDEA
            </p>

            <h3>
              Build software that makes
              <span> intelligence useful.</span>
            </h3>

            <p className={styles.statementText}>
              Not intelligence for its own sake. Not automation without
              purpose. Technology that connects data, systems, and people to
              help work become more understandable and effective.
            </p>
          </div>
        </div>

        <div className={styles.cta}>
          <div>
            <p className={styles.ctaLabel}>EXPLORE WHAT WE ARE BUILDING</p>

            <h3>
              The next chapter
              <br />
              starts with <span>OptiWork.</span>
            </h3>
          </div>

          <Link href="/optiwork" className={styles.ctaButton}>
            Explore OptiWork
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}