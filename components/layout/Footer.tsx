import Link from "next/link";
import { siteConfig } from "@/config/site";
import { mainNavigation } from "@/config/navigation";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-brand">
          <div className="footer-brand-info">
            <Link href="/" className="footer-logo">
              FLOWTOXY
            </Link>

            <p>
              Intelligent software for the future of work.
            </p>
          </div>

          <div className="footer-contact">
            <h2 className="footer-contact-title">Contact</h2>

            <a
              href={`mailto:${siteConfig.email}`}
              className="footer-email"
            >
              email: {siteConfig.email}
            </a>
          </div>
        </div>

        <div className="footer-links">
          {mainNavigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Flowtoxy</span>
        </div>
      </div>
    </footer>
  );
}