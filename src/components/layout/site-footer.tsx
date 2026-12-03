import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { navigation, programmes, school } from "@/config/school";
import { SchoolLogo } from "@/components/ui/school-logo";
import { SocialLinks } from "@/components/ui/social-links";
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
              <SchoolLogo footer />
            </Link>
            <p>{school.tagline}</p>
            <div className={styles.socials}><SocialLinks light /></div>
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
              <a href={school.mapsUrl} target="_blank" rel="noopener noreferrer">
                {school.address}
              </a>
            </address>
            <div className={styles.contactGrid}>
              <div className={styles.contactGroup}>
                <Mail size={18} aria-hidden="true" />
                <div className={styles.contactValues}>
                  {[school.email, school.secondaryEmail].map((email) => (
                    <a
                      className={styles.contact}
                      href={`mailto:${email}`}
                      key={email}
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>
              <div className={styles.contactGroup}>
                <Phone size={18} aria-hidden="true" />
                <div className={styles.contactValues}>
                  {[school.phone, school.secondaryPhone].map((phone) => (
                    <a
                      className={styles.contact}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      key={phone}
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <Link className={styles.visitLink} href="/contact/#enquiry">
              Request a school visit
            </Link>
            <p className={styles.visitNote}>Visits by prior confirmation.</p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} {school.name}.
            {!school.isDemo && " All rights reserved."}
          </p>
          <div className={styles.utilities}>
            <Link href="/privacy/">Privacy & enquiry information</Link>
          </div>
          <a className={styles.backTop} href="#top">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
