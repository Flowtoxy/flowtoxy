import styles from "./about.module.css";

const principles = [
  {
    number: "01",
    title: "Build useful intelligence",
    description:
      "We focus on making intelligence practical—connecting data, software, and workflows to solve real problems.",
  },
  {
    number: "02",
    title: "Engineer for the long term",
    description:
      "We value clear architecture, maintainable systems, strong foundations, and technology that can evolve.",
  },
  {
    number: "03",
    title: "AI that moves work forward",
    description:
      "Intelligent systems should understand goals, make decisions, and take meaningful action to help people accomplish more with less manual effort.",
  },
  {
    number: "04",
    title: "Learn from real signals",
    description:
      "Data and machine learning should be grounded in measurable signals, thoughtful evaluation, and useful outcomes.",
  },
];

const areas = [
  "Intelligent software",
  "Productivity systems",
  "Automation",
  "Machine learning",
  "Work intelligence",
  "Data-driven products",
];

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.shell}>
          <div className={styles.heroLabel}>
            <span>ABOUT FLOWTOXY</span>
            <span>01 / COMPANY</span>
          </div>

          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Who we are</p>

            <h1>
              Building software
              <br />
              for a more
              <br />
              <span>intelligent future.</span>
            </h1>

            <p className={styles.heroDescription}>
              Flowtoxy is a software company focused on building intelligent
              systems at the intersection of software engineering, automation,
              productivity intelligence, and machine learning.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.introduction}>
        <div className={styles.shell}>
          <div className={styles.sectionLabel}>
            <span>01</span>
            <span>OUR STORY</span>
          </div>

          <div className={styles.introductionGrid}>
            <h2>
              Software should
              <br />
              make complexity
              <br />
              <span>simpler.</span>
            </h2>

            <div className={styles.copy}>
              <p>
                Modern work produces enormous amounts of information,
                decisions, tasks, and processes. Yet much of that complexity
                still requires people to manually organize, interpret, and
                coordinate it.
              </p>

              <p>
                Flowtoxy is exploring a different approach: software that can
                understand context, connect information, automate repetitive
                work, and surface useful intelligence.
              </p>

              <p>
                Our first product, OptiWork, represents that direction through
                an intelligent productivity and workforce intelligence
                platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.focus}>
        <div className={styles.shell}>
          <div className={styles.sectionLabel}>
            <span>02</span>
            <span>WHAT WE EXPLORE</span>
          </div>

          <div className={styles.focusHeader}>
            <h2>
              Where software
              <br />
              meets <span>intelligence.</span>
            </h2>

            <p>
              Flowtoxy brings several technical disciplines together around one
              objective: creating software that becomes more useful through
              context, data, and intelligent automation.
            </p>
          </div>

          <div className={styles.areaGrid}>
            {areas.map((area, index) => (
              <div className={styles.area} key={area}>
                <span>0{index + 1}</span>
                <strong>{area}</strong>
                <span className={styles.areaArrow}>↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.principles}>
        <div className={styles.shell}>
          <div className={styles.sectionLabel}>
            <span>03</span>
            <span>PRINCIPLES</span>
          </div>

          <div className={styles.principlesHeader}>
            <h2>
              How we
              <br />
              think about
              <br />
              <span>building.</span>
            </h2>

            <p>
              Technology changes quickly. Good engineering principles provide
              the stability needed to build through that change.
            </p>
          </div>

          <div className={styles.principleGrid}>
            {principles.map((principle) => (
              <article
                className={styles.principle}
                key={principle.number}
              >
                <div className={styles.principleTop}>
                  <span>{principle.number}</span>
                  <span>FLOWTOXY</span>
                </div>

                <h3>{principle.title}</h3>

                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.identity}>
        <div className={styles.shell}>
          <div className={styles.identityCard}>
            <div className={styles.identityWordmark}>
              <span>FLOW</span>
              <span>TOXY</span>
            </div>

            <div className={styles.identityCopy}>
              <p className={styles.identityLabel}>OUR DIRECTION</p>

              <h2>
                Intelligent systems.
                <br />
                Useful outcomes.
              </h2>

              <p>
                We are building Flowtoxy step by step—with a focus on useful
                products, strong engineering, and technology that can grow
                alongside the problems it is designed to solve.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}