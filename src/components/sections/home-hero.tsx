import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Leaf, Sprout } from "@/components/ui/icon";
import styles from "./home-hero.module.css";

export function HomeHero() {
  return (
    <section className={styles.hero} aria-labelledby="home-hero-title">
      <div className={`container ${styles.inner}`}>
        <span className={styles.eyebrow}>
          <span className={styles.leaf}>
            <Leaf size={15} />
          </span>
          ROOTED IN BENGALURU. OPEN TO THE WORLD.
        </span>
        <h1 id="home-hero-title" className={styles.title}>
          <span>A place to belong.</span>
          <span>
            A world to <em>wonder.</em>
          </span>
        </h1>
        <p className={styles.description}>
          Big dreams begin with little discoveries.
          <br />A thoughtful education for curious minds,
          <br className={styles.mobileBreak} /> from LKG all the way to Class
          12.
        </p>
        <div className={styles.actions}>
          <Link
            href="/admissions/"
            className={`button button-green ${styles.primary}`}
          >
            Discover Oakfield <ArrowUpRight size={18} />
          </Link>
          <a href="#our-story" className={styles.secondary}>
            <span>
              <ArrowDown size={17} />
            </span>
            Take a closer look
          </a>
        </div>
        <div className={styles.panorama}>
          <div className={styles.photo}>
            <Image
              src="/images/india-children.jpg"
              alt="Indian children in school uniform enjoying time together"
              fill
              priority
              sizes="(max-width: 760px) 100vw, (max-width: 1100px) 90vw, 1100px"
            />
            <span className={styles.shade} />
            <span className={styles.photoCaption}>
              <span className="status-dot" />A LITTLE DISCOVERY, EVERY DAY.
            </span>
          </div>
          <div className={styles.seal}>
            <svg viewBox="0 0 130 130" aria-hidden="true">
              <defs>
                <path
                  id="home-seal-circle"
                  d="M65 65m-49 0a49 49 0 1 1 98 0a49 49 0 1 1-98 0"
                />
              </defs>
              <text>
                <textPath href="#home-seal-circle" startOffset="0%">
                  GROW WITH CURIOSITY · GROW WITH CARE ·{" "}
                </textPath>
              </text>
            </svg>
            <Sprout size={40} strokeWidth={1.2} />
          </div>
          <div className={styles.note}>
            <span className={styles.noteMark}>✳</span>
            <span>
              Small steps.
              <br />
              <strong>Extraordinary journeys.</strong>
            </span>
          </div>
          <a
            href="#our-story"
            className={styles.scrollCue}
            aria-label="Scroll to our school story"
          >
            <ArrowDown size={22} />
          </a>
        </div>
        <div className={styles.detailRow}>
          <span className={styles.tagline}>
            <span />
            Happy hearts. Curious minds. Endless possibilities.
          </span>
          <span className={styles.coordinates}>
            12.9716° N &nbsp; 77.5946° E &nbsp; / &nbsp; BENGALURU
          </span>
        </div>
      </div>
      <span className={styles.outline} aria-hidden="true" />
    </section>
  );
}
