import { school } from "@/config/school";

export const schoolIntroduction = {
  eyebrow: "ABOUT OUR SCHOOL",
  title: "Rooted in values. Ready for tomorrow.",
  paragraphs: [
    "A school is more than the lessons on a timetable. It is where a child finds their voice, learns to care for others and begins to see what they could become.",
    `Here in ${school.location}, our vision brings Indian values and an enquiring approach to learning together. From the first day of LKG to the next step after Class 12, we make room for knowledge, character, creativity and a growing sense of purpose.`,
  ],
  highlights: [
    {
      value: "Cambridge",
      label: "Curriculum",
      description:
        "An enquiry-led approach that encourages curiosity, understanding and confident learning.",
    },
    {
      value: "Nursery–5",
      label: "Early years & primary",
      description:
        "A caring learning journey from Nursery through Grade 5, building strong foundations at every step.",
    },
    {
      value: "Olympiad",
      label: "Exams",
      description:
        "Academic challenges that encourage problem-solving, critical thinking and a love of learning.",
    },
  ],
};

export const schoolPurpose = [
  {
    number: "01",
    title: "Our vision",
    description:
      "Young people who think independently, act with integrity and carry a sense of responsibility into the world. Confident in who they are, and curious about what comes next.",
    detail: "Knowledge with character. Confidence with kindness.",
    icon: "vision",
  },
  {
    number: "02",
    title: "Our mission",
    description:
      "To build strong foundations through thoughtful teaching, active discovery and a close partnership with families. To help every child connect what they learn with how they live.",
    detail: "A strong beginning. A thoughtful way forward.",
    icon: "mission",
  },
];

export const whyChooseUs = [
  {
    title: "Cambridge foundations",
    description:
      "An enquiry-led curriculum from Nursery to Grade 5 that nurtures curiosity, understanding and confident learning.",
    icon: "curriculum",
  },
  {
    title: "Olympiad opportunities",
    description:
      "Olympiad exams encourage children to stretch their thinking, solve problems and enjoy an academic challenge.",
    icon: "olympiad",
  },
  {
    title: "Learning by doing",
    description:
      "Stories, creative projects and hands-on discovery help children connect classroom ideas with the world around them.",
    icon: "discovery",
  },
  {
    title: "Character & confidence",
    description:
      "Kindness, respect and responsibility are part of everyday learning, helping children grow in confidence and care for others.",
    icon: "character",
  },
  {
    title: "Room to be themselves",
    description:
      "Art, movement and imagination make space for individual interests, creative expression and a growing sense of independence.",
    icon: "creativity",
  },
  {
    title: "Families as partners",
    description:
      "Open conversations and a close partnership with parents help us understand each child and support their next steps together.",
    icon: "families",
  },
] as const;

export const schoolAnnouncements = [
  "Cambridge curriculum: Nursery to Grade 5",
  "Olympiad exams",
  ...whyChooseUs.slice(2).map(({ title }) => title),
];

export const familyConversations = [
  {
    number: "01",
    title: "Tell us about your child.",
    description:
      "Share the class you are considering, your child’s interests and what you hope to find in a school. A good conversation starts with listening.",
  },
  {
    number: "02",
    title: "Ask the practical questions.",
    description:
      "Request the current fee schedule, language and subject options, school-day arrangements and admission requirements directly from the team.",
  },
  {
    number: "03",
    title: "Take the next step together.",
    description:
      "Request a school visit, understand the application process and find out which documents are needed. Visits and places are subject to confirmation.",
  },
];
