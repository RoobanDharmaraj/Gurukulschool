import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { GalleryExplorer } from "@/components/sections/gallery-explorer";

export const metadata: Metadata = {
  title: "School Gallery",
  description:
    "Browse an illustrative photo gallery of learning, creativity and community at Oakfield School, Bengaluru, from early years to Class 12.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        breadcrumb="Gallery"
        label="LITTLE MOMENTS. LASTING MEMORIES."
        title={
          <>
            A glimpse of the days
            <br />
            <em>that help us grow.</em>
          </>
        }
        text="Questions shared, ideas discovered and friendships taking shape. Explore an illustrative collection of learning, creativity and community."
      />
      <GalleryExplorer />
    </>
  );
}
