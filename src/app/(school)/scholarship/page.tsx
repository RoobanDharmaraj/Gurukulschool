import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CircleCheck,
  GraduationCap,
  Plus,
} from "lucide-react";
import { AdmissionForm } from "@/components/forms/admission-form";
import styles from "./scholarship.module.css";

export const metadata: Metadata = {
  title: "Scholarship Talent Test",
  description:
    "Explore the Scholarship Talent Test and submit a scholarship enquiry to Gurukul School in Tadipatri.",
  alternates: { canonical: "/scholarship/" },
};

const opportunities = [
  {
    title: "Merit recognition",
    text: "Celebrate students who demonstrate strong academic potential.",
  },
  {
    title: "Teacher guidance",
    text: "Discuss subject interests, learning habits and areas for improvement.",
  },
  {
    title: "Learning feedback",
    text: "Identify strengths and decide which topics need more practice.",
  },
  {
    title: "Admissions guidance",
    text: "Talk with the Gurukul team about class entry and campus visits.",
  },
  {
    title: "Study planning",
    text: "Use the assessment to set practical goals for the next school year.",
  },
  {
    title: "Enrichment pathways",
    text: "Explore extension activities that match a student’s interests.",
  },
];

const steps = [
  {
    title: "Register online",
    text: "Use the short form below to share your contact details and the class your child plans to enter.",
  },
  {
    title: "Take the test",
    text: "Bring your admit card to the Gurukul School campus in Tadipatri on the scheduled test date.",
  },
  {
    title: "Check results and awards",
    text: "Results are announced within three days. Top scorers receive fee waivers and prizes.",
  },
];

const eligibleClasses = [
  { current: 5, next: 6, stage: "Entering middle school" },
  { current: 6, next: 7, stage: "Moving to Class 7" },
  { current: 7, next: 8, stage: "Moving to Class 8" },
  { current: 8, next: 9, stage: "Entering secondary school" },
  { current: 9, next: 10, stage: "Preparing for the board exam year" },
];

const testSubjects = ["Mathematics", "Science", "English", "General Knowledge"];

const faqs = [
  {
    question: "Can students from other schools apply?",
    answer:
      "Families from other schools can send a scholarship enquiry. Gurukul Admissions can confirm eligibility for the next session.",
  },
  {
    question: "When is the test and is there a fee?",
    answer:
      "Ask the admissions team to confirm the test date and any registration charges.",
  },
  {
    question: "What should my child bring?",
    answer:
      "Bring your child’s admit card. Ask Admissions if a school ID, photograph or other documents are required.",
  },
  {
    question: "How are scholarships awarded?",
    answer:
      "Top scorers receive fee waivers and prizes. Admissions can explain the award amounts and conditions for the current intake.",
  },
];

export default function ScholarshipPage() {
  return (
    <>
      <section className={`page-hero ${styles.hero}`}>
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Scholarship</span>
          </nav>
          <h1>Scholarship Talent Test</h1>
          <p>
            Families exploring entry to Classes 6–10 can ask Gurukul School,
            Tadipatri about the talent test, academic feedback and scholarship
            opportunities for the next intake.
          </p>
          <a className="button button-green" href="#enquiry">
            Enquire about the test <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="section" aria-labelledby="scholarship-opportunities">
        <div className="container">
          <h2 id="scholarship-opportunities">What to explore with Gurukul</h2>
          <ul className={styles.opportunities} role="list">
            {opportunities.map(({ title, text }) => (
              <li key={title} className={styles.card}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className={`section ${styles.process}`}
        aria-labelledby="scholarship-process"
      >
        <div className="container">
          <h2 id="scholarship-process" className={styles.processTitle}>
            How it works
          </h2>
          <ol className={styles.steps}>
            {steps.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className={styles.details}>
            <div className={styles.card}>
              <h3 className={styles.cardHeading}>
                <GraduationCap size={21} aria-hidden="true" /> Eligibility
              </h3>
              <ul className={styles.eligibility} role="list">
                {eligibleClasses.map(({ current, next, stage }) => (
                  <li key={current}>
                    <CircleCheck size={17} aria-hidden="true" />
                    <span>
                      <strong>
                        Class {current} to Class {next}
                      </strong>{" "}
                      · {stage}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardHeading}>
                <BookOpen size={20} aria-hidden="true" /> Exam pattern
              </h3>
              <dl className={styles.examFacts}>
                <div>
                  <dt>Duration</dt>
                  <dd>90 minutes</dd>
                </div>
                <div>
                  <dt>Format</dt>
                  <dd>Multiple-choice questions (MCQ)</dd>
                </div>
                <div>
                  <dt>Subjects</dt>
                  <dd>
                    <ul className={styles.subjects} role="list">
                      {testSubjects.map((subject) => (
                        <li key={subject}>{subject}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>Syllabus</dt>
                  <dd>
                    AP State Board syllabus for the student’s current class
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="scholarship-enquiry">
        <div className={`container ${styles.enquiry}`}>
          <div>
            <h2 id="scholarship-enquiry">Scholarship enquiry</h2>
            <p>
              Tell us which class your child is interested in. The Gurukul
              admissions team can share current test and application details.
            </p>
          </div>
          <AdmissionForm defaultEnquiryType="Scholarship enquiry" />
        </div>
      </section>

      <section
        className={`section ${styles.process}`}
        aria-labelledby="scholarship-faq"
      >
        <div className="container">
          <h2 id="scholarship-faq">Scholarship FAQs</h2>
          <div className="faq-list">
            {faqs.map(({ question, answer }) => (
              <details key={question}>
                <summary>
                  {question}
                  <Plus size={18} aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
