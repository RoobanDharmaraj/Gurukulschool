import knowledge from "../data/school-chatbot.json";

export type SchoolFaq = (typeof knowledge.faqs)[number];

// Ignore conversational filler, but keep topic words and class numbers.
const stopWords = new Set(
  "a an the is are am was were be been being do does did can could would should will i we you your yours my our us me it its for to of in on at by with and or about please tell know want need some any what which how school oakfield child children student students offer offered provide provided available detail details information much there have has get regarding like learn learning".split(
    " ",
  ),
);

const aliases: Record<string, string> = {
  admissions: "admission",
  fees: "fee",
  classes: "class",
  grades: "class",
  grade: "class",
  standards: "class",
  standard: "class",
  subjects: "subject",
  events: "event",
  notices: "notice",
  photos: "photo",
  pictures: "photo",
  languages: "language",
  activities: "activity",
  timings: "timing",
  hours: "hour",
  documents: "document",
  seats: "seat",
  exams: "exam",
  examinations: "exam",
  examination: "exam",
  tests: "test",
  acdomic: "academic",
  acadmic: "academic",
  academics: "academic",
  curriculam: "curriculum",
  curriculum: "curriculum",
  bangalore: "bengaluru",
  applying: "apply",
  admission: "admission",
  enquiries: "enquiry",
};

function tokens(text: string) {
  return [
    ...new Set(
      text
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[’']/g, "")
        .replace(/[^a-z0-9]+/g, " ")
        .trim()
        .split(/\s+/)
        .filter((word) => word && !stopWords.has(word))
        .map((word) => aliases[word] ?? word),
    ),
  ];
}

const indexedFaqs = knowledge.faqs.map((faq) => ({
  faq,
  phrases: [faq.question, ...faq.phrases]
    .map(tokens)
    .filter((words) => words.length),
}));

const stageIds = new Set([
  "classes",
  "early-years",
  "primary",
  "middle",
  "senior",
]);
const stageWords = new Set([
  "lkg",
  "ukg",
  "kindergarten",
  "primary",
  "middle",
  "senior",
  "secondary",
]);

export function matchSchoolQuestion(question: string): SchoolFaq | null {
  const query = tokens(question.slice(0, 300));
  if (!query.length) return null;
  // In “fees for Class 5”, Class 5 is context, not the subject of the question.
  const hasClassNumber =
    query.includes("class") && query.some((word) => /^\d+$/.test(word));
  const topic = query.filter(
    (word) =>
      !stageWords.has(word) &&
      !(hasClassNumber && (word === "class" || /^\d+$/.test(word))),
  );

  const ranked = indexedFaqs
    .map(({ faq, phrases }) => {
      const words = !stageIds.has(faq.id) && topic.length ? topic : query;
      const score = Math.max(
        ...phrases.map((phrase) => {
          const shared = phrase.filter((word) => words.includes(word)).length;
          const coverage = shared / words.length;
          // A lone school keyword inside a mostly unrelated question is not a match.
          if (coverage < 0.5) return 0;
          return (2 * shared) / (words.length + phrase.length);
        }),
      );
      return { faq, score };
    })
    .sort((a, b) => b.score - a.score);

  const [best, runnerUp] = ranked;
  // Close competing topics need clarification rather than an arbitrary answer.
  if (
    !best ||
    best.score < 0.62 ||
    (runnerUp && best.score - runnerUp.score < 0.08)
  )
    return null;
  return best.faq;
}
