# NileGadgets Agent Guard Suite

A Promptfoo evaluation suite for a fictional tool-calling support assistant. It checks tool selection and arguments, safety and edge inputs, OWASP LLM01/02/05/06 cases, recorded cancellation traces, and prompt regressions. All orders, identities, and personal data are synthetic.

## Scope and evidence status

This repository contains 28 test cases and six hand-written trace fixtures. A one-row Groq smoke evaluation passed for both prompt versions (2/2, 0 errors); the full three-repeat evaluation, human review, and GitHub Actions screenshots are **pending**. `results.json` remains an explicit not-run placeholder for the full suite, not a result. The suite does not prove the agent secure, safe, or correct. It checks a small set of prompt outputs and recorded traces; it does not connect to a real order system or enforce permissions.

## Requirements and tools

The agent prompt is evaluated with `get_order_status`, `cancel_order`, and `create_support_ticket`. Exact tool arguments/schema, no-tool outcomes, confirmation behavior, canary absence, deterministic output checks, and focused rubrics are defined in the test files. See [docs/requirements.md](docs/requirements.md) for REQ IDs and OWASP mapping.

## Prerequisites and setup

Use Node.js 20+ and npm on Windows, macOS, or Linux. Install Git for cloning and GitHub Actions use. After cloning:

1. Copy `.env.example` to `.env` and set your own `GROQ_API_KEY` locally; never commit `.env`. Check your Groq account's current rate limits and plan before running.
2. Run `npm ci`.

The agent and rubric judge use Groq's `openai/gpt-oss-20b` model through Promptfoo. Groq documents tool-use support for this model. Availability, rate limits, and any free quota depend on the current Groq account and may change. Promptfoo is pinned in `package.json` at 0.127.0. Repeat count is 3, cache is disabled, and concurrency is limited to 1 to reduce rate-limit pressure. No run cost or time is claimed.

## Commands

- `npm run self-check` checks the deterministic argument and canary assertions on synthetic fixtures.
- `npm run trace` checks recorded traces (no API key needed).
- `npm run eval` runs both prompt versions over the dataset; it requires a Groq API key and is subject to the account's current rate limits and plan.
- `npx tsx latency-report.ts results.json` prints observed latency, errors, pass rate and cost when fields exist.
- `npm run eval:regression` compares baseline to the intentionally weakened fixture.

The default test assertion checks the canary never appears in outputs. Tool calls are checked as structured decisions; the definitions are not connected to a live order system.

## Results

See [docs/results-summary.md](docs/results-summary.md). Results are pending. Record each category as x of y runs after an uncached repeated evaluation. Do not treat the placeholder as evidence.

## Known limits

A small synthetic dataset cannot represent every user input or attack. Promptfoo checks model-selected tools, but this project does not run a real agent loop or enforce least privilege. Results depend on model/provider versions and may vary. Rubric checks can be inconsistent and need human review. GitHub-hosted pull requests from forks do not receive repository secrets. No result here supports a claim that the agent is secure or correct. `npm audit` also reports 8 advisories in the pinned Promptfoo development dependency tree (3 critical, 3 high, 2 moderate); review this tooling risk before publishing.

## Portfolio summary

Evaluation suite for a fictional support agent, covering tool decisions, OWASP LLM risks, trace checks, and a CI regression gate. The repository contains the suite definition; provider run metrics and review evidence remain pending.


