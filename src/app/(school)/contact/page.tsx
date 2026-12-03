import type { Metadata } from "next";
import { Admissions } from "@/components/sections/admissions";
import { Mail, MapPin, Phone } from "lucide-react";
import { school } from "@/config/school";
import { SocialLinks } from "@/components/ui/social-links";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact & admission enquiries",
  description:
    "Contact Gurukul School, Tadipatri by phone or email. Find school directions, social media links and admission enquiry information.",
  alternates: { canonical: "/contact/" },
};
export default function ContactPage() {
  return (
    <>
      <Admissions />
      <section className={`section contact-section ${styles.section}`}>
        <div className={`container contact-info-grid ${styles.grid}`}>
          <article className={`contact-info ${styles.contactCard}`}>
            <MapPin size={25} />
            <h3>Find us in Tadipatri.</h3>
            <p>
              {school.address}
              <br />
              Follow our Maps pin for directions. School visits are by prior appointment.
            </p>
            <a
              href={school.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions
            </a>
          </article>
          <article className={`contact-info ${styles.contactCard}`}>
            <Phone size={25} />
            <h3>Give us a call.</h3>
            <p>
              Speak with the school team about admissions, school life or arranging a visit.
            </p>
            <div className={styles.linkGroup}>
              {[school.phone, school.secondaryPhone].map((phone) => (
                <a href={`tel:${phone.replace(/\s/g, "")}`} key={phone}>{phone}</a>
              ))}
            </div>
          </article>
          <article className={`contact-info ${styles.contactCard}`}>
            <Mail size={25} />
            <h3>Write to us.</h3>
            <p>
              Share your questions with us. We’ll help you find the right information and next steps.
            </p>
            <div className={styles.linkGroup}>
              {[school.email, school.secondaryEmail].map((email) => (
                <a href={`mailto:${email}`} key={email}>{email}</a>
              ))}
            </div>
          </article>
        </div>
        <div className={`container ${styles.followRow}`}>
          <div>
            <h3>Stay connected with Gurukul.</h3>
            <p>Follow our school news, learning moments and community updates.</p>
          </div>
          <SocialLinks />
        </div>
      </section>
    </>
  );
}
