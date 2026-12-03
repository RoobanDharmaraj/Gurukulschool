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
    title: "Activity-Based Learning",
    description:
      "Hands-on activities and projects make complex ideas easier to grasp and help students build a deeper understanding.",
    icon: "activities",
  },
  {
    title: "Discipline & Behaviour",
    description:
      "Clear expectations help students practise respect, build character and develop strong values alongside their academic work.",
    icon: "discipline",
  },
  {
    title: "Communication Skills",
    description:
      "The SPARK Program builds confidence from the early years through speech activities, project presentations and public speaking.",
    icon: "communication",
  },
  {
    title: "Robotics & AI (Classes 1–10)",
    description:
      "Students become active creators and innovators by designing and building with technology.",
    icon: "robotics",
  },
  {
    title: "IIT Parallel Program",
    description:
      "Students in Classes 6–10 follow the state syllabus and prepare for IIT entrance exams within the school programme.",
    icon: "iit",
  },
  {
    title: "Cambridge Curriculum & Olympiads (Nursery–Grade 5)",
    description:
      "The Cambridge curriculum focuses on understanding concepts, thinking analytically and applying what students learn to real-world situations.",
    icon: "cambridge",
  },
  {
    title: "Small Class Sizes (20 per class)",
    description:
      "Small classes give every child personal attention, guidance and care.",
    icon: "classSize",
  },
  {
    title: "Sports",
    description:
      "Sports build physical fitness, focus and teamwork while supporting students’ holistic development.",
    icon: "sports",
  },
  {
    title: "TARANGA Weekly Activities",
    description:
      "Colour days, festivals and themed days give students a chance to learn beyond textbooks every week.",
    icon: "taranga",
  },
] as const;

export const schoolAnnouncements = [
  "20 students per class",
  "Cambridge curriculum (Nursery–Grade 5)",
  "Olympiad exams",
  "English (LSRW Skills)",
  "Robotics & AI",
  "IIT/NEET Foundation",
  "Core values & discipline",
  "Life skills",
  "Sports",
  "Extracurricular and co-curricular activities",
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
