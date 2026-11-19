import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Admissions } from "@/components/sections/admissions";
import { MapPin, Clock3, Send } from "@/components/ui/icon";
import { school } from "@/config/school";

export const metadata: Metadata = {
  title: "Contact & admission enquiries",
  description:
    "Get in touch about Oakfield School, Bengaluru. Enquire about LKG–Class 12 admissions or request a campus visit.",
  alternates: { canonical: "/contact/" },
};
export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contact"
        label="LET’S START A CONVERSATION"
        title={
          <>
            Your questions.
            <br />
            Our full <em>attention.</em>
          </>
        }
        text="Have a question about school life, admissions or a visit? Tell us what’s on your mind and help us point you in the right direction."
      />
      <section className="section contact-section">
        <div className="container contact-info-grid">
          <article className="contact-info">
            <MapPin size={25} />
            <h3>Find us in Bengaluru.</h3>
            <p>
              {school.address}
              <br />
              The precise campus address will be added when confirmed.
            </p>
            <a
              href="https://www.google.com/maps/search/Bengaluru+Karnataka"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore Bengaluru ↗
            </a>
          </article>
          <article className="contact-info">
            <Clock3 size={25} />
            <h3>A time to connect.</h3>
            <p>
              School visits are by prior appointment. Share a convenient time in
              your enquiry and ask the team to confirm.
            </p>
            <Link href="#enquiry">Request a campus visit ↗</Link>
          </article>
          <article className="contact-info">
            <Send size={25} />
            <h3>A friendly hello.</h3>
            <p>
              {school.email ||
                "Our verified email and phone details will be added before launch."}
              <br />
              Use the form below to prepare an admission enquiry.
            </p>
            {school.phone && (
              <a href={`tel:${school.phone.replace(/\s/g, "")}`}>
                {school.phone}
              </a>
            )}
          </article>
        </div>
      </section>
      <Admissions />
    </>
  );
}
