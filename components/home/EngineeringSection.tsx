import styles from "./EngineeringSection.module.css";

const principles = [
  {
    number: "01",
    title: "Security by design",
    text: "Security considerations belong in the architecture from the beginning, not as an afterthought.",
  },
  {
    number: "02",
    title: "Role-based authorization",
    text: "Access is structured through roles and permissions so authorization remains explicit, consistent, and auditable.",
  },
  {
    number: "03",
    title: "Modular architecture",
    text: "Clear boundaries between product capabilities, services, data access, and intelligence make systems easier to evolve.",
  },
  {
    number: "04",
    title: "Data-driven intelligence",
    text: "Machine learning systems are designed around real data, measurable features, evaluation, and explainable outputs.",
  },
  {
    number: "05",
    title: "Scalable foundations",
    text: "The architecture is designed to support increasing product complexity without relying on unnecessary rewrites.",
  },
  {
    number: "06",
    title: "Auditability",
    text: "Important system actions should be traceable so products can be operated with greater visibility and accountability.",
  },
];

export function EngineeringSection() {
  return (
    <section className={styles.section} id="engineering">
      <div className={styles.shell}>
        <div className={styles.topRow}>
          <div className={styles.label}>
            <span>04</span>
            <span>ENGINEERING</span>
          </div>

          <span className={styles.meta}>
            SYSTEMS / SECURITY / SCALE
          </span>
        </div>

        <div className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>Built to evolve</p>

            <h2>
              Strong products
              <br />
              need strong
              <br />
              <span>foundations.</span>
            </h2>
          </div>

          <div className={styles.introCopy}>
            <p>
              Flowtoxy approaches software as a system rather than a collection
              of screens.
            </p>

            <p>
              Architecture, authorization, data, security, observability, and
              maintainability all contribute to the quality of the products we
              build.
            </p>
          </div>
        </div>

        <div className={styles.systemDiagram}>
          <div className={styles.diagramHeader}>
            <span>FLOWTOXY / SYSTEM MODEL</span>
            <span>DESIGN PRINCIPLES</span>
          </div>

          <div className={styles.diagram}>
            <div className={styles.diagramLayer}>
              <span>01</span>
              <strong>PRODUCT EXPERIENCE</strong>
              <small>Interfaces · Workflows · User Context</small>
            </div>

            <div className={styles.connector} />

            <div className={`${styles.diagramLayer} ${styles.highlight}`}>
              <span>02</span>
              <strong>APPLICATION SYSTEMS</strong>
              <small>Services · Authorization · Business Logic</small>
            </div>

            <div className={styles.connector} />

            <div className={styles.diagramLayer}>
              <span>03</span>
              <strong>DATA & INTELLIGENCE</strong>
              <small>Data · Features · Models · Insights</small>
            </div>

            <div className={styles.connector} />

            <div className={styles.diagramLayer}>
              <span>04</span>
              <strong>INFRASTRUCTURE</strong>
              <small>Cloud · Identity · Persistence · Operations</small>
            </div>
          </div>
        </div>

        <div className={styles.principlesHeader}>
          <div>
            <p className={styles.eyebrow}>Our approach</p>

            <h3>Engineering principles</h3>
          </div>

          <p>
            A practical set of principles for building software that remains
            understandable, secure, and adaptable as it grows.
          </p>
        </div>

        <div className={styles.principles}>
          {principles.map((principle) => (
            <article key={principle.number} className={styles.principle}>
              <div className={styles.principleTop}>
                <span>{principle.number}</span>

                <span className={styles.principleIcon}>↗</span>
              </div>

              <h4>{principle.title}</h4>

              <p>{principle.text}</p>
            </article>
          ))}
        </div>

        <div className={styles.authorization}>
          <div className={styles.authorizationVisual}>
            <div className={styles.authNode}>
              <span>EMPLOYEE</span>
            </div>

            <div className={styles.authArrow}>→</div>

            <div className={styles.authNode}>
              <span>ROLE</span>
            </div>

            <div className={styles.authArrow}>→</div>

            <div className={`${styles.authNode} ${styles.permissionNode}`}>
              <span>PERMISSIONS</span>
            </div>
          </div>

          <div className={styles.authorizationCopy}>
            <p className={styles.eyebrow}>Authorization model</p>

            <h3>
              Clear boundaries.
              <br />
              Explicit access.
            </h3>

            <p>
              Product authorization should remain understandable as systems
              grow. Flowtoxy follows a role-based model where identity provides
              context, roles define access, and permissions determine what
              actions are available.
            </p>
          </div>
        </div>

        <div className={styles.bottomLine}>
          <span>ENGINEERED FOR CHANGE</span>

          <p>
            Good architecture should make the next version easier to build,
            not harder.
          </p>
        </div>
      </div>
    </section>
  );
}