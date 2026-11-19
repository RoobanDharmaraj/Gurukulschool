import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/page-hero";
import { Admissions } from "@/components/sections/admissions";
import { school } from "@/config/school";

export const metadata: Metadata = {
  title: "Our school",
  description:
    "Get to know Oakfield School, Bengaluru: a sample LKG–Class 12 school built around curiosity, care and belonging.",
  alternates: { canonical: "/about/" },
};
export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="Our school"
        label="THE OAKFIELD WAY"
        title={
          <>
            A little care.
            <br />A world of <em>difference.</em>
          </>
        }
        text="A school should be a place where children feel safe to be themselves, brave enough to ask questions and supported as they find their own way."
      />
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
              Oakfield is a fictional school concept for families in Bengaluru,
              offering a learning journey from LKG to Class 12. Our vision
              brings academic learning, creativity and the everyday practice of
              kindness together.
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
              School leadership, history and registrations will be added once
              verified.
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
