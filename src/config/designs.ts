export const landingDesigns = [
  {
    slug: "heritage",
    number: "02",
    name: "Home 2",
    showInMenu: true,
    description:
      "Timeless navy, warm gold and a formal, photograph-led school identity.",
    palette: ["#142b49", "#d7ad66", "#f8f4eb"],
    mood: "CLASSIC & DISTINGUISHED",
    headline: "Strong roots. Limitless futures.",
    image: "/images/india-classroom.jpg",
  },
  {
    slug: "horizon",
    number: "03",
    name: "Horizon",
    showInMenu: false,
    description:
      "Bold typography, electric blue and fresh lime. Made for big ideas.",
    palette: ["#234fe9", "#d9f470", "#f5f5f0"],
    mood: "BOLD & CONTEMPORARY",
    headline: "Big ideas. Bright futures.",
    image: "/images/india-classroom.jpg",
  },
  {
    slug: "bloom",
    number: "04",
    name: "Home 4",
    showInMenu: false,
    description:
      "A joyful world of rounded shapes, soft colours and room to discover.",
    palette: ["#7946a8", "#f2a089", "#fff6de"],
    mood: "PLAYFUL & WELCOMING",
    headline: "Little steps. Wonderful journeys.",
    image: "/images/india-children.jpg",
  },
  {
    slug: "grove",
    number: "03",
    name: "Home 3",
    showInMenu: true,
    description:
      "Deep green, natural light and an immersive journey rooted in care.",
    palette: ["#123e35", "#cedda2", "#eae9df"],
    mood: "CALM & NATURE-LED",
    headline: "Learning with purpose. Growing with heart.",
    image: "/images/india-classroom.jpg",
  },
] as const;
export const landingMenuDesigns = landingDesigns.filter(
  (design) => design.showInMenu,
);
export type DesignSlug = (typeof landingDesigns)[number]["slug"];

export const indianSchoolImages = {
  children: {
    src: "/images/india-children.jpg",
    alt: "Indian schoolchildren in uniform smiling together in a classroom",
  },
  classroom: {
    src: "/images/india-classroom.jpg",
    alt: "Indian students learning together in a classroom in Chennai",
  },
  community: {
    src: "/images/india-community.jpg",
    alt: "A cheerful group of Indian schoolchildren gathered together",
  },
};

export const schoolStages = [
  {
    name: "Kindergarten",
    classes: "LKG & UKG",
    description:
      "Play, stories and first discoveries. A warm beginning to school life.",
    icon: "sprout",
  },
  {
    name: "Primary",
    classes: "Classes 1–5",
    description:
      "Strong foundations in language, numbers and the world around us.",
    icon: "book",
  },
  {
    name: "Middle school",
    classes: "Classes 6–8",
    description: "New questions, deeper connections and growing independence.",
    icon: "sparkles",
  },
  {
    name: "Secondary & senior",
    classes: "Classes 9–12",
    description:
      "Subject understanding, purposeful preparation and the next chapter.",
    icon: "compass",
  },
] as const;
