import "dotenv/config";
import { SequentialAgent } from "@google/adk";
import { parallelJobSearchAgent } from "./agents/parallel-search-agent.js";
import { jobRankerAgent } from "./agents/ranker-agent.js";

export const rootAgent = new SequentialAgent({
  name: "job_hunt_ai_agent",
  description:
    "Searches Google and LinkedIn, then ranks the strongest openings.",
  subAgents: [parallelJobSearchAgent, jobRankerAgent],
});
