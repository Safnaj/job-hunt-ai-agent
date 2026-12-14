import { FunctionTool } from "@google/adk";
import { z } from "zod";

export const jobSearchQuerySchema = z.object({
  role: z.string().min(1).describe("Job role or internship title"),
  location: z
    .string()
    .min(1)
    .describe("City, state, country, or remote location"),
  skills: z
    .array(z.string().min(1))
    .default([])
    .describe("Relevant skills or technologies"),
});

export type JobSearchQueryInput = z.infer<typeof jobSearchQuerySchema>;

export interface JobSearchQueries {
  googleQuery: string;
  linkedinQuery: string;
}

export function buildJobSearchQueries(
  input: JobSearchQueryInput,
): JobSearchQueries {
  const role = input.role.trim();
  const location = input.location.trim();
  const skills = Array.from(
    new Set(input.skills.map((skill) => skill.trim()).filter(Boolean)),
  );
  const skillTerms = skills.length > 0 ? ` ${skills.join(" ")} ` : " ";

  return {
    googleQuery: `"${role}"${skillTerms}"${location}" ("apply" OR "careers" OR "internship" OR "entry-level")`,
    linkedinQuery: `site:linkedin.com/jobs "${role}"${skillTerms}"${location}" ("intern" OR "entry level" OR "entry-level")`,
  };
}

export const buildJobSearchQueriesTool = new FunctionTool({
  name: "build_job_search_queries",
  description:
    "Builds targeted Google and LinkedIn job search queries from a role, location, and skills list.",
  parameters: jobSearchQuerySchema,
  execute: (input) => buildJobSearchQueries(input),
});

export const build_job_search_queries = buildJobSearchQueriesTool;
