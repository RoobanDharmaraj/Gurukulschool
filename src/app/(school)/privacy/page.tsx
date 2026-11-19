import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Privacy & enquiry information",
  alternates: { canonical: "/privacy/" },
};
export default function PrivacyPage() {
  return (
    <>
      <PageHero
        breadcrumb="Privacy"
        label="YOUR INFORMATION, TREATED WITH CARE"
        title={
          <>
            A little clarity
            <br />
            about your <em>enquiry.</em>
          </>
        }
        text="This explains how the sample admission enquiry form is designed to work. A school-approved privacy policy and contact details are required before public launch."
      />
      <section className="section">
        <div className="container privacy-content">
          <h2>What the form asks for</h2>
          <p>
            The form asks for a parent or guardian’s name, email address, phone
            number, class of interest, enquiry type and an optional message.
            Please do not include medical information, identity documents or
            other sensitive information in the message.
          </p>
          <h2>What happens when you submit</h2>
          <p>
            Once email delivery is configured, your enquiry is sent through the
            configured email delivery provider to the school’s admissions inbox.
            The website only reports success after the provider has accepted the
            email. If delivery is not configured, the form displays an error and
            does not claim your enquiry was sent.
          </p>
          <h2>How the information is used</h2>
          <p>
            The intended use is to respond to your enquiry and discuss
            admissions or a requested visit. The consent checkbox does not
            subscribe you to a marketing list. This website has no advertising
            trackers or analytics integrations by default.
          </p>
          <h2>Storage and service providers</h2>
          <p>
            The website does not write enquiries to a database or browser
            storage. A configured email provider and the recipient’s email
            system may retain messages under their own policies. Hosting
            providers may keep operational request logs.
          </p>
          <h2>Before this becomes a real school website</h2>
          <p>
            The school must publish its approved privacy policy, enquiry
            contact, retention period and a clear process for questions or
            deletion requests. The fictional name and illustrative photographs
            should be replaced or approved, and all published school details
            verified.
          </p>
        </div>
      </section>
    </>
  );
}
