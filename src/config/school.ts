// All school-specific content lives here. This is a fictional demonstration school.
export const school = {
  name: "Gurukul School",
  shortName: "Gurukul",
  location: "Tadipatri, Andhra Pradesh",
  admissionsYear: "2027–2028",
  grades: "LKG – Class 12",
  tagline: "Rooted in care. Growing with curiosity.",
  isDemo: true,
  email: "contact@gurukulschool.info",
  secondaryEmail: "info@gurukulschool.info",
  phone: "+91 94409 00421",
  secondaryPhone: "+91 99632 08266",
  phoneHref: "tel:+919440900421",
  whatsappUrl: "https://wa.me/919440900421",
  address: "Tadipatri, Andhra Pradesh, India",
  mapsUrl: "https://maps.app.goo.gl/LfbRX3eYoYcGUWpK9",
  board: "Board affiliation to be confirmed",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://oakfield-school-bengaluru.uniglobehyat-4525.chatgpt.site",
  enquiryEndpoint:
    process.env.NEXT_PUBLIC_ADMISSIONS_ENDPOINT || "/api/admissions",
};

export const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100067344997063",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/gurukul_em_school_tadipatri?cnvx=cGw4bm1ybnptanYy",
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@gurukulschooltadipatri.3251?si=C_N-0wIEzzwodq95",
  },
  { label: "X", href: "https://x.com/GurukulSchool5" },
];

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Academics", href: "/academics/" },
  { label: "Admissions", href: "/admissions/" },
  { label: "Robotics & AI", href: "/robotics-ai/" },
  { label: "Careers", href: "/careers/" },
  { label: "Contact", href: "/contact/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "News & Events", href: "/events/" },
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
