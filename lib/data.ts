import { cache } from "react";
import { db, databaseConfigured } from "./db";
import { defaultExperience, defaultSettings, sampleProjects } from "./defaults";
import type { PortfolioData, Project, StoredSettings } from "./types";
export const getPortfolio = cache(async (): Promise<PortfolioData> => {
  if (!databaseConfigured())
    return {
      settings: defaultSettings,
      experience: defaultExperience,
      projects: sampleProjects,
      demo: true,
    };
  const database = await db();
  const [settings, projects] = await Promise.all([
    database
      .collection<StoredSettings>("settings")
      .findOne(
        { key: "site" },
        { projection: { _id: 0, key: 0, experienceRevision: 0 } },
      ),
    database
      .collection<Project>("projects")
      .find({ published: true }, { projection: { _id: 0 } })
      .sort({ order: 1 })
      .toArray(),
  ]);
  const { experience = defaultExperience, ...profile } = settings ?? {};
  return {
    settings: { ...defaultSettings, ...profile },
    experience,
    projects,
    demo: false,
  };
});
