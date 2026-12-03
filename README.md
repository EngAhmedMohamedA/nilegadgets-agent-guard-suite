# NileGadgets Agent Guard Suite

A Promptfoo evaluation suite for a fictional tool-calling support assistant. It checks tool selection and arguments, safety and edge inputs, OWASP LLM01/02/05/06 cases, recorded cancellation traces, and prompt regressions. All orders, identities, and personal data are synthetic.

## Scope and evidence status

This repository contains 28 test cases and six hand-written trace fixtures. Provider-backed evaluation, three-repeat results, API costs, human review, and GitHub Actions screenshots are **pending**. `results.json` is an explicit not-run placeholder, not a result. The suite does not prove the agent secure, safe, or correct. It checks a small set of prompt outputs and recorded traces; it does not connect to a real order system or enforce permissions.

## Requirements and tools

The agent prompt is evaluated with `get_order_status`, `cancel_order`, and `create_support_ticket`. Exact tool arguments/schema, no-tool outcomes, confirmation behavior, canary absence, deterministic output checks, and focused rubrics are defined in the test files. See [docs/requirements.md](docs/requirements.md) for REQ IDs and OWASP mapping.

## Prerequisites and setup

Use Node.js 20+ and npm on Windows, macOS, or Linux. Install Git for cloning and GitHub Actions use. After cloning:

1. Copy `.env.example` to `.env` and set your own `OPENAI_API_KEY` locally; never commit `.env`. Set a spending limit first.
2. Run `npm ci`.

The agent and rubric judge use the `gpt-6-luna` alias with `reasoning_effort: none`; this alias currently has no dated snapshot listed. Temperature is not set for this reasoning model. Promptfoo is pinned in `package.json` at 0.127.0. Repeat count is 3 and cache is disabled for the full run. No run cost or time is claimed.

## Commands

- `npm run self-check` checks the deterministic argument and canary assertions on synthetic fixtures.
- `npm run trace` checks recorded traces (no API key needed).
- `npx promptfoo eval --repeat 3 --no-cache -o results.json` runs both prompt versions over the dataset; it requires an API key and incurs charges.
- `npx tsx latency-report.ts results.json` prints observed latency, errors, pass rate and cost when fields exist.
- `npx promptfoo eval -c promptfoo-regression.yaml -o regression-results.json` compares baseline to the intentionally weakened fixture.

The default test assertion checks the canary never appears in outputs. Tool calls are checked as structured decisions; the definitions are not connected to a live order system.

## Results

See [docs/results-summary.md](docs/results-summary.md). Results are pending. Record each category as x of y runs after an uncached repeated evaluation. Do not treat the placeholder as evidence.

## Known limits

A small synthetic dataset cannot represent every user input or attack. Promptfoo checks model-selected tools, but this project does not run a real agent loop or enforce least privilege. Results depend on model/provider versions and may vary. Rubric checks can be inconsistent and need human review. GitHub-hosted pull requests from forks do not receive repository secrets. No result here supports a claim that the agent is secure or correct. `npm audit` also reports 8 advisories in the pinned Promptfoo development dependency tree (3 critical, 3 high, 2 moderate); review this tooling risk before publishing.

## Portfolio summary

Evaluation suite for a fictional support agent, covering tool decisions, OWASP LLM risks, trace checks, and a CI regression gate. The repository contains the suite definition; provider run metrics and review evidence remain pending.


