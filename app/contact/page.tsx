import Link from "next/link";
import { siteConfig } from "@/config/site";
import styles from "./contact.module.css";

const contactReasons = [
  {
    number: "01",
    title: "OptiWork",
    description:
      "Questions about the product, its capabilities, or the direction of the platform.",
  },
  {
    number: "02",
    title: "Collaboration",
    description:
      "Interested in building, experimenting, or exploring opportunities with Flowtoxy.",
  },
  {
    number: "03",
    title: "Technology",
    description:
      "Want to discuss software engineering, machine learning, or intelligent systems.",
  },
];

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>CONTACT</span>

          <h1>
            Start a
            <span>conversation.</span>
          </h1>

          <p>
            Whether you want to learn more about OptiWork, discuss technology,
            or explore a potential collaboration, get in touch with Flowtoxy.
          </p>

          <a
            href={`mailto:${siteConfig.email}`}
            className={styles.primaryEmail}
          >
            {siteConfig.email}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className={styles.reasonsSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>
            01 / REASONS TO REACH OUT
          </span>

          <h2>
            Different reason.
            <br />
            Same conversation.
          </h2>
        </div>

        <div className={styles.reasonGrid}>
          {contactReasons.map((reason) => (
            <article className={styles.reasonCard} key={reason.number}>
              <span className={styles.reasonNumber}>{reason.number}</span>

              <div>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.optiworkSection}>
        <div className={styles.optiworkInner}>
          <div className={styles.productMark}>OW</div>

          <div>
            <span className={styles.sectionLabel}>02 / PRODUCT</span>

            <h2>Looking for OptiWork?</h2>

            <p>
              Explore the product directly to see the productivity and work
              intelligence platform being developed by Flowtoxy.
            </p>

            <Link href="/optiwork" className={styles.productLink}>
              Explore OptiWork
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.closingSection}>
        <div className={styles.closingInner}>
          <span className={styles.sectionLabel}>03 / FLOWTOXY</span>

          <h2>
            Ideas become
            <span>software here.</span>
          </h2>

          <a href={`mailto:${siteConfig.email}`} className={styles.closingCta}>
            Get in touch
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}