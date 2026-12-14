# Architecture

This project turns a user's role, location, and skill requirements into ranked job openings and an outreach pitch.

```mermaid
flowchart LR
    User[User prompt] --> Root[job_hunt_ai_agent]
    Root --> Parallel[parallel_job_search_agent]
    Parallel --> Google[google_jobs_agent]
    Parallel --> LinkedIn[linkedin_jobs_agent]
    Google -->|google_openings| State[(Session state)]
    LinkedIn -->|linkedin_openings| State
    State --> Ranker[job_ranker_agent]
    Ranker --> Result[Ranked matches and pitch]
```

## Components

| Component                                                                    | Purpose                                                                                         |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [`src/agent.ts`](src/agent.ts)                                               | Loads environment configuration and runs the search and ranking stages sequentially.            |
| [`src/tools/query-builder.ts`](src/tools/query-builder.ts)                   | Validates role, location, and skills with Zod and creates Google and LinkedIn search queries.   |
| [`src/agents/google-search-agent.ts`](src/agents/google-search-agent.ts)     | Searches Google for up to five internship or entry-level openings and stores `google_openings`. |
| [`src/agents/linkedin-search-agent.ts`](src/agents/linkedin-search-agent.ts) | Searches LinkedIn listings through Google and stores `linkedin_openings`.                       |
| [`src/agents/parallel-search-agent.ts`](src/agents/parallel-search-agent.ts) | Runs both search agents concurrently.                                                           |
| [`src/agents/ranker-agent.ts`](src/agents/ranker-agent.ts)                   | Reads both result sets, removes duplicates, ranks matches, and creates the final pitch.         |

## Data Flow

```text
google_jobs_agent -> google_openings
linkedin_jobs_agent -> linkedin_openings
parallel_job_search_agent -> waits for both searches
job_ranker_agent -> ranked_job_matches
```

## Query Builder

The query builder is Zod-validated and deterministic. It converts user input into consistent Google and LinkedIn search queries, while the LLM agents interpret and execute the searches.

## Google Search Agent

`google_jobs_agent` searches career pages and job boards, validates discovered openings, and stores up to five structured results in `google_openings`.

## LinkedIn Search Agent

`linkedin_jobs_agent` searches LinkedIn listings through Google X-ray queries and stores up to five structured results in `linkedin_openings`.

## Parallel Search Agent

`parallel_job_search_agent` is a `ParallelAgent`. It runs discovery concurrently, reducing waiting time while keeping Google and LinkedIn searches independent.

## Ranker Agent

`job_ranker_agent` reads `{google_openings}` and `{linkedin_openings}`. It deduplicates openings, labels sources, ranks fit, identifies strengths and gaps, and writes a three-sentence pitch for the number-one match to `ranked_job_matches`.

## Purpose of Session State

Session state passes search results between agents through `outputKey` values. The ranker reads these values directly from `{google_openings}` and `{linkedin_openings}`.

## Key Decisions

- **SequentialAgent:** guarantees ranking happens after discovery.
- **ParallelAgent:** reduces waiting by running the two search sources concurrently.
- **Query builder:** uses Zod and deterministic formatting to separate structured query creation from LLM search behavior.
- **Ranker:** handles deduplication, source labels, fit ranking, and outreach generation.
- **Session state:** passes `google_openings` and `linkedin_openings` to the ranker as `ranked_job_matches`.

For `Find entry-level TypeScript and React roles in Austin, Texas.`, the pipeline creates both search queries, collects openings concurrently, and returns a ranked match with an outreach pitch.
