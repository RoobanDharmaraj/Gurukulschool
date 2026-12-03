type SchoolLeader = {
  id: string;
  name: string;
  initials: string;
  qualification: string;
  designation: string;
  portrait: "sage-gold" | "navy-gold";
  photo?: string;
};

export const schoolLeadership: readonly SchoolLeader[] = [
  {
    id: "founder-chairman",
    name: "G. Trilochana Reddy",
    initials: "GTR",
    qualification: "M.Tech",
    designation: "Founder & Chairman",
    portrait: "sage-gold",
  },
  {
    id: "co-founder-correspondent",
    name: "P Satish Kumar Reddy",
    initials: "PSKR",
    qualification: "M.Tech",
    designation: "Co-Founder & Correspondent",
    portrait: "navy-gold",
  },
  {
    id: "co-founder-accounts-manager",
    name: "T. Vivekananda Reddy",
    initials: "TVR",
    qualification: "MBA",
    designation: "Co-Founder & Accounts Manager",
    portrait: "sage-gold",
  },
];
