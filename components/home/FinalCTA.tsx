import Link from "next/link";
import { siteConfig } from "@/config/site";
import styles from "./FinalCTA.module.css";

export function FinalCTA() {
  return (
    <section className={styles.section} id="contact">
      <div className={styles.shell}>
        <div className={styles.topRow}>
          <div className={styles.label}>
            <span>06</span>
            <span>CONTACT</span>
          </div>

          <span className={styles.meta}>FLOWTOXY / LET&apos;S BUILD</span>
        </div>

        <div className={styles.content}>
          <div className={styles.heading}>
            <p className={styles.eyebrow}>Start with an idea</p>

            <h2>
              Let&apos;s build what
              <br />
              comes <span>next.</span>
            </h2>
          </div>

          <div className={styles.message}>
            <p>
              Flowtoxy is building intelligent software for the future of
              work. If you want to explore OptiWork, discuss technology, or
              connect with Flowtoxy, start a conversation.
            </p>

            <a
              href={`mailto:${siteConfig.email}`}
              className={styles.email}
            >
              {siteConfig.email}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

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

          <a
            href={`mailto:${siteConfig.email}`}
            className={styles.secondaryButton}
          >
            Contact Flowtoxy
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className={styles.brandBlock}>
          <div className={styles.wordmark}>
            <span>FLOW</span>
            <span>TOXY</span>
          </div>

          <p>
            Intelligent software
            <br />
            for the future of work.
          </p>
        </div>

        <div className={styles.bottomRow}>
          <span>FLOWTOXY</span>

          <span>Software · Intelligence · Systems</span>

          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </section>
  );
}