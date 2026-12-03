import { BookOpen, ClipboardCheck, GraduationCap } from "lucide-react";
import styles from "./academic-framework.module.css";

const framework = [
  {
    icon: BookOpen,
    title: "Cambridge Curriculum",
    detail: "Nursery to Class 5",
    description:
      "Children explore new ideas through hands-on activities. Digital classrooms make concepts easier to see, practise and remember.",
  },
  {
    icon: GraduationCap,
    title: "Higher Curriculum",
    detail: "Classes 6–10",
    description:
      "Students follow the state syllabus alongside the IIT Parallel Program, preparing for board exams and building a foundation for competitive exams.",
  },
  {
    icon: ClipboardCheck,
    title: "Assessments (CCE)",
    detail: "Continuous & Comprehensive Evaluation",
    description:
      "Ongoing assessments track subject knowledge, thinking skills, creativity and life skills across the school year.",
  },
];

export function AcademicFramework() {
  return (
    <section
      className={styles.section}
      id="academic-framework"
      aria-labelledby="academic-framework-title"
    >
      <div className={styles.wrap}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>ACADEMICS</span>
          <h2 id="academic-framework-title">Our Academic Framework</h2>
          <p>
            From the first classroom discoveries to preparation for competitive
            exams, each stage builds on the one before it.
          </p>
        </div>

        <div className={styles.grid}>
          {framework.map(({ icon: Icon, title, detail, description }) => (
            <article key={title} className={styles.card}>
              <span className={styles.icon} aria-hidden="true">
                <Icon size={23} strokeWidth={1.6} />
              </span>
              <h3>{title}</h3>
              <p className={styles.detail}>{detail}</p>
              <p className={styles.description}>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
