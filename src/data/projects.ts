/**
 * The three practice projects shown in the Projects section of the landing
 * page. Keep this factual: describe what each project does, and claim no
 * users, clients or results.
 *
 * Links: put each project's live demo and GitHub repository URLs in `links`.
 * Until a URL is added, its button is shown on the card but is not clickable.
 */
export type ProjectId = "task-manager" | "expense-tracker" | "weather-dashboard";

export type Project = {
  id: ProjectId;
  /** Shown above the name on the card. */
  number: string;
  name: string;
  /** Short description on the card. */
  summary: string;
  /** Technologies, shown as tags on the card. */
  tags: string[];
  /** Full URLs (https://…). Leave a link empty until it is ready. */
  links: { live: string; github: string };
};

export const PROJECTS: Project[] = [
  {
    id: "task-manager",
    number: "01",
    name: "Personal Task Manager",
    summary:
      "Plan tasks with priorities, due dates, search and filters. Progress updates as you tick tasks off, and everything is saved in your browser.",
    tags: ["React", "TypeScript", "Tailwind CSS", "localStorage"],
    links: { live: "", github: "" },
  },
  {
    id: "expense-tracker",
    number: "02",
    name: "Expense Tracker",
    summary:
      "Record income and expenses by category and date. The balance, monthly summary and charts are calculated from your own entries.",
    tags: ["React", "TypeScript", "SVG charts", "Frankfurter API"],
    links: { live: "", github: "" },
  },
  {
    id: "weather-dashboard",
    number: "03",
    name: "Weather Dashboard",
    summary:
      "Search any city for live conditions, the next 24 hours and a 7-day forecast, with data from the Open-Meteo API.",
    tags: ["React", "TypeScript", "Open-Meteo API", "Fetch API"],
    links: { live: "", github: "" },
  },
];
