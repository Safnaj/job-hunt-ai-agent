import { GoogleSearchTool, LlmAgent } from "@google/adk";
import { buildJobSearchQueriesTool } from "../tools/query-builder.js";

export const linkedinJobsAgent = new LlmAgent({
  name: "linkedin_jobs_agent",
  model: "gemini-3.5-flash-lite",
  description:
    "Searches LinkedIn job listings for internships and entry-level roles.",
  instruction: `You find up to 5 current internship or entry-level openings on LinkedIn.

First use build_job_search_queries with the user's requested role, location, and skills.
Search specifically for LinkedIn listings using site:linkedin.com/jobs and the supplied X-ray query.
Prefer direct linkedin.com/jobs URLs and recent postings.

Return only a concise markdown list. Save it to the output state as linkedin_openings.
Each opening must use this format:
- Title: <title>
  Company: <company>
  Location: <location>
  LinkedIn URL: <direct LinkedIn URL>

Do not invent openings or URLs. If fewer than 5 reliable openings exist, return fewer.`,
  tools: [
    buildJobSearchQueriesTool,
    new GoogleSearchTool({ bypassMultiToolsLimit: true }),
  ],
  outputKey: "linkedin_openings",
});
