export const galleryCategories = [
  "All",
  "Learning",
  "Creativity",
  "Community",
] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export const schoolPhotos = [
  {
    src: "/images/india-classroom.jpg",
    title: "A space for big ideas",
    label: "LEARN & DISCOVER",
    category: "Learning",
    alt: "Indian schoolchildren learning together in a classroom",
  },
  {
    src: "/images/creative.jpg",
    title: "A little colour. A lot of possibility.",
    label: "CREATE & EXPRESS",
    category: "Creativity",
    alt: "Colourful art materials for creative expression",
  },
  {
    src: "/images/india-community.jpg",
    title: "A place to grow together",
    label: "FRIENDSHIP & BELONGING",
    category: "Community",
    alt: "Indian schoolchildren smiling together during a school gathering",
  },
  {
    src: "/images/library.jpg",
    title: "Some adventures begin with a page",
    label: "READ & IMAGINE",
    category: "Learning",
    alt: "Library shelves filled with books and stories",
  },
  {
    src: "/images/early-years.jpg",
    title: "Small hands. Wonderful discoveries.",
    label: "PLAY & EXPLORE",
    category: "Creativity",
    alt: "Colourful learning materials for early-years discovery",
  },
  {
    src: "/images/india-children.jpg",
    title: "Every smile has a story",
    label: "CONNECT & BELONG",
    category: "Community",
    alt: "Indian children in school uniform smiling together",
  },
] satisfies Array<{
  src: string;
  title: string;
  label: string;
  category: GalleryCategory;
  alt: string;
}>;

export type SchoolPhoto = (typeof schoolPhotos)[number];
