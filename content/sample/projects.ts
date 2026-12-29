// Invented projects. PAL's real programs are never given sample progress or spending.
import { members } from "./members";
import type { IsoDate } from "./format";

export type ProjectStatus = "On track" | "Needs attention" | "Completed";
export type Project = {
  name: string;
  subject: string;
  status: ProjectStatus;
  progress: number;
  budget: number;
  spent: number;
  next: string;
  date: IsoDate;
  lead: string;
  done: readonly string[];
};

export const projects: readonly Project[] = [
  {
    name: "Sample Project A", subject: "Caregiver outreach in markets", status: "On track", progress: 68,
    budget: 4200, spent: 2730, next: "Visit two more markets", date: "2027-01-29", lead: members[3]!.name,
    done: ["Outreach team trained", "First four market visits completed"],
  },
  {
    name: "Sample Project B", subject: "Training community health workers", status: "On track", progress: 45,
    budget: 6500, spent: 2580, next: "Train the second group", date: "2027-02-26", lead: members[10]!.name,
    done: ["Training guide drafted", "First group of workers trained"],
  },
  {
    name: "Sample Project C", subject: "Health leaflets for families", status: "Needs attention", progress: 30,
    budget: 1800, spent: 1260, next: "Agree the final print quote", date: "2027-01-15", lead: members[17]!.name,
    done: ["Leaflet topics agreed"],
  },
  {
    name: "Sample Project D", subject: "School health talks", status: "Completed", progress: 100,
    budget: 2400, spent: 2315, next: "None, the project is closed", date: "2026-11-27", lead: members[25]!.name,
    done: ["Six school talks held", "Final report filed"],
  },
];
