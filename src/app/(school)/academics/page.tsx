import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { ArrowUpRight, Check } from "@/components/ui/icon";
import { programmes } from "@/config/school";
import { Admissions } from "@/components/sections/admissions";

export const metadata: Metadata = {
  title: "Learning from LKG to Class 12",
  description:
    "Explore the early years, primary, middle and senior school learning stages at Oakfield School, Bengaluru.",
  alternates: { canonical: "/academics/" },
};
export default function AcademicsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Learning"
        label="GROWING, ONE DISCOVERY AT A TIME"
        title={
          <>
            Different stages.
            <br />
            The same sense of <em>wonder.</em>
          </>
        }
        text="From playful early discoveries to purposeful senior study, every stage builds on the last. Our proposed learning approach grows alongside each child."
      />
      <section className="section">
        <div className="container stage-list">
          {programmes.map((programme) => (
            <article className="stage-row" id={programme.id} key={programme.id}>
              <div className="stage-photo">
                <Image
                  src={programme.image}
                  alt={programme.alt}
                  fill
                  sizes="(max-width: 520px) 100vw, 50vw"
                />
              </div>
              <div className="stage-copy">
                <span className="eyebrow">
                  {programme.label.toUpperCase()} ·{" "}
                  {programme.grades.toUpperCase()}
                </span>
                <h2>{programme.title}</h2>
                <p>{programme.description}</p>
                <ul>
                  {programme.skills.map((skill) => (
                    <li key={skill}>
                      <Check />
                      {skill}
                    </li>
                  ))}
                </ul>
                <Link href="/contact/#enquiry" className="text-link">
                  Enquire about {programme.label.toLowerCase()}
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
          <div className="detail-note">
            <strong>A note on curriculum</strong>
            <br />
            LKG–Class 12 describes the classes offered, rather than a board or
            curriculum affiliation. Board affiliation, senior-school streams,
            language choices and subject availability require confirmation
            before this sample goes live as a real school website.
          </div>
        </div>
      </section>
      <Admissions />
    </>
  );
}
