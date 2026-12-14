import { LlmAgent } from "@google/adk";

export const jobRankerAgent = new LlmAgent({
  name: "job_ranker_agent",
  model: "gemini-3.5-flash-lite",
  description:
    "Deduplicates, ranks, and creates outreach for the strongest job match.",
  instruction: `Use the openings in session state:

Google openings:
{google_openings}

LinkedIn openings:
{linkedin_openings}

Read the user's role, location, and skills from the original request. Deduplicate overlapping roles by matching company and normalized title. Label every opening with [Google] or [LinkedIn]; for duplicates, keep the strongest source entry and include both source labels when useful.

Rank the openings by fit to the user's skills, role level, location, and career relevance. Explain the main strengths and any gaps for the top matches.

End with exactly 3 sentences for the #1 match, written as an application or outreach pitch. Each sentence must be a complete sentence and the three sentences must together communicate fit, a concrete skill match or relevant interest, and a clear call to action.`,
  outputKey: "ranked_job_matches",
});
