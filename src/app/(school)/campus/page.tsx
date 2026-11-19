import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Gallery } from "@/components/sections/gallery";
import { Admissions } from "@/components/sections/admissions";
import { SchoolDay } from "@/components/sections/school-day";

export const metadata: Metadata = {
  title: "Life at Oakfield",
  description:
    "Discover a vision for school life at Oakfield, Bengaluru: learning, creativity, books and outdoor exploration.",
  alternates: { canonical: "/campus/" },
};
export default function CampusPage() {
  return (
    <>
      <PageHero
        breadcrumb="Life at Oakfield"
        label="A DAY FULL OF POSSIBILITY"
        title={
          <>
            Room to discover.
            <br />
            Space to <em>be yourself.</em>
          </>
        }
        text="A rich school experience reaches beyond lessons. It includes the story that sparks an idea, the game that builds a friendship and the project that becomes a personal discovery."
      />
      <Gallery />
      <SchoolDay />
      <Admissions />
    </>
  );
}
