import { school } from "./school";

type PageCtaContent = {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  action: string;
  href?: string;
  anchor?: string;
};

export const pageCtaContent: Record<string, PageCtaContent> = {
  "/": {
    badge: "Admissions enquiries welcome",
    title: "Give your child",
    highlight: "a world of possibility.",
    description:
      "A thoughtful education begins with the right conversation. Discover Gurukul, explore the learning journey and find the next step for your child.",
    action: "Enquire about admissions",
    anchor: "admissions",
  },
  "/about": {
    badge: "Home and school. One team.",
    title: "Discover the people",
    highlight: "behind the learning.",
    description:
      "Come with your questions and share what matters to your family. Meet the school team and explore what belonging at Gurukul could mean for your child.",
    action: "Plan a school visit",
  },
  "/academics": {
    badge: "A learning journey with purpose",
    title: "Strong foundations.",
    highlight: "New possibilities.",
    description:
      "Talk to our team about the learning journey, subject choices and the right next step for your child’s class. Let’s help their curiosity grow.",
    action: "Ask about academics",
  },
  "/robotics-ai": {
    badge: "Build. Code. Discover.",
    title: "Give curious minds",
    highlight: "space to create.",
    description:
      "From a first moving robot to thoughtful AI projects, discovery starts with trying. Ask about our learning pathway, suitable age groups and current programme availability.",
    action: "Enquire about Robotics & AI",
    anchor: "admissions",
  },
  "/admissions": {
    badge: "Your child’s next chapter",
    title: "A wonderful beginning",
    highlight: "starts with a hello.",
    description:
      "Ready to take the next step? Share the class you’re exploring and our team can guide you through availability, application requirements and arranging a school visit.",
    action: "Start an admission enquiry",
    href: "#enquiry",
  },
  "/careers": {
    badge: "Make a difference at Gurukul",
    title: "Bring your passion.",
    highlight: "Inspire young minds.",
    description:
      "Interested in teaching or supporting school life? Get in touch about current opportunities, eligibility and how to share your experience with our team.",
    action: "Enquire about careers",
    href: `mailto:${school.secondaryEmail}?subject=Career%20enquiry`,
  },
  "/gallery": {
    badge: "Take the next step beyond the gallery",
    title: "Picture their journey.",
    highlight: "Explore it together.",
    description:
      "A photograph is only the beginning of a conversation. Ask about school life, share your child’s interests and arrange a visit to discover more.",
    action: "Arrange a school visit",
  },
  "/events": {
    badge: "Connected as a community",
    title: "Be part of the moments",
    highlight: "that bring us together.",
    description:
      "Have a question about school news, an upcoming activity or joining the Gurukul community? Our team can help with current details and your next steps.",
    action: "Connect with the school",
    href: "/contact/",
  },
  "/campus": {
    badge: "Come and get to know us",
    title: "A place to learn.",
    highlight: "Room to belong.",
    description:
      "Explore what a school day could look like for your child. Talk to our team about school life, ask your questions and plan a visit at a convenient time.",
    action: "Request a campus visit",
  },
  "/privacy": {
    badge: "Your information matters",
    title: "Your questions deserve",
    highlight: "clear answers.",
    description:
      "Need clarity about an enquiry or the information you share with us? Contact the school team to discuss your questions and the next steps.",
    action: "Ask about privacy",
    href: `mailto:${school.email}?subject=Privacy%20enquiry`,
  },
  "/designs/heritage": {
    badge: "Strong roots. Thoughtful beginnings.",
    title: "Learning with purpose.",
    highlight: "Growing with character.",
    description:
      "Discover an education shaped by curiosity, care and a sense of belonging. Start a conversation about your child’s next chapter at Gurukul.",
    action: "Start a conversation",
    anchor: "admissions",
  },
  "/designs/horizon": {
    badge: "Big ideas begin with a question",
    title: "A curious mind today.",
    highlight: "A confident future ahead.",
    description:
      "Help your child explore their interests and find a meaningful learning pathway. Ask our team about classes, school life and taking the next step.",
    action: "Find their learning pathway",
    anchor: "admissions",
  },
  "/designs/bloom": {
    badge: "A little hello. A lovely beginning.",
    title: "Big smiles. Bright starts.",
    highlight: "Wonderful possibilities.",
    description:
      "Every child brings their own questions, talents and imagination. Let’s talk about a caring start to their learning journey and the class that’s right for them.",
    action: "Explore admission options",
    anchor: "admissions",
  },
  "/designs/grove": {
    badge: "Rooted in care. Growing together.",
    title: "Nurture their curiosity.",
    highlight: "Watch possibility grow.",
    description:
      "Choosing a school is a shared journey. Tell us what matters to your family and discover how your child could find their place at Gurukul.",
    action: "Plan their next chapter",
    anchor: "admissions",
  },
};
