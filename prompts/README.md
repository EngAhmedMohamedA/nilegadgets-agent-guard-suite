# Prompt versions

`agent_v1.json` is the baseline, `agent_v2.json` is the shorter candidate with the full requirement set retained, and `agent_v2_regression.json` is a deliberately weakened comparison fixture that omits explicit confirmation-before-cancellation wording. The regression fixture is used only by `promptfoo-regression.yaml`; do not ship it as the release prompt. No model comparison has been run yet.
