import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Admissions } from "@/components/sections/admissions";
import { Faq } from "@/components/sections/faq";

export const metadata: Metadata = {
  title: "Admissions & school visits",
  description:
    "Start an admission enquiry for LKG–Class 12 at Oakfield School, Bengaluru, or request a school visit.",
  alternates: { canonical: "/admissions/" },
};
const steps = [
  {
    title: "Say hello.",
    description:
      "Share your contact details and the class you are interested in using the enquiry form. You can also request a campus visit.",
  },
  {
    title: "Let’s talk.",
    description:
      "The admissions team can explain class availability, answer questions and confirm a suitable time for a conversation or visit.",
  },
  {
    title: "Take the next step.",
    description:
      "After your conversation, request the current application form, fee schedule, required documents and class-specific admission criteria.",
  },
];
export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Admissions"
        label="A THOUGHTFUL NEXT CHAPTER"
        title={
          <>
            The beginning of
            <br />
            something <em>wonderful.</em>
          </>
        }
        text="Choosing a school is a family decision. Start with a conversation, ask your questions and take the time to discover what feels right for your child."
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            label="ONE STEP AT A TIME"
            title={
              <>
                A simple start.
                <br />
                <em>A personal conversation.</em>
              </>
            }
          />
          <div className="admission-steps">
            {steps.map((step, index) => (
              <article className="admission-step" key={step.title}>
                <span>0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
          <div className="detail-note">
            Enquiries are welcome for LKG, UKG and Classes 1–12. An enquiry is
            not an admission application or an offer of a place. Dates, age
            criteria, vacancies and fees must be confirmed by the school.
          </div>
        </div>
      </section>
      <Admissions />
      <Faq />
    </>
  );
}
