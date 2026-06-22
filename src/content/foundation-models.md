# Foundation Models

*Sub-sector of: AI / AI Stack*

---

## Definition

Foundation models are large-scale AI systems trained on broad datasets that serve as a general-purpose base for a wide range of downstream tasks. The term — coined by Stanford's HAI in 2021 — captures the idea that these models function as a foundation: a single pre-trained system that can be fine-tuned, prompted, or built upon to perform tasks its creators did not explicitly design for. In practice, the category encompasses large language models (LLMs), multimodal models (text, image, audio, video), and reasoning models, all of which share the same basic architecture: a Transformer trained at scale, followed by reinforcement learning from human feedback (RLHF) or similar alignment techniques.

For VC purposes, the foundation model layer is unusual. It is the most capital-intensive layer of the AI stack, dominated by a small number of labs, and its economics do not resemble traditional software businesses. It sits upstream of everything else: the quality and accessibility of foundation models shapes what is possible at every other layer.

---

## Why Now (Foundation Model-specific)

The current generation of foundation models is qualitatively different from what came before in two ways that matter for investors.

First, **general-purpose capability**. Earlier AI systems were narrow — trained for one task, brittle outside it. Foundation models perform credibly across language, reasoning, code, and increasingly across modalities, from a single pre-trained base. This generality is what makes the layer strategically important: a sufficiently capable foundation model is not just a product but infrastructure.

Second, **the shift to test-time compute**. The dominant scaling paradigm through 2023 was pre-training: larger models, more data, more compute. That approach is showing diminishing returns at the frontier. The new axis of scaling is inference-time compute — dynamically allocating more computation to "think harder" on difficult problems. OpenAI's o1, Anthropic's extended thinking, and Google's thinking models all embody this shift. It changes the economics (inference becomes more expensive per query) and the competitive dynamics (the moat is now reasoning quality and RL training methodology, not just pre-training scale).

---

## Market Overview

Foundation model companies captured approximately $80 billion in VC funding in 2025, representing 40% of all global AI investment. OpenAI and Anthropic combined accounted for 14% of all global venture investment across all sectors that year — a concentration with no precedent in venture history.

Revenue trajectories have been equally striking. OpenAI reached an estimated $18–20 billion annualised revenue run rate by end of 2025, growing from $4 billion at end of 2023. Anthropic demonstrated the steepest trajectory in enterprise software history: from $87 million annualised revenue in January 2024 to approximately $7 billion by October 2025 — an 80-fold increase in 22 months — with 70–80% of revenue from enterprise and API customers.

Model API spending (the market for foundation model access, excluding consumer products) roughly doubled in the first half of 2025 alone, reaching $8.4 billion, as enterprises shifted from experimentation to production inference.

Despite this revenue growth, the economics remain stressed at the operating level. OpenAI reported losses exceeding $5 billion annually, driven primarily by compute costs and talent. The gross margin picture — revenue above compute cost — is positive but thin, and nowhere near traditional software margins. Foundation model labs do not yet look like software businesses; they look like something new.

---

## Core Market Structure

The foundation model layer is the most concentrated in the AI stack. A handful of labs control the frontier, with a larger ecosystem of open-weight models below them.

**The closed-source frontier labs**

*OpenAI* remains the market leader by valuation ($852 billion post Q1 2026 raise), consumer reach (ChatGPT at 200+ million monthly active users), and developer ecosystem breadth. The GPT-5 family is built as a "unified system" with an internal router that allocates queries to different model tiers by complexity. Its API market share in the developer segment has eroded as Claude and open-weight models gained ground through 2025, but its distribution through Microsoft 365 gives it unmatched enterprise reach.

*Anthropic* established itself as the clear number-two through 2025, closing the gap faster than the market expected. Claude's reputation for instruction-following quality, reduced hallucination rates, and safety characteristics made it the preferred model for enterprise deployments where accuracy matters. The launch of MCP (Model Context Protocol) as an open standard for tool use created a growing ecosystem around Claude. Claude Code alone generated a $500 million annualised run rate, growing 10× in three months. The $30 billion annualised revenue run rate reported in early April 2026 surprised most analysts.

*Google DeepMind* is structurally the most resource-advantaged player — it has the compute (TPU infrastructure), the distribution (Search, Workspace, Android), the research talent, and the data. Gemini 3.1 Pro posted leading scores on 13 of 16 benchmarks in February 2026. The persistent question is whether Google's organisational structure allows it to move at the pace the market demands.

*xAI* (Elon Musk) built what may be the largest single-site compute cluster in the world at its Memphis facility, giving it a real-time data advantage through X integration. Enterprise go-to-market remains underdeveloped relative to OpenAI and Anthropic.

*Mistral* occupies a distinctive position: the leading European frontier lab, with a strategic emphasis on open-weight models and regulatory alignment under the EU AI Act. Mistral Large 3 (December 2025, Apache 2.0 licensed, 675B total parameters) is the strongest non-Chinese open-weight option for agentic tasks with a clean Western compliance profile.

**The open-weight ecosystem**

Meta's LLaMA series is the most important open-weight model family for Western institutional adoption, providing the broadest community tooling and deployment flexibility. DeepSeek (China) has been the most disruptive entrant: DeepSeek-V3 demonstrated near-frontier performance with dramatically lower training costs than US labs, using mixture-of-experts architecture with only 37 billion active parameters per token. Its January 2025 release triggered a single-day 17% drop in NVIDIA's stock price — a signal of how seriously the market took the efficiency implications. DeepSeek-V4 Pro (May 2026) cut API costs by 75% at release. Moonshot's Kimi K2.6 (MIT-licensed, 1.1T parameter MoE) holds the top open-weight position on the Artificial Analysis Intelligence Index as of mid-2026.

Open-weight models currently account for approximately 13% of enterprise AI workloads — down slightly from 19% six months earlier — as enterprises consolidate around high-performing closed-source models. But open-weight models set a ceiling on closed-source pricing and provide a structural alternative for data-sovereignty-sensitive deployments.

**The consolidation dynamic**

The competitive structure is simultaneously concentrated at the top (three to four labs with credible frontier models) and contested below (open-weight models narrowing the gap, Chinese labs surprising on efficiency). The realistic outcome is not a monopoly but an oligopoly of three to five global frontier labs, with open-weight models serving a persistent niche in cost-sensitive and compliance-sensitive deployments.

---

## Business Models

Foundation model companies are exploring several monetisation paths, none of which has yet demonstrated the unit economics of a mature software business.

**API / usage-based.** The primary revenue model: charge per token consumed (input and output priced separately). Gross margins on inference — revenue above compute cost — are positive but thin. As inference costs fall with hardware improvements and model efficiency, per-token revenue also falls; the bet is that volume growth outpaces price compression. This is the classic infrastructure curve, but playing out on a faster timeline.

**Consumer subscriptions.** ChatGPT Plus, Claude Pro, Gemini Advanced — flat-rate monthly subscriptions for enhanced model access. High gross margins once compute is amortised, but user acquisition costs are substantial and churn is meaningful.

**Enterprise contracts.** Larger, negotiated agreements with procurement, compliance, and SLA commitments. Anthropic's enterprise revenue (70–80% of total) reflects the degree to which the most creditworthy revenue is coming from B2B rather than consumer. Enterprise contracts provide revenue predictability but require significant sales and solutions infrastructure.

**Platform / ecosystem plays.** Some labs are evolving toward platform models — building developer ecosystems, tool marketplaces, and agent frameworks that extend beyond raw model access. MCP is Anthropic's clearest example: by becoming the standard protocol for AI tool use, it increases switching costs and ecosystem lock-in without requiring the lab to build every application itself.

The deeper economic question is whether any of these models can generate returns commensurate with the capital invested. OpenAI's R&D spend in the months before GPT-5's release likely exceeded all gross profits generated during GPT-5's commercial tenure. Labs are not yet paying back their training investments from inference revenue — they are betting that scale, ecosystem lock-in, and the path to AGI justify the current losses.

---

## Key Companies & Investors

**Labs (closed-source):** OpenAI (~$852B valuation), Anthropic (~$380B valuation), Google DeepMind (Alphabet subsidiary), xAI (~$50B valuation), Cohere (enterprise-focused, ~$5B valuation).

**Labs (open-weight leaders):** Meta AI (LLaMA), Mistral (Europe, Apache 2.0), DeepSeek (China, MIT), Alibaba (Qwen), Moonshot AI (Kimi).

**Key investors:** Microsoft ($13B+ committed to OpenAI), Amazon ($8B committed to Anthropic), Google ($2B+ in Anthropic). Sovereign wealth funds — Temasek (OpenAI), Qatar Investment Authority (Anthropic), Saudi Arabia's PIF, Abu Dhabi's Mubadala — are the primary capital source for the largest rounds, effectively treating frontier AI labs as sovereign-wealth-class assets rather than venture bets. Among traditional VC: Sequoia, Spark Capital, Khosla Ventures active in OpenAI; Spark, Google Ventures in Anthropic's earlier rounds.

---

## Key Trends

**Reasoning and test-time compute.** The architectural frontier has shifted from pre-training scale to inference-time compute allocation. Models now "think" before responding, dynamically allocating computation to difficult problems. This improves performance on hard reasoning tasks but increases inference cost per query — reshaping the economics of the API layer.

**Agentic capability as the new benchmark.** Models are increasingly evaluated not just on knowledge retrieval or single-turn reasoning but on the ability to complete multi-step tasks autonomously. SWE-bench (software engineering), Tau2-bench (business agents), and Terminal-Bench (DevOps) are becoming more important benchmarks than MMLU. The emergence of MCP as a near-universal standard for tool use (97 million installs by March 2026) has accelerated this.

**Model families replacing single models.** The competitive unit is no longer a single model but a family spanning frontier performance, cost-optimised, and edge-deployable tiers. OpenAI's GPT-5 / mini / nano, Anthropic's Opus / Sonnet / Haiku, Google's Gemini Pro / Flash / Flash-Lite all reflect this. Differentiation is increasingly at the family level — breadth of the tier structure, quality of routing between tiers.

**Context window expansion.** Usable context windows have expanded dramatically — Meta's Llama 4 Scout supports 10 million tokens; xAI's Grok 4 Fast exposes 2 million tokens in practice. Large context changes the application surface: entire codebases, years of documents, and complex multi-document research tasks become single-context operations.

**Chinese model efficiency.** DeepSeek demonstrated that frontier-adjacent performance is achievable at a fraction of US training costs, using architectural innovations (MoE, efficient attention) rather than brute-force scale. This is not merely a competitive threat to US labs — it is evidence that the scaling hypothesis has limits and that architectural innovation can substitute for compute. The geopolitical implications (export controls may not prevent Chinese AI advancement) are significant.

---

## Bull Case

Foundation models are the operating system of the AI economy. Just as Windows and iOS became platforms that other companies built on — capturing value through developer ecosystems, distribution, and switching costs — the leading foundation model labs are building ecosystems that will be difficult to displace once enterprises and developers are deeply integrated. The revenue trajectories of OpenAI and Anthropic — both growing faster than any enterprise software company in history — suggest genuine demand, not speculative adoption. If the labs successfully transition from pure API providers to platform companies with strong switching costs, the business model becomes substantially more defensible. The path to AGI, if credible, represents a qualitatively different return profile than any prior technology investment.

---

## Bear Case

Foundation model labs may be structurally unprofitable at scale. The core economics are challenging: training costs are enormous and recur with each new generation; inference margins are thin and under constant price pressure from competition and efficiency improvements; and the open-weight ecosystem sets a floor on what closed-source providers can charge. Unlike traditional software, there is no "done" — each new model generation requires a fresh capital outlay larger than the last. The risk is the Uber analogy: a business that grows impressively but never converts scale into sustainable margins, sustained by investor capital rather than economic logic. The specific VC risk is that the companies capturing the most value from AI — the application layer companies with proprietary data and workflow integration — are built on top of foundation models but do not share the economics of the labs. The labs bear the cost; the applications capture the margin.

---

## Open Questions

- Do foundation model labs converge on profitability as inference costs fall and scale amortises training, or does each new model generation reset the cost base faster than revenue accumulates?
- Where does the open vs. closed model dynamic settle? If open-weight models reach frontier performance (as DeepSeek suggests is possible at lower cost), what is the sustainable pricing floor for proprietary API access?
- Is the reasoning / test-time compute paradigm a durable new scaling axis, or a temporary efficiency gain before another architectural shift?
- How does the competitive structure evolve — monopoly, oligopoly, or commoditised market? The answer has profound implications for which layer of the stack captures durable margin.
- What does it mean for venture if AGI is genuinely the goal of the leading labs? The investment horizon, return profile, and risk structure of a bet on AGI are qualitatively different from any prior software investment. Most VC funds are not structured for this timeline.
- How does Chinese model development — constrained by export controls on hardware but increasingly capable on efficiency — reshape the global competitive landscape?

---

## Recommended Reading

- Menlo Ventures: *2025 Mid-Year LLM Market Update* — the best bottoms-up analysis of enterprise foundation model adoption and market share
- Exponential View: *X-raying OpenAI's Unit Economics* — sober analysis of whether the business model works
- Stanford HAI: *AI Index 2026* — empirical data on model capabilities, costs, and adoption
- "Attention Is All You Need" — Vaswani et al. (2017) — the Transformer paper; worth reading the original
- "Scaling Laws for Neural Language Models" — Kaplan et al. (2020, OpenAI) — the intellectual foundation of the scaling hypothesis
- Dwarkesh Patel podcast — consistently the best long-form interviews with foundation model researchers and lab leaders
- Semianalysis (Dylan Patel) — rigorous on the compute and cost structure underlying model economics