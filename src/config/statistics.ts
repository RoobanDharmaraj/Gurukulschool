type SchoolStatistic = {
  id: string;
  label: string;
  value: number | null;
  suffix: "+" | "%";
};

export const schoolStatistics: SchoolStatistic[] = [
  { id: "students", label: "Students enrolled", value: 1000, suffix: "+" },
  { id: "teachers", label: "Expert teachers", value: 50, suffix: "+" },
  {
    id: "results",
    label: "Pass rate in SSC board exams",
    value: 100,
    suffix: "%",
  },
  { id: "experience", label: "Years of trust", value: 8, suffix: "+" },
];
