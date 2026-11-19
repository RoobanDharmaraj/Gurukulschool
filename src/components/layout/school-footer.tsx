import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Flower2,
  Leaf,
  MapPin,
  Shield,
  Sparkles,
  Sprout,
} from "lucide-react";
import { navigation, programmes, school } from "@/config/school";
import type { DesignSlug } from "@/config/designs";
import { DesignDropdown } from "@/components/ui/design-dropdown";
import styles from "./school-footer.module.css";

type FooterVariant = DesignSlug | "original";
const treatments = {
  original: {
    kicker: "A LITTLE CURIOSITY. A LIFETIME OF POSSIBILITY.",
    first: "Good beginnings.",
    second: "Brighter tomorrows.",
    mark: Sprout,
  },
  heritage: {
    kicker: "KNOWLEDGE. CHARACTER. COMMUNITY.",
    first: "Strong foundations.",
    second: "Meaningful futures.",
    mark: Shield,
  },
  horizon: {
    kicker: "BENGALURU MINDS. BOUNDLESS POSSIBILITIES.",
    first: "Think bigger.",
    second: "Go further.",
    mark: Sparkles,
  },
  bloom: {
    kicker: "SMALL STEPS. SO MUCH AHEAD.",
    first: "A little hello.",
    second: "Something wonderful.",
    mark: Flower2,
  },
  grove: {
    kicker: "GROW WITH CURIOSITY. GROW WITH CARE.",
    first: "Good roots.",
    second: "A world ahead.",
    mark: Leaf,
  },
};

export function SchoolFooter({
  variant = "original",
}: {
  variant?: FooterVariant;
}) {
  const treatment = treatments[variant];
  const Mark = treatment.mark;
  const home =
    variant === "original" || variant === "heritage"
      ? "/"
      : `/designs/${variant}/`;
  return (
    <footer
      className={`${styles.root} ${styles[variant]}`}
      aria-label="School footer"
    >
      <div className={styles.inner}>
        <div className={styles.hero}>
          <div>
            <span className={styles.kicker}>
              <Mark size={18} strokeWidth={1.4} />
              {treatment.kicker}
            </span>
            <h2 className={styles.headline}>
              {treatment.first}
              <br />
              <em>{treatment.second}</em>
            </h2>
          </div>
          <div className={styles.heroAction}>
            <Link className={styles.enquiryLink} href="/contact/#enquiry">
              <span>Let’s talk admissions</span>
              <span className={styles.arrowDisc}>
                <ArrowUpRight size={27} strokeWidth={1.4} />
              </span>
            </Link>
            <span className={styles.actionNote}>
              A conversation is a lovely place to start.
            </span>
          </div>
        </div>
        <div className={styles.directory}>
          <div className={styles.identity}>
            <Link
              href={home}
              className={styles.brand}
              aria-label={`${school.name} home`}
            >
              <span className={styles.brandMark}>
                <Mark size={26} strokeWidth={1.35} />
              </span>
              <span>
                {school.shortName}
                <small>SCHOOL · BENGALURU</small>
              </span>
            </Link>
            <p>
              Rooted in Indian values.
              <br />
              Growing with curious minds.
            </p>
            <span className={styles.classBadge}>
              <span />
              {school.grades}
            </span>
          </div>
          <nav className={styles.linkGroup} aria-label="Footer school links">
            <span className={styles.groupLabel}>GET TO KNOW US</span>
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
                <ArrowUpRight size={12} />
              </Link>
            ))}
          </nav>
          <nav className={styles.linkGroup} aria-label="Footer learning links">
            <span className={styles.groupLabel}>A JOURNEY OF LEARNING</span>
            {programmes.map((programme) => (
              <Link href={`/academics/#${programme.id}`} key={programme.id}>
                <span>
                  {programme.label}
                  <small>{programme.grades}</small>
                </span>
                <ArrowUpRight size={12} />
              </Link>
            ))}
          </nav>
          <div className={styles.visitCard}>
            <span className={styles.groupLabel}>COME SAY HELLO</span>
            <MapPin
              className={styles.locationIcon}
              size={25}
              strokeWidth={1.3}
            />
            <h3 className={styles.city}>Bengaluru.</h3>
            <p>
              Karnataka, India.
              <br />A school journey close to home.
            </p>
            {school.email && (
              <a
                className={styles.contactDetail}
                href={`mailto:${school.email}`}
              >
                {school.email}
              </a>
            )}
            {school.phone && (
              <a
                className={styles.contactDetail}
                href={`tel:${school.phone.replace(/\s/g, "")}`}
              >
                {school.phone}
              </a>
            )}
            <Link href="/contact/#enquiry" className={styles.visitLink}>
              Request a school visit
              <ArrowUpRight size={16} />
            </Link>
            <span className={styles.visitNote}>
              Visits by prior confirmation.
            </span>
          </div>
        </div>
        <div className={styles.wordmarkBand} aria-hidden="true">
          <span>oakfield</span>
          <Mark className={styles.wordmarkIcon} strokeWidth={0.8} />
          <span className={styles.wordmarkCaption}>
            A PLACE TO BELONG. A WORLD TO DISCOVER.
          </span>
        </div>
        <div className={styles.bottom}>
          <span className={styles.copyright}>
            © {new Date().getFullYear()} {school.name}.
            {!school.isDemo && <span>All rights reserved.</span>}
          </span>
          <div className={styles.utilityLinks}>
            <Link href="/privacy/">Privacy & enquiry information</Link>
            <DesignDropdown placement="footer" />
          </div>
          <a className={styles.backTop} href="#top">
            Back to top
            <span>
              <ArrowUp size={15} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
