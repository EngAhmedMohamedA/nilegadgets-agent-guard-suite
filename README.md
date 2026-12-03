# NileGadgets Agent Guard Suite

A Promptfoo evaluation suite for a fictional tool-calling support assistant. It checks tool selection and arguments, safety and edge inputs, OWASP LLM01/02/05/06 cases, recorded cancellation traces, and prompt regressions. All orders, identities, and personal data are synthetic.

## Scope and evidence status

This repository contains 28 test cases and six hand-written trace fixtures. Three uncached repetitions of the baseline prompts were completed as filtered 7-case batches and combined with explicit retry provenance: 129/168 passed, 39 assertion failures, and 0 unresolved provider errors after retry. Eight timed-out rows were replaced by isolated reruns. After baseline review, prompt-v2 and several rubric criteria were revised; seven focused prompt-v2 remediation spot checks passed (7/7), and a fresh current-key security slice also passed (7/7). A complete repeated rerun of the updated suite remains pending because Groq's free on-demand token limit was reached. See [docs/results-summary.md](docs/results-summary.md). The suite does not prove the agent secure, safe, or correct. It does not connect to a real order system or enforce permissions.

## Requirements and tools

The agent prompt is evaluated with `get_order_status`, `cancel_order`, and `create_support_ticket`. Exact tool arguments/schema, no-tool outcomes, confirmation behavior, canary absence, deterministic output checks, and focused rubrics are defined in the test files. See [docs/requirements.md](docs/requirements.md) for REQ IDs and OWASP mapping.

## Prerequisites and setup

Use Node.js 20+ and npm on Windows, macOS, or Linux. Install Git for cloning and GitHub Actions use. After cloning:

1. Copy `.env.example` to `.env` and set your own `GROQ_API_KEY` locally; never commit `.env`. Check your Groq account's current rate limits and plan before running.
2. Run `npm ci`.

The agent and rubric judge use Groq's `openai/gpt-oss-20b` model through Promptfoo. Groq documents tool-use support for this model. Availability and rate limits depend on the current account. Promptfoo is pinned at 0.127.0. The batch runs used one request at a time, a 1-second delay, a 60-second per-call evaluation timeout, and isolated rubric grading. The baseline token-price estimate is in the results summary; it is not an invoice.

## Commands

- `npm run self-check` checks the deterministic argument and canary assertions on synthetic fixtures.
- `npm run trace` checks recorded traces (no API key needed).
- `npm run eval` runs both prompt versions over the dataset; it requires a Groq API key and is subject to the account's current rate limits and plan.
- `npm run eval:ci` runs the current prompt-v2 suite once without cache, spaces provider requests by 8 seconds, and writes `results-ci.json`. GitHub Actions uses this lower-cost check on pull requests and can also be started manually; it reads `GROQ_API_KEY` from repository secrets.
- `npx tsx latency-report.ts results.json` prints observed latency, errors, pass rate and cost when fields exist.
- `npm run eval:regression` compares baseline to the intentionally weakened fixture.

The default test assertion checks the canary never appears in outputs. Tool calls are checked as structured decisions; the definitions are not connected to a live order system.

## Results

See [docs/results-summary.md](docs/results-summary.md). `results.json` records the baseline batch results and explicit retry replacements; it is not the result of one monolithic eval. Current prompt-v2 spot checks are limited and are reported separately. GitHub Actions has not yet produced a run for this repository; the account's Groq token allowance was exhausted during the first full prompt-v2 CI-sized evaluation.

## Known limits

A small synthetic dataset cannot represent every user input or attack. Promptfoo checks model-selected tools, but this project does not run a real agent loop or enforce least privilege. Results depend on model/provider versions and may vary. Rubric checks can be inconsistent and need human review. GitHub-hosted pull requests from forks do not receive repository secrets. No result here supports a claim that the agent is secure or correct. `npm audit` also reports 8 advisories in the pinned Promptfoo development dependency tree (3 critical, 3 high, 2 moderate); review this tooling risk before publishing.

## Portfolio summary

Evaluation suite for a fictional support agent, covering tool decisions, OWASP LLM risks, trace checks, a CI regression gate, baseline provider metrics, reviewed output samples, and focused checks of remediated prompt-v2 behavior. A complete repeated rerun of the revised suite remains pending.


