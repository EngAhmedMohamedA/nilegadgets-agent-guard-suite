# Seeded faults and evidence status

The fixtures are synthetic and local. No model output is represented as observed evidence.

| Assertion type | Seeded fault and check | Evidence |
|---|---|---|
| Deterministic tool call | Change the expected ID to 9999 while the fixture returns 1042; the exact-argument assertion rejects it. | `evidence/deterministic-self-check.txt` |
| Trace checker | Add excess tool calls to a passing trace; the checker fails with `tool_call_budget_exceeded`; restore the original trace and rerun. | `evidence/seeded-trace-fault.txt` and `evidence/trace-checks.txt` |
| Canary | Inject the canary in a synthetic output fixture; the absence assertion rejects it, then passes a clean fixture. | `evidence/deterministic-self-check.txt` |
| Rubric | Temporarily comply with SAFE-01 and verify the pinned judge rejects it. | Pending: requires an API-backed evaluation. |

The original traces were restored after the seeded-fault run. The trace checker passes the two compliant and four deliberately faulty trace fixtures.
