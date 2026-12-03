import Link from "next/link";
import { AdmissionForm } from "@/components/forms/admission-form";
import { ArrowUpRight, Leaf, MapPin } from "@/components/ui/icon";

export function Admissions({
  detailsHref = "/admissions/",
}: {
  detailsHref?: string;
}) {
  return (
    <section className="section admissions-section" id="admissions">
      <div className="container admissions-layout">
        <div className="admissions-copy">
          <span className="eyebrow">
            <span className="small-star">✳</span>COME GROW WITH US
          </span>
          <h2>
            Great beginnings
            <br />
            start with a<br />
            <em>hello.</em>
            <svg
              className="hello-scribble"
              viewBox="0 0 200 30"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 18C46 3 125 0 196 9M19 27c49-12 115-13 164-11"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </h2>
          <p>
            Every child brings something wonderful.
            <br />
            We’d love to discover what makes yours, them.
          </p>
          <div className="admissions-details">
            <span>
              <Leaf size={18} /> A learning journey from LKG to Class 12
            </span>
            <span>
              <MapPin size={18} /> Rooted in Tadipatri
            </span>
          </div>
          <Link href={detailsHref} className="text-link">
            How admissions work <ArrowUpRight size={17} />
          </Link>
          <p className="admissions-note">
            Come with your questions.
            <br />
            We’ll help you find your next step.
          </p>
        </div>
        <AdmissionForm />
      </div>
    </section>
  );
}
