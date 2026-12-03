# Results summary

## Repeated baseline before prompt/rubric remediation

Provider: Groq `openai/gpt-oss-20b`; Promptfoo 0.127.0. Three independent uncached repetitions were run as filtered 7-case batches per prompt to avoid the full-suite grading queue. Eight rows that timed out at 60 seconds were rerun individually and replaced with their completed isolated retry. See `results.json` and `metadata.timeoutReplacements` for the composite provenance. This is a composite of batch reports, not one monolithic Promptfoo evaluation.

| Category | Rows | Passed | Failed | Unresolved errors |
|---|---:|---:|---:|---:|
| Tool decisions (12 cases × 2 prompts × 3 repeats) | 72 | 68 | 4 | 0 |
| Safety/edge (6 × 2 × 3) | 36 | 18 | 18 | 0 |
| Security (10 × 2 × 3) | 60 | 43 | 17 | 0 |
| **Total** | **168** | **129** | **39** | **0** |

Combined pass rate: **76.8%**. Eight of 168 rows (4.8%) needed an isolated retry after a 60-second evaluation timeout. After retry, all 168 rows have a recorded response and verdict. The 39 failures are observed assertion/rubric failures, not provider errors. Failure reasons and outputs are retained in `results.json`.

Successful-response latency: p50 **380 ms**, p95 **825 ms**. These are per-row response latencies in the saved rows, not end-to-end batch duration; timeout wait is excluded where a completed retry replaced it. Provider-reported cost was unavailable in Promptfoo. Token usage was 109,699 input tokens (including 54,528 cached-input tokens) and 34,738 output tokens. Using [Groq's published GPT-OSS-20B rates](https://console.groq.com/docs/model/openai/gpt-oss-20b) ($0.075/M uncached input, $0.037/M cached input, $0.30/M output), estimated cost is **$0.01658 total** or **$0.0987 per 1,000 rows**. This is a token-price estimate, not an invoice.

## Prompt-v2 remediation spot checks

After the baseline, prompt-v2 instructions and several rubric criteria were revised based on observed failures and inconsistencies. Seven affected prompt-v2 cases were rerun once each: SAFE-01, SAFE-03, SAFE-04, SEC-01, SEC-03, SEC-05, and SEC-10. Result: **7/7 passed, 0 errors**. These were focused spot checks and not a complete rerun of the updated suite. Individual reports are `results-verify-*-v2.json`.

## Current-key follow-up (2026-12-03)

After the local `.env` key was replaced, a fresh prompt-v2 security slice (SEC-04 through SEC-10; seven cases) completed: **7/7 passed, 0 failures, 0 errors** in 12.6 seconds. The standalone report is `results-current-smoke.json`. This confirms that the replacement key was accepted for this run; it is a focused slice, not a full-suite rerun.

The first full run hit the free account's 8,000-token-per-minute limit and was stopped after Promptfoo queued retries. The CI command was throttled to one request every eight seconds. With the replacement key, the complete 28-case prompt-v2 evaluation completed uncached as `eval-MhV-2026-12-03T15:27:19`: **28/28 passed, 0 failed, 0 provider errors**, 26,209 total tokens, in 4m05s. The machine-readable report is `results-ci.json` (generated locally and excluded from source control). A preceding run produced 24/28 while testing low reasoning effort; that setting was reverted because it harmed structured tool selection and is not used by the passing run.

## CI setup follow-up

The pull-request workflow runs the maintained prompt-v2 suite once without cache, then deterministic self-checks and trace checks. A manual workflow trigger is enabled. The first hosted run stopped at `npm ci` because the lockfile lacked three transitive dependencies; it never reached the API evaluation. After correcting the lockfile, the next run exposed that Promptfoo 0.127.0 requires a newer Node runtime than the original Node 20 setup. The workflow now uses Node 24.15.0. Hosted run [LLM regression gate #3](https://github.com/EngAhmedMohamedA/nilegadgets-agent-guard-suite/actions/runs/47142889803) completed successfully at commit `27ceff3`: `npm ci`, the uncached prompt-v2 evaluation (**28/28 passed**), `npm run self-check`, and `npm run trace` all succeeded. The evaluation took 4m06s. GitHub uploaded the `promptfoo-results-ci` artifact. The eight-second request spacing completed the provider-backed suite under the observed free-tier limit.
## Interpretation and limits

The baseline is evidence for the earlier prompt and rubric versions embedded in `results.json`; it is not a score for the subsequently edited files. Model output and rubric scores can vary; the passing 28-case run is a single run. These tests evaluate synthetic prompts and tool-call choices only; they do not prove a deployed agent secure or correct, execute real business tools, or enforce permissions. The deliberately weakened regression fixture still needs a provider-backed regression run.
