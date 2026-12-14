import { GoogleSearchTool, LlmAgent } from "@google/adk";
import { buildJobSearchQueriesTool } from "../tools/query-builder.js";

export const googleJobsAgent = new LlmAgent({
  name: "google_jobs_agent",
  model: "gemini-3.5-flash-lite",
  description:
    "Searches Google for current internship and entry-level openings.",
  instruction: `You find up to 5 current internship or entry-level job openings.

First use build_job_search_queries with the user's requested role, location, and skills.
Then use Google Search to find relevant company career pages and job boards.
Prefer recent openings and verify that each result includes a usable application or job URL.

Return only a concise markdown list. Save it to the output state as google_openings.
Each opening must use this format:
- Title: <title>
  Company: <company>
  Location: <location>
  Key Stack: <technologies or skills>
  URL: <direct URL>

Do not invent openings or URLs. If fewer than 5 reliable openings exist, return fewer.`,
  tools: [
    buildJobSearchQueriesTool,
    new GoogleSearchTool({ bypassMultiToolsLimit: true }),
  ],
  outputKey: "google_openings",
});
