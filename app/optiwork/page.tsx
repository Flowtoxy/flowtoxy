import Link from "next/link";
import styles from "./optiwork.module.css";

const capabilities = [
  {
    number: "01",
    title: "AI Planner",
    description:
      "Turn goals, tasks, priorities, and context into a more structured plan for the work ahead.",
  },
  {
    number: "02",
    title: "Smart Scheduling",
    description:
      "Organize work around priorities, available time, and focus requirements instead of treating every task equally.",
  },
  {
    number: "03",
    title: "Work Intelligence",
    description:
      "Transform activity and productivity signals into useful insights about how work is progressing.",
  },
  {
    number: "04",
    title: "AI Assistant",
    description:
      "An intelligent interface designed to help users interact with their productivity environment.",
  },
  {
    number: "05",
    title: "Deep Work",
    description:
      "Support focused work through dedicated sessions, focus tracking, and a distraction-aware workflow.",
  },
  {
    number: "06",
    title: "Analytics",
    description:
      "Understand productivity patterns through structured metrics, trends, and historical information.",
  },
];

const systemLayers = [
  "Planning",
  "Execution",
  "Intelligence",
  "Automation",
];

export default function OptiWorkPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.shell}>
          <div className={styles.topRow}>
            <span>FLOWTOXY / PRODUCT 01</span>
            <span>OPTIWORK</span>
          </div>

          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Built by Flowtoxy</p>

            <h1>
              Work with
              <br />
              more <span>intelligence.</span>
            </h1>

            <p className={styles.heroDescription}>
              OptiWork is an intelligent productivity and workforce
              intelligence platform designed to connect planning, execution,
              focus, analytics, and automation in one system.
            </p>

            <div className={styles.heroActions}>
              <a
                href="https://optiwork-agent.vercel.app"
                target="_blank"
                rel="noreferrer"
                className={styles.primaryButton}
              >
                Open OptiWork
                <span>↗</span>
              </a>

              <a href="#capabilities" className={styles.secondaryButton}>
                Explore capabilities
                <span>↓</span>
              </a>
            </div>
          </div>

          <div className={styles.productVisual}>
            <div className={styles.visualGlow} />

            <div className={styles.dashboard}>
              <div className={styles.dashboardTop}>
                <div className={styles.dashboardBrand}>
                  <span>O</span>
                  <strong>OptiWork</strong>
                </div>

                <div className={styles.dashboardStatus}>
                  <i />
                  PRODUCTIVITY SYSTEM
                </div>
              </div>

              <div className={styles.dashboardBody}>
                <div className={styles.dashboardSide}>
                  <span className={styles.activeSide}>Overview</span>
                  <span>Planner</span>
                  <span>Analytics</span>
                  <span>Deep Work</span>
                  <span>Journal</span>
                </div>

                <div className={styles.dashboardMain}>
                  <div className={styles.dashboardHeading}>
                    <div>
                      <small>WORK INTELLIGENCE</small>
                      <h2>Today</h2>
                    </div>

                    <span>01 / 06</span>
                  </div>

                  <div className={styles.dashboardCards}>
                    <div className={styles.dashboardCard}>
                      <small>FOCUS</small>
                      <strong>Deep Work</strong>
                      <span>Prioritized sessions</span>
                    </div>

                    <div className={styles.dashboardCard}>
                      <small>PLAN</small>
                      <strong>Tasks</strong>
                      <span>Structured priorities</span>
                    </div>

                    <div className={styles.dashboardCardWide}>
                      <small>INTELLIGENCE</small>
                      <strong>
                        Understand the way
                        <br />
                        you work.
                      </strong>

                      <div className={styles.signal}>
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.dashboardBottom}>
                <span>OPTIWORK / SYSTEM</span>
                <span>FLOWTOXY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.positioning}>
        <div className={styles.shell}>
          <div className={styles.sectionLabel}>
            <span>01</span>
            <span>THE PRODUCT</span>
          </div>

          <div className={styles.positioningGrid}>
            <h2>
              More than a
              <br />
              task manager.
            </h2>

            <div>
              <p>
                Modern productivity is not simply about completing more tasks.
                It is about understanding priorities, protecting focus,
                learning from patterns, and making better decisions about
                where attention goes.
              </p>

              <p>
                OptiWork brings these pieces together into a connected
                productivity environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.capabilities} id="capabilities">
        <div className={styles.shell}>
          <div className={styles.sectionLabel}>
            <span>02</span>
            <span>CAPABILITIES</span>
          </div>

          <div className={styles.capabilitiesHeader}>
            <h2>
              One system.
              <br />
              Multiple ways
              <br />
              to <span>work.</span>
            </h2>

            <p>
              OptiWork connects everyday productivity tools with intelligence
              and automation so users can plan, execute, understand, and
              improve their work.
            </p>
          </div>

          <div className={styles.capabilityGrid}>
            {capabilities.map((capability) => (
              <article
                key={capability.number}
                className={styles.capability}
              >
                <div className={styles.capabilityTop}>
                  <span>{capability.number}</span>
                  <span>OPTIWORK</span>
                </div>

                <h3>{capability.title}</h3>

                <p>{capability.description}</p>

                <span className={styles.capabilityArrow}>↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.system}>
        <div className={styles.shell}>
          <div className={styles.systemGrid}>
            <div>
              <p className={styles.eyebrow}>Connected system</p>

              <h2>
                From planning
                <br />
                to <span>insight.</span>
              </h2>

              <p className={styles.systemDescription}>
                OptiWork is designed as a connected system rather than a
                collection of isolated productivity features.
              </p>
            </div>

            <div className={styles.systemFlow}>
              {systemLayers.map((layer, index) => (
                <div className={styles.systemLayer} key={layer}>
                  <span>0{index + 1}</span>

                  <strong>{layer}</strong>

                  {index < systemLayers.length - 1 && (
                    <i aria-hidden="true">↓</i>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.intelligence}>
        <div className={styles.shell}>
          <div className={styles.intelligenceVisual}>
            <div className={styles.core}>
              <span>OPTI</span>
              <strong>INTELLIGENCE</strong>
              <span>WORK</span>
            </div>

            <div className={`${styles.signalNode} ${styles.signalOne}`}>
              DATA
            </div>

            <div className={`${styles.signalNode} ${styles.signalTwo}`}>
              CONTEXT
            </div>

            <div className={`${styles.signalNode} ${styles.signalThree}`}>
              MODELS
            </div>

            <div className={`${styles.signalNode} ${styles.signalFour}`}>
              INSIGHTS
            </div>
          </div>

          <div className={styles.intelligenceCopy}>
            <p className={styles.eyebrow}>Intelligence layer</p>

            <h2>
              Turn work
              <br />
              signals into
              <br />
              <span>insight.</span>
            </h2>

            <p>
              The intelligence layer is designed to connect productivity data,
              historical signals, engineered features, and machine learning
              into useful product experiences.
            </p>

            <p>
              As the underlying data and models mature, OptiWork can evolve
              from simply recording work to helping users understand it.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.final}>
        <div className={styles.shell}>
          <p className={styles.eyebrow}>Explore the product</p>

          <h2>
            See what
            <br />
            OptiWork can <span>become.</span>
          </h2>

          <p>
            Explore the current product and follow the evolution of
            intelligent productivity at Flowtoxy.
          </p>

          <a
            href="https://optiwork-agent.vercel.app"
            target="_blank"
            rel="noreferrer"
            className={styles.primaryButton}
          >
            Open OptiWork
            <span>↗</span>
          </a>

          <Link href="/technology" className={styles.textLink}>
            Explore the technology behind it →
          </Link>
        </div>
      </section>
    </main>
  );
}