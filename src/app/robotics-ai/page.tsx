import type { Metadata } from "next";
import { school } from "@/config/school";
import Image from "next/image";
import { Bot, BrainCircuit, CheckCircle2, CircuitBoard, Code2, Phone } from "lucide-react";
import { Photo } from "@/components/landing-pages/shared";
import heritage from "@/components/landing-pages/landing-pages.module.css";
import styles from "./robotics-ai.module.css";

export const metadata: Metadata = {
  title: "Robotics & AI",
  description:
    "Explore robotics, coding and artificial intelligence at Gurukul School. A world of hands-on discovery for curious young minds.",
  alternates: { canonical: "/robotics-ai/" },
};

const discoveries = [
  {
    icon: Bot,
    label: "ROBOTICS",
    title: "Build. Test. Try again.",
    text: "Discover how motors, sensors and simple mechanisms work together. Turn everyday questions into models that move, respond and solve problems.",
  },
  {
    icon: Code2,
    label: "CODING",
    title: "Little steps. Big ideas.",
    text: "Break a challenge into smaller steps. Explore sequences, loops and logical thinking, then bring an idea to life through beginner-friendly coding.",
  },
  {
    icon: BrainCircuit,
    label: "ARTIFICIAL INTELLIGENCE",
    title: "Understand. Question. Create.",
    text: "Explore how computers recognise patterns and learn from examples. Ask thoughtful questions about AI, check its answers and learn why privacy matters.",
  },
];

const learningPath = [
  {
    title: "Foundation",
    classes: "Classes 1–3",
    id: "foundation",
    icon: Bot,
    image: "/images/robotics-workshop.jpg",
    imageAlt: "Illustrative beginner robotics project with a wheeled robot and coding tablet",
    topics: [
      "Introduction to machines and simple robots",
      "Drag-and-drop block coding with ScratchJr",
      "Basic sensors and how they work",
      "Fun with shapes, patterns and logic",
    ],
  },
  {
    title: "Explorer",
    classes: "Classes 4–6",
    id: "explorer",
    icon: Code2,
    topics: [
      "Block-based coding with Scratch and mBlock",
      "Building line-following and obstacle-avoidance robots",
      "Introduction to sensors, motors and Arduino",
      "AI basics: image and voice recognition",
    ],
  },
  {
    title: "Innovator",
    classes: "Classes 7–8",
    id: "innovator",
    icon: BrainCircuit,
    topics: [
      "Python programming and data basics",
      "Advanced robotics: Bluetooth and app-controlled bots",
      "Machine learning concepts and chatbots",
      "IoT projects: smart home models",
    ],
  },
  {
    title: "Creator",
    classes: "Classes 9–10",
    id: "creator",
    icon: CircuitBoard,
    image: "/images/robotics-workspace-workbench.jpg",
    imageAlt: "Illustrative advanced robotics workbench with sensors, circuitry and a programmable robot",
    topics: [
      "Advanced Python and AI model training",
      "Computer vision and image processing",
      "Autonomous robot design and challenge projects",
      "Capstone project: solving a real-world problem",
    ],
  },
];

const workspaceImages = [
  {
    src: "/images/robotics-workspace-lab.jpg",
    alt: "Illustrative robotics classroom with collaborative workbenches, robot kits and coding laptops",
    title: "A space to explore",
    caption: "Workbenches, robot kits and room for new ideas.",
  },
  {
    src: "/images/robotics-workshop.jpg",
    alt: "Illustrative wheeled robot with sensors beside a block-coding tablet on a classroom workbench",
    title: "From code to motion",
    caption: "Connect what happens on screen to the world around us.",
  },
  {
    src: "/images/robotics-workspace-workbench.jpg",
    alt: "Illustrative robotics workbench with a small robot, microcontroller, sensors and organised components",
    title: "Ideas taking shape",
    caption: "Discover how simple components work together.",
  },
];

export default function RoboticsAIPage() {
  return (
    <div className={`${heritage.designRoot} ${heritage.heritage} ${styles.page}`}>
      <main id="main">
        <section
          className={`${heritage.heritageHero} ${styles.hero}`}
          aria-labelledby="robotics-title"
        >
          <Photo
            src="/images/children-robotics-hero.jpg"
            alt="Illustrative image of schoolchildren working together to build a robot in a bright classroom"
            priority
            sizes="100vw"
          />
          <div className={heritage.heritageOverlay} />
          <div className={heritage.wrap}>
            <span className={heritage.kicker}>
              ROBOTICS & AI. A WORLD OF DISCOVERY.
            </span>
            <h1 id="robotics-title">
              Curious minds.
              <br />
              <em>Brilliant makers.</em>
            </h1>
            <p className={styles.heroCopy}>
              Build a robot. Bring an idea to life.
              <br />
              Explore coding, robotics and AI through
              <br className={styles.desktopBreak} /> hands-on discovery at Gurukul.
            </p>
            <div className={styles.subjects} aria-label="Learning areas">
              Robotics <span aria-hidden="true">·</span> Coding
              <span aria-hidden="true">·</span> Artificial intelligence
            </div>
            <div className={heritage.heroButtons}>
              <a href="#explore" className={heritage.primaryButton}>
                Explore the programme
              </a>
              <a
                href={school.phoneHref}
                className={`${heritage.primaryButton} ${heritage.heroCall}`}
              >
                Call us <Phone size={17} aria-hidden="true" />
              </a>
            </div>
            <span className={heritage.heritageHeroCaption}>
              THE GURUKUL WAY / IMAGINE. BUILD. TEST. DISCOVER.
            </span>
          </div>
        </section>

        <section id="explore" className={styles.explore} aria-labelledby="explore-title">
          <div className={heritage.wrap}>
            <div className={styles.introduction}>
              <div>
                <span className={styles.eyebrow}>LEARNING BY DOING</span>
                <h2 id="explore-title">
                  Small discoveries.
                  <br />
                  <em>Extraordinary possibilities.</em>
                </h2>
              </div>
              <p>
                Technology starts with curiosity. Through making, experimenting
                and asking questions, children can grow into confident problem
                solvers, thoughtful creators and better collaborators.
              </p>
            </div>
            <div className={styles.cards}>
              {discoveries.map(({ icon: Icon, label, title, text }) => (
                <article className={styles.card} key={label}>
                  <Icon size={32} strokeWidth={1.4} aria-hidden="true" />
                  <span className={styles.eyebrow}>{label}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="curriculum"
          className={styles.curriculum}
          aria-labelledby="curriculum-title"
        >
          <div className={heritage.wrap}>
            <div className={styles.curriculumHeading}>
              <div>
                <span className={styles.eyebrow}>A LITTLE CURIOSITY. A LIFETIME OF POSSIBILITY.</span>
                <h2 id="curriculum-title">
                  Structured learning.
                  <br />
                  <em>A path to possibility.</em>
                </h2>
              </div>
              <p>
                Age-appropriate learning that grows with every child, from
                playful exploration to robotics, coding and advanced AI projects.
              </p>
            </div>
            <div className={styles.pathGrid}>
              {learningPath.map((stage) => {
                const Icon = stage.icon;
                return (
                <article
                  className={`${styles.stageCard} ${stage.image ? styles.stageWithMedia : ""}`}
                  data-stage={stage.id}
                  key={stage.title}
                  aria-labelledby={`stage-${stage.id}`}
                >
                  <div className={styles.stageContent}>
                  <div className={styles.stageHeading}>
                    <div>
                      <p>{stage.classes}</p>
                      <h3 id={`stage-${stage.id}`}>{stage.title}</h3>
                    </div>
                    <span className={styles.stageIcon} aria-hidden="true">
                      <Icon size={24} strokeWidth={1.4} />
                    </span>
                  </div>
                  <ul>
                    {stage.topics.map((topic) => (
                      <li key={topic}>
                        <CheckCircle2 size={17} strokeWidth={1.6} aria-hidden="true" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                  </div>
                  {stage.image && (
                    <div className={styles.stageMedia}>
                      <Image
                        src={stage.image}
                        alt={stage.imageAlt}
                        fill
                        sizes="(max-width: 760px) 100vw, (max-width: 1100px) 1px, 250px"
                      />
                    </div>
                  )}
                </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="robotics-workspace"
          className={styles.workspace}
          aria-labelledby="workspace-title"
        >
          <div className={heritage.wrap}>
            <div className={styles.sectionHeading}>
              <span className={styles.eyebrow}>ROOM FOR BIG IDEAS</span>
              <h2 id="workspace-title">
                The robotics <span>workspace</span>
              </h2>
              <p>
                Tools to tinker with. Space to experiment. Explore the
                workbenches and projects that bring learning to life.
              </p>
            </div>
            <div className={styles.workspaceGrid}>
              {workspaceImages.map((photo) => (
                <figure className={styles.workspacePhoto} key={photo.src}>
                  <div className={styles.workspaceImage}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 760px) 100vw, 33vw"
                    />
                  </div>
                  <figcaption>
                    <h3>{photo.title}</h3>
                    <p>{photo.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className={styles.workspaceNote}>Illustrative robotics workspace images.</p>
          </div>
        </section>

        <section className={styles.making} aria-labelledby="making-title">
          <div className={`${heritage.wrap} ${styles.makingGrid}`}>
            <figure className={styles.project}>
              <div className={styles.projectImage}>
                <Image
                  src="/images/robotics-workshop.jpg"
                  alt="Illustrative wheeled robot, sensors and a coding tablet on a classroom workbench"
                  fill
                  sizes="(max-width: 800px) 100vw, 560px"
                />
              </div>
              <figcaption>A little imagination. Something wonderful in motion.</figcaption>
            </figure>
            <div className={styles.makingCopy}>
              <span className={styles.eyebrow}>MORE THAN A FINISHED ROBOT</span>
              <h2 id="making-title">
                The real learning
                <br />
                is in <em>the making.</em>
              </h2>
              <p>
                A model does not have to work the first time. Every adjustment,
                new question and shared discovery is an opportunity to learn.
                The journey builds patience, creative thinking and the
                confidence to try again.
              </p>
              <ul className={styles.skills}>
                <li>Turn an idea into a simple working model</li>
                <li>Explore how code connects to the physical world</li>
                <li>Test ideas, learn from mistakes and work as a team</li>
                <li>Use technology thoughtfully and responsibly</li>
              </ul>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
