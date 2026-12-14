# Job Hunt AI Agent

A TypeScript multi-agent project that searches for internship and entry-level openings across Google Search and LinkedIn, then merges and ranks the strongest matches.

## Architecture

`ParallelAgent` runs the Google and LinkedIn search agents concurrently. Their results are stored in session state under `google_openings` and `linkedin_openings`. A root `SequentialAgent` then runs the ranker after both searches finish.

## Setup

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env
```

Set `GOOGLE_API_KEY` in `.env`, then start a CLI or web session:

```bash
npm run cli
npm run web
npm run build
```

## Sample prompts

In `adk web`, try:

- `Find entry-level TypeScript and React roles in Austin, Texas.`
- `Search for software engineering internships in Seattle using Python and SQL.`
- `Find remote junior backend developer openings for JavaScript and Node.js.`
