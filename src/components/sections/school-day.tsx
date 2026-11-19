import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Heart,
  Sparkles,
  Sprout,
} from "@/components/ui/icon";
import styles from "./school-day.module.css";

const moments = [
  {
    title: "Begin with belonging",
    label: "CONNECT",
    description:
      "A friendly hello, a shared conversation and the confidence to join in. Feeling part of a community is where learning begins.",
    icon: Heart,
  },
  {
    title: "Make room for questions",
    label: "DISCOVER",
    description:
      "Explore an idea, ask why and try a different way. We value the thinking behind an answer as much as the answer itself.",
    icon: BookOpen,
  },
  {
    title: "Find your own spark",
    label: "EXPRESS",
    description:
      "A story, a creative challenge or a moment of teamwork can help children discover an interest and find their voice.",
    icon: Sparkles,
  },
  {
    title: "Take a little growth home",
    label: "REFLECT",
    description:
      "Celebrate a small achievement, learn from a mistake and notice an act of kindness. Every day offers a new step forward.",
    icon: Sprout,
  },
];

export function SchoolDay() {
  return (
    <section className={styles.section} aria-labelledby="school-day-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro} data-animate>
          <span className={styles.eyebrow}>EVERYDAY AT OAKFIELD</span>
          <h2 id="school-day-title">
            A school day,
            <br />
            <em>thoughtfully balanced.</em>
          </h2>
          <p className={styles.description}>
            Growing up needs space for learning, friendship and a little wonder.
            Our approach brings these moments together, from the early years to
            Class 12.
          </p>
          <div className={styles.promise}>
            <Sprout size={34} strokeWidth={1.2} aria-hidden="true" />
            <p>
              Curious minds.
              <br />
              Kind hearts.
              <br />
              <em>Confident steps.</em>
            </p>
            <span>ROOTED IN VALUES. OPEN TO POSSIBILITY.</span>
          </div>
          <Link href="/academics/" className={styles.link}>
            Explore our approach to learning <ArrowUpRight size={18} />
          </Link>
        </div>
        <ol className={styles.moments}>
          {moments.map(({ title, label, description, icon: Icon }, index) => (
            <li className={styles.moment} key={title} data-animate>
              <div className={styles.momentTop}>
                <span className={styles.number} aria-hidden="true">
                  0{index + 1}
                </span>
                <span className={styles.icon}>
                  <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
              <span className={styles.label}>{label}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
