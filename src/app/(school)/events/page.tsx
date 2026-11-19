import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { UpdatesBoard } from "@/components/sections/updates-board";

export const metadata: Metadata = {
  title: "Events & Notices",
  description:
    "Explore Oakfield School’s sample events and notice board, with community activities, academic updates and information for families in Bengaluru.",
  alternates: { canonical: "/events/" },
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Events & Notices"
        label="CONNECTED AS A COMMUNITY"
        title={
          <>
            A calendar of curiosity.
            <br />
            <em>A community in the know.</em>
          </>
        }
        text="Moments to look forward to and information to keep close. Explore our school events and the latest notes for families."
      />
      <UpdatesBoard />
    </>
  );
}
