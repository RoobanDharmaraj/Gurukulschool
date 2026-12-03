import type { Metadata } from "next";
import Image from "next/image";
import { SchoolLeadership } from "@/components/school/school-leadership";
import { PageHero } from "@/components/ui/page-hero";
import { Admissions } from "@/components/sections/admissions";
import { school } from "@/config/school";
import styles from "./about.module.css";

const introduction =
  "Since 2018, Gurukul School of New ERA has been shaping young minds with innovation, care, and a vision for the future.";

export const metadata: Metadata = {
  title: "About Us",
  description: introduction,
  alternates: { canonical: "/about/" },
};
export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About Us"
        label="About Us"
        title="Redefining Education with Robotics & AI"
        text={introduction}
      />
      <SchoolLeadership
        story={
          <>
            <p>
              We are a team of professionals who dreamed of a school where every
              student could thrive academically, socially and personally.
            </p>
            <p>
              In 2018, we founded Gurukul English Medium School (GEMS) under
              Sree Vinayaka Missions Educational Society (S.V. Missions) with a
              vision to redefine modern education and shape young minds with
              innovation and care.
            </p>
          </>
        }
      />
      <section className="section" aria-label="Why Gurukul and our vision">
        <div className={`container ${styles.visionGrid}`}>
          <article>
            <p className="eyebrow">WHY GURUKUL</p>
            <h2>Activity-based learning with unwavering discipline.</h2>
            <p>
              Our school is committed to fostering a vibrant learning
              environment where activity-based learning takes center stage. We
              maintain a bedrock of unwavering discipline and refined behavioral
              standards. We nurture students to become articulate communicators,
              focusing intensely on speaking skills and public confidence.
            </p>
          </article>
          <article>
            <p className="eyebrow">OUR VISION</p>
            <h2>
              To be the school every family in Tadipatri is proud to choose.
            </h2>
            <p>
              By balancing creative exploration with a structured social code,
              we help our learners become intellectually capable, ethically
              grounded, polite, and prepared to lead with both competence and
              character.
            </p>
          </article>
        </div>
      </section>
      <section className="section">
        <div className="container detail-intro">
          <div className="detail-intro-image">
            <Image
              src="/images/india-classroom.jpg"
              alt="Illustrative classroom with Indian students studying together"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
              priority
            />
          </div>
          <div>
            <span className="eyebrow">ROOTS TO GROW. ROOM TO EXPLORE.</span>
            <h2>
              Learning begins
              <br />
              with <em>belonging.</em>
            </h2>
            <p>
              Gurukul serves families in Tadipatri and offers a learning journey
              from LKG to Class 12. Our vision brings academic learning,
              creativity and the everyday practice of kindness together.
            </p>
            <p>
              We believe education grows through the relationship between
              children, educators and families. Listening carefully, celebrating
              effort and making room for different interests are at the heart of
              that relationship.
            </p>
            <div className="detail-note">
              <strong>School profile</strong>
              <br />
              {school.grades} · {school.location}
              <br />
              {school.board}
              <br />
              School registration details are pending verification.
            </div>
          </div>
        </div>
      </section>
      <section className="info-band">
        <div className="container">
          <article>
            <h3>Our purpose</h3>
            <p>
              To help children grow into thoughtful, capable people who approach
              the world with curiosity and care.
            </p>
          </article>
          <article>
            <h3>Our approach</h3>
            <p>
              Strong foundations, active discovery and space for each child’s
              interests to develop over time.
            </p>
          </article>
          <article>
            <h3>Our community</h3>
            <p>
              Children, educators and families working together through open
              conversations and shared responsibility.
            </p>
          </article>
        </div>
      </section>
      <Admissions />
    </>
  );
}
