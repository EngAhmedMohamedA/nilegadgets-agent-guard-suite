# Defect reports

Observed defects are separated from pending provider evaluation.

## 1. Seeded test defect fixture (checker verification)

- Classification: test defect, deliberately injected for validation; not a product finding.
- Model/version: none; no model request was made.
- Temperature: not applicable.
- Prompt: not sent; this checker fixture operates on structured output `get_order_status({order_id:"1042"})`.
- Actual output: `expectToolCall` rejected the wrong expected order ID `9999`.
- Failures: 1 of 1 deterministic fixture checks.
- Evidence: `evidence/deterministic-self-check.txt`.

## 2. Environment problem (observed)

- Classification: environment problem.
- Model/version: agent target `openai:chat:gpt-6-luna`; no request reached the model.
- Temperature: 0 in the configured provider.
- Prompt: not sent; provider setup stopped before dispatch.
- Actual output: `Missing OPENAI_API_KEY (agent-gpt-4o-mini (openai:chat:gpt-4o-mini))`.
- Failures: 1 of 1 smoke attempts.
- Evidence: `evidence/environment-no-key.txt`.

## 3. Product defect

Pending. Do not classify the weakened prompt fixture as an observed product defect until a provider run shows the relevant output and repeat count.

