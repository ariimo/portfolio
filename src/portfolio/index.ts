// The Portfolio section: its labels and the list of projects.
// Each project has its own file in ./projects. To add one, write the file and
// list it in `projects` below, in the order it should appear in the grid.

import {edgeMoeRuntime} from "./projects/edge-moe-runtime";
import {formProcessingPlatform} from "./projects/form-processing-platform";
import {gmailSmartPilot} from "./projects/gmail-smart-pilot";
import {locus} from "./projects/locus";
import {mora} from "./projects/mora";
import {wouldYouIn} from "./projects/would-you-in";
import type {Project} from "./types";

export type * from "./types";

const projects: Project[] = [formProcessingPlatform, gmailSmartPilot, locus, wouldYouIn, mora];

// The second page (/nw), strongest backend work
// first. MoRA is left out.
const nwProjects: Project[] = [locus, formProcessingPlatform, wouldYouIn, gmailSmartPilot];

// The third page (/nws), for the search and content understanding team:
// search first, then the LLM pipeline, the inference runtime research (evaluation
// and paper-driven design), and the earlier projects. MoRA is left out.
const nwsProjects: Project[] = [locus, formProcessingPlatform, edgeMoeRuntime, gmailSmartPilot, wouldYouIn];

export const portfolio = {
  title: "PORTFOLIO",
  filters: [
    {label: "ALL", value: "all"},
    {label: "WORK", value: "work"},
    {label: "PROJECTS", value: "project"},
  ] as const,
  // Small label shown on each project.
  categoryLabels: {work: "WORK", project: "PROJECT"},
  // Hint shown on hover, under the description.
  detailsLabel: "VIEW DETAILS",
  projects,
  nwProjects,
  nwsProjects,
  footnote: "And many more to come!",
};
