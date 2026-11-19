type SchoolStatistic = {
  id: string;
  label: string;
  value: number | null;
  suffix: "+" | "%";
};

// Replace null only when the school's actual figures are supplied.
export const schoolStatistics: SchoolStatistic[] = [
  { id: "students", label: "Students enrolled", value: null, suffix: "+" },
  { id: "teachers", label: "Expert teachers", value: null, suffix: "+" },
  { id: "experience", label: "Years of trust", value: null, suffix: "+" },
  { id: "results", label: "Board pass rate", value: null, suffix: "%" },
];
