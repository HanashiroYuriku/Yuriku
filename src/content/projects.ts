/**
 * The project cards. Their content is projects.json, a copy of the list in the GitHub profile
 * repository (HanashiroYuriku/HanashiroYuriku), which the profile README and
 * dionisius.seleniasync.com show too. Edit it there, not here;
 * .github/workflows/sync-projects.yml refreshes the copy.
 */
import type { Project } from "@/types/content";
import shared from "./projects.json";

const month = (project: Project) => Date.parse(`1 ${project.date}`);

/** Newest first; projects of the same month keep the order of the list. */
export const projects: Project[] = shared
  .map((p) => ({
    id: p.id,
    title: p.name,
    subtitle: p.subtitle,
    category: "Yuriku's Project",
    summary: p.description,
    date: p.date,
    status: p.status,
    tags: p.stack,
    features: p.features,
    license: p.license,
    links: p.url ? [{ label: "Repository", href: p.url }] : undefined,
  }))
  .toSorted((a, b) => month(b) - month(a));
