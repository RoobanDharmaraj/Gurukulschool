import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, Shield, Sprout } from "lucide-react";
import { navigation, programmes, school } from "@/config/school";
import { DesignDropdown } from "@/components/ui/design-dropdown";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.root} id="site-footer" aria-label="School footer">
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.identity}>
            <Link
              href="/"
              className={styles.brand}
              aria-label={`${school.name} home`}
            >
              <span className={styles.brandMark} aria-hidden="true">
                <Shield size={28} strokeWidth={1.4} />
              </span>
              <span>{school.name}</span>
            </Link>
            <p>{school.tagline}</p>
          </div>
          <div className={styles.admissions}>
            <Link className={styles.enquiry} href="/contact/#enquiry">
              <MessageCircle size={19} strokeWidth={1.6} aria-hidden="true" />
              Talk to admissions
            </Link>
            <p>A conversation is a lovely place to start.</p>
          </div>
        </div>

        <div className={styles.directory}>
          <nav className={styles.navigation} aria-label="Footer school links">
            <h2>Explore Gurukul</h2>
            <ul role="list">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.navigation} aria-label="Footer learning links">
            <h2>Learning pathways</h2>
            <ul role="list">
              {programmes.map((programme) => (
                <li key={programme.id}>
                  <Link
                    className={styles.learningLink}
                    href={`/academics/#${programme.id}`}
                  >
                    <span>{programme.label}</span>
                    <small>{programme.grades}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.visit}>
            <span className={styles.visitLabel}>COME SAY HELLO</span>
            <h2>Visit {school.shortName}.</h2>
            <address className={styles.address}>
              <MapPin size={21} strokeWidth={1.5} aria-hidden="true" />
              <span>{school.address}</span>
            </address>
            {school.email && (
              <a className={styles.contact} href={`mailto:${school.email}`}>
                <Mail size={18} aria-hidden="true" />
                {school.email}
              </a>
            )}
            {school.phone && (
              <a
                className={styles.contact}
                href={`tel:${school.phone.replace(/\s/g, "")}`}
              >
                <Phone size={18} aria-hidden="true" />
                {school.phone}
              </a>
            )}
            <Link className={styles.visitLink} href="/contact/#enquiry">
              Request a school visit
            </Link>
            <p className={styles.visitNote}>Visits by prior confirmation.</p>
          </div>
        </div>

        <div className={styles.signature}>
          <div className={styles.wordmark} aria-hidden="true">
            <span>{school.shortName}</span>
            <Sprout strokeWidth={1} />
          </div>
          <p>A place to belong. A world to discover.</p>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} {school.name}.
            {!school.isDemo && " All rights reserved."}
          </p>
          <div className={styles.utilities}>
            <Link href="/privacy/">Privacy & enquiry information</Link>
            <DesignDropdown placement="footer" />
          </div>
          <a className={styles.backTop} href="#top">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
