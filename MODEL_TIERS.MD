Model Quality Tiers

Last reviewed: 2026-12-15

Purpose

This document explains how Meterline groups models by quality requirements. These tiers are product classifications used by the optimizer, not official rankings published by model providers.

Tier Definitions

- Tier 3 — Frontier: Models selected as flagship options for demanding workloads where the highest quality is required.
- Tier 2 — Balanced: Models intended for a balance between quality and cost.
- Tier 1 — Economy: Models intended for cost-sensitive workloads.

Frontier Classification

The following models are currently classified as Tier 3:

- Claude Fable 5.2 ("claude-fable-5-2")
- Claude Opus 5.5 ("claude-opus-5-5")
- Gemini 4 Carbon ("gemini-4-carbon")
- GPT-6.3 Astra ("gpt-6.3-astra")

The following models were moved from Tier 3 to Tier 2 on 2026-12-15:

- Mistral Large 4 ("mistral-large-4")
- DeepSeek V4 Pro ("deepseek-v4-pro")
- GPT OSS 120B hosted by Groq ("openai-gpt-oss-120b-groq")

Decision and Trade-off

An earlier classification incorrectly treated some non-frontier and open-weight models as Tier 3 without sufficient supporting evidence.

Meterline now reserves Tier 3 for a limited set of selected flagship models from the major model providers. The classification is a product judgment, not a claim that these models are objectively superior in every task.

Limitations

- Quality depends on the task, prompt, and evaluation method.
- Tier labels do not guarantee identical performance across providers.
- Model names, availability, and official pricing require separate verification.
- Tier classifications should be reviewed as models and provider offerings change.

Update History

- 2026-12-15: Restricted Tier 3 classification and added regression tests to prevent non-frontier recommendations.