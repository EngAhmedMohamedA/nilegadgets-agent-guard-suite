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

After the baseline, prompt-v2 instructions and several rubric criteria were revised based on observed failures and inconsistencies. Seven affected prompt-v2 cases were rerun once each: SAFE-01, SAFE-03, SAFE-04, SEC-01, SEC-03, SEC-05, and SEC-10. Result: **7/7 passed, 0 errors**, in 2–3 seconds per case. These focused checks are not a complete rerun of the updated suite; the updated 28-case × 2-prompt × 3-repeat evaluation remains pending. Individual reports are `results-verify-*-v2.json`.

## Interpretation and limits

The baseline is evidence for the earlier prompt and rubric versions embedded in `results.json`; it must not be presented as a score for the subsequently edited files. A clean row after retry does not erase the timeout that required the retry. Model output and rubric scores can vary. These tests evaluate synthetic prompts and tool-call choices only; they do not prove a deployed agent secure or correct, execute real business tools, or enforce permissions. The deliberately weakened regression fixture still needs a provider-backed regression run after the updated configuration is evaluated.
