import { ParallelAgent } from "@google/adk";
import { googleJobsAgent } from "./google-search-agent.js";
import { linkedinJobsAgent } from "./linkedin-search-agent.js";

export const parallelJobSearchAgent = new ParallelAgent({
  name: "parallel_job_search_agent",
  description: "Runs Google and LinkedIn job discovery concurrently.",
  subAgents: [googleJobsAgent, linkedinJobsAgent],
});
