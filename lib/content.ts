// Loads the page content extracted from the original site (see scripts/extract-*.mjs).
// Everything is read at build time; the output is static HTML.
import fs from "node:fs";
import path from "node:path";
import type { BranchPage, CoursePage, ServicePage } from "./types";
import { applyComingSoon } from "./comingSoon";
import { BRANCHES, getBranch, type BranchKey } from "./site";

const ROOT = path.join(process.cwd(), "content");

export function readJson<T>(rel: string): T {
  return JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8")) as T;
}

const files = (dir: string) => fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith(".json"));

export function getCourses(section: "courses" | "languages"): CoursePage[] {
  return files("courses")
    .filter((f) => f.startsWith(`${section}--`))
    .map((f) => readJson<CoursePage>(`courses/${f}`));
}

export function getCourse(section: "courses" | "languages", slug: string): CoursePage | undefined {
  return getCourses(section).find((c) => c.slug === slug);
}

export function getBranchPages(key: BranchKey): BranchPage[] {
  const { city, comingSoon } = getBranch(key);
  return files(key).map((f) => {
    const page = readJson<BranchPage>(`${key}/${f}`);
    return comingSoon ? applyComingSoon(page, city) : page;
  });
}

/** Finds a branch course page (and its branch) by its root-level slug. */
export function findBranchPage(slug: string) {
  for (const branch of BRANCHES) {
    const page = getBranchPages(branch.key).find((p) => p.slug === slug);
    if (page) return { branch, page };
  }
  return undefined;
}

export function getServices(): ServicePage[] {
  return files("services").map((f) => readJson<ServicePage>(`services/${f}`));
}

export function getService(slug: string): ServicePage | undefined {
  return getServices().find((s) => s.slug === slug);
}
