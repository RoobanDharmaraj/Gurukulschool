// All school-specific content lives here. This is a fictional demonstration school.
export const school = {
  name: "Oakfield School",
  shortName: "Oakfield",
  location: "Bengaluru, Karnataka",
  grades: "LKG – Class 12",
  tagline: "Rooted in care. Growing with curiosity.",
  isDemo: true,
  email: "", // Add the school's verified public contact email.
  phone: "", // Add the school's verified public phone number.
  address: "Bengaluru, Karnataka, India",
  board: "Board affiliation to be confirmed",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://oakfield-school-bengaluru.uniglobehyat-4525.chatgpt.site",
  enquiryEndpoint:
    process.env.NEXT_PUBLIC_ADMISSIONS_ENDPOINT || "/api/admissions",
};

export const navigation = [
  { label: "Our school", href: "/about/" },
  { label: "Learning", href: "/academics/" },
  { label: "Life at Oakfield", href: "/campus/" },
  { label: "Admissions", href: "/admissions/" },
  { label: "Events & Notices", href: "/events/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Contact", href: "/contact/" },
];

export const programmes = [
  {
    id: "early-years",
    title: "Little beginnings.\nBig discoveries.",
    label: "Early years",
    grades: "LKG & UKG",
    ages: "A foundation for a lifetime",
    image: "/images/early-years.jpg",
    alt: "Colourful learning materials in a creative early-years learning space",
    description:
      "A gentle introduction to the joy of learning. Stories, play, music and hands-on discovery help children find their voice and feel at home in the classroom.",
    skills: [
      "Learning through purposeful play",
      "Language, numbers & everyday discovery",
      "Confidence, friendships & independence",
    ],
  },
  {
    id: "primary",
    title: "Small questions.\nWonderful possibilities.",
    label: "Primary school",
    grades: "Classes 1–5",
    ages: "Building confident foundations",
    image: "/images/india-classroom.jpg",
    alt: "Indian pupils studying together in a classroom",
    description:
      "A world of questions, connections and new skills. Children build strong foundations in languages, mathematics and science while making room for art, movement and imagination.",
    skills: [
      "Strong literacy & numeracy foundations",
      "Projects that connect ideas to everyday life",
      "Creative expression & collaborative learning",
    ],
  },
  {
    id: "middle",
    title: "Find your interests.\nFollow your questions.",
    label: "Middle school",
    grades: "Classes 6–8",
    ages: "A growing sense of possibility",
    image: "/images/library.jpg",
    alt: "Books and reading spaces that encourage independent discovery",
    description:
      "Growing minds need room to explore. Subject learning, creative projects and teamwork encourage students to think independently, discover their interests and take ownership of their progress.",
    skills: [
      "Inquiry across languages, science & maths",
      "Critical thinking & communication",
      "Clubs, creativity & personal responsibility",
    ],
  },
  {
    id: "senior",
    title: "A sense of purpose.\nA world ahead.",
    label: "Senior school",
    grades: "Classes 9–12",
    ages: "Preparing for the next chapter",
    image: "/images/india-community.jpg",
    alt: "Indian schoolchildren gathered together at school",
    description:
      "Focused learning with space for individual aspirations. Students deepen subject knowledge, practise independent study and prepare thoughtfully for the opportunities beyond school.",
    skills: [
      "Subject depth & academic preparation",
      "Study skills & individual guidance",
      "Future pathways & informed choices",
    ],
  },
];

export const faqs = [
  {
    question: "Which classes can I enquire about?",
    answer:
      "You can submit an admission enquiry for LKG, UKG and Classes 1–12. Class availability, entry requirements and the admission schedule must be confirmed directly with the school.",
  },
  {
    question: "How do we begin the admission process?",
    answer:
      "Start with the enquiry form and tell us which class you are interested in. The admissions team can then explain availability, share the application requirements and help arrange a visit.",
  },
  {
    question: "Can we visit the school before applying?",
    answer:
      "Yes—select “Campus visit” in the enquiry form to request a visit. Visits are by prior confirmation; submitting an enquiry does not reserve an appointment.",
  },
  {
    question: "Where can I find the fees and board details?",
    answer:
      "Please request the current fee schedule, board affiliation and subject options from the admissions team. This sample website does not publish unverified fees or affiliation claims.",
  },
];
