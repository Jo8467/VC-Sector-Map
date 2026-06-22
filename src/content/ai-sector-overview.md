# AI — Sector Overview

---

## Definition

Artificial Intelligence refers to computational systems capable of performing tasks that historically required human cognition: understanding language, recognising patterns, generating content, making decisions, and acting on the world. For VC purposes, the sector encompasses companies building the infrastructure that enables AI (compute, data, tooling), the models themselves (foundation models and their derivatives), and the applications that deploy AI capabilities into specific workflows and end markets.

AI is simultaneously a sector and a horizontal: it is the primary investment category of the current cycle and a transformative layer that is restructuring every other sector covered in this map. This duality creates a classification problem — AI in fintech is fintech; AI in drug discovery is biotech — which is why this page covers the cross-cutting dynamics, while vertical AI applications are addressed in their respective sector pages.

---

## History

The intellectual origins of AI trace to the 1950s — Alan Turing's 1950 formulation of the Imitation Game, John McCarthy coining the term "artificial intelligence" at the 1956 Dartmouth Workshop — but the field's commercial relevance has been shaped by three distinct waves, each catalysed by a different technical breakthrough.

**First wave: Rule-based systems and expert systems (1960s–1980s).** Early AI relied on hand-coded rules and symbolic logic. Expert systems — programs encoding domain expertise as IF-THEN rules — attracted substantial corporate and government investment in the 1980s, only to collapse when their brittleness became apparent. The inability to handle exceptions, ambiguity, and edge cases produced the first "AI Winter," a prolonged period of reduced funding and credibility.

**Second wave: Machine learning and deep learning (1990s–2010s).** The shift from rules to learning from data reopened the field. Key milestones: IBM's Deep Blue defeated Garry Kasparov in chess in 1997; backpropagation, refined through the 1980s and 90s, enabled multi-layer neural networks; and in 2012, AlexNet — a deep convolutional neural network trained on GPUs — achieved a step-change in image recognition accuracy, inaugurating the modern deep learning era. Investment in AI accelerated through the 2010s, with autonomous vehicles and healthcare commanding the most capital.

**Third wave: Foundation models and generative AI (2017–present).** The pivotal technical event was the publication of "Attention Is All You Need" by Google researchers in 2017, which introduced the Transformer architecture. By processing entire sequences simultaneously rather than word-by-word, Transformers enabled the training of dramatically larger models. GPT-1 (2018), GPT-3 (2020, 175 billion parameters), and then ChatGPT (November 2022) each represented step-changes in capability. ChatGPT's release triggered the current investment supercycle: it reached 100 million users in two months, the fastest consumer product adoption in history, and demonstrated that large language models had crossed a legibility threshold that made AI accessible to non-technical users at scale.

The current wave is distinguished from its predecessors by the emergence of general-purpose models capable of performing across diverse tasks from a single pre-trained base. This changes the economics of AI development — training costs are enormous and centralised, while inference and fine-tuning are increasingly distributed — and it changes the competitive dynamics, creating a small number of frontier model developers around which a much larger ecosystem of applications and tooling is organised.

---

## Why Now

Several forces are converging simultaneously, and their interaction is what makes this moment structurally different from prior AI cycles:

**Capability inflection.** Foundation models have crossed a threshold of general usefulness. Where previous AI systems required narrow, task-specific training, current LLMs perform credibly across language, reasoning, and code from a single model. Multimodal models (text, image, audio, video) extend this further. The question has shifted from "can AI do this?" to "how do we deploy it?"

**Cost curve.** The cost of AI inference has fallen dramatically — by orders of magnitude over 2022–2025 — as model efficiency improves and competition among providers intensifies. Cheaper inference makes a broader range of applications economically viable.

**Infrastructure build-out.** Hyperscalers (Microsoft, Google, Amazon, Meta) and dedicated AI infrastructure companies have committed trillions in data centre and GPU capacity. This investment creates both the supply of compute and a signalling effect that locks in the trajectory.

**Enterprise adoption.** After an initial experimentation phase, enterprise AI adoption is maturing. Companies spent $37 billion on generative AI in 2025, up 3.2× from $11.5 billion in 2024, with the infrastructure and application layers attracting roughly equal shares.

**Geopolitical urgency.** AI has become a strategic asset at the nation-state level. The US-China technology competition, the EU AI Act, and sovereign wealth fund participation in frontier AI rounds reflect a structural shift: governments and states are now active participants in AI capital allocation, not merely regulators.

---

## Market Overview

AI has come to dominate global venture capital. In 2025, AI firms captured 61% of all global VC investment, totalling $258.7 billion out of $427.1 billion deployed. By Q1 2026, that share reached approximately 80% of global venture funding for the quarter — though this figure is heavily distorted by a small number of mega-rounds (OpenAI at $122 billion, Anthropic at $30.6 billion, xAI at $20 billion).

The United States commands approximately 75% of global AI VC deal value. The EU27 and UK each account for roughly 5–6%, with China at a similar level — though Chinese AI investment is constrained by export controls on advanced semiconductors and a more domestically-oriented capital market.

Within AI, the infrastructure and hosting layer has attracted the most capital since 2023, reaching $109.3 billion in 2025, nearly as much as all other AI verticals combined. The application layer ($19 billion in enterprise generative AI spend in 2025) is where the broadest set of startups compete, though it remains the most fragmented and competitive.

Median deal sizes have risen sharply. The mean AI VC deal size reached $35.8 million in 2025, though the median remained $5 million — reflecting extreme concentration at the top end, where the top five mega-deals in 2025 collectively accounted for approximately a quarter of total AI VC investment.

---

## Core Market Structure

The AI sector is best understood as a stack, with value and margin distributed unevenly across layers:

**Compute / Hardware.** GPUs — overwhelmingly NVIDIA's — are the foundational resource. NVIDIA currently controls approximately 80% of the AI accelerator market. Cloud providers (AWS, Azure, GCP) and dedicated GPU cloud companies (CoreWeave, Lambda Labs) sit above hardware, renting compute capacity to model developers and enterprise customers. This layer is capital-intensive, infrastructure-like, and characterised by long asset lives and significant concentration risk.

**Foundation Models.** A small number of organisations are training frontier models at scale: OpenAI, Anthropic, Google DeepMind, Meta (open-source via LLaMA), Mistral, xAI, and a handful of others. The economics are extreme — training runs for frontier models cost hundreds of millions of dollars — which creates high barriers to entry and, for now, a defensible position for incumbents. Open-source models (Meta's LLaMA, Mistral) are a structural wildcard: they reduce barriers to application development and create competitive pressure on proprietary model providers.

**AI Infrastructure / MLOps / Developer Tooling.** The layer between models and applications: vector databases, fine-tuning infrastructure, evaluation frameworks, observability tools, orchestration frameworks, agent runtimes. This layer is highly fragmented and evolving rapidly. Some categories (vector databases, model monitoring) are already commoditising; others (agent infrastructure, evaluation) are earlier and less settled.

**Applications.** The broadest layer by company count. Subdivides into: horizontal copilots and productivity tools (coding assistants, writing tools, meeting summarisation); vertical AI applications (AI-native software for specific industries — legal, healthcare, finance, construction); and agents (autonomous AI systems that take multi-step actions on behalf of users). The application layer is where most early-stage VC is deployed outside the frontier labs, and where the long-term question of value distribution across the stack will be answered.

**Incumbents vs. Insurgents.** The classic VC question — who gets disrupted and who captures value — is unusually uncertain in AI. Hyperscalers have the distribution and the compute, but startups have the product velocity and talent density. The most interesting structural tension is between the model providers (who might build applications) and the application layer (which depends on the model providers). Vertical AI startups building on top of foundation models face the risk that the models improve to the point of commoditising their core function; their defensibility depends on workflow integration, proprietary data, and switching costs rather than the AI capability itself.

---

## Business Models

**Usage-based / API.** Foundation model providers and infrastructure companies (OpenAI, Anthropic, Mistral) charge per token consumed. Gross margins improve with scale as training costs are amortised and inference efficiency increases. This model is familiar from cloud infrastructure but with higher volatility at the early stage.

**SaaS / Seat-based.** AI application companies selling to enterprises typically use SaaS pricing (monthly/annual subscription per seat or per team). The key question is whether AI fundamentally improves the unit economics of SaaS or disrupts them — if AI automates the workflows that SaaS tools manage, some incumbents are vulnerable.

**Outcome-based / Value-share.** Emerging model, particularly for vertical AI and agentic applications. Companies charge a percentage of the value delivered (cost saved, revenue generated) rather than for seat access. Higher alignment with customers but complex to measure and negotiate.

**Vertical integration / Platform.** Some companies are building end-to-end platforms that span infrastructure, model, and application — seeking to capture margin across the stack. This is the strategy of the hyperscalers and, to varying degrees, of vertically-integrated AI labs.

---

## Key Companies & Investors

**Frontier labs:** OpenAI (valuation ~$852 billion post-Q1 2026 raise), Anthropic, Google DeepMind (subsidiary), Meta AI (open-source), xAI, Mistral (Europe's leading frontier lab), Cohere (enterprise-focused).

**AI infrastructure:** NVIDIA (public, dominant GPU supplier), CoreWeave (GPU cloud, recently IPO'd), Databricks (data and AI platform), Weights & Biases (MLOps), Hugging Face (model repository and tooling), Scale AI (data labelling and evaluation).

**Application layer (horizontal):** Harvey (legal), Glean (enterprise search), Writer (enterprise content), Cursor (coding), Granola, Perplexity (search).

**Application layer (vertical):** Abridge (clinical documentation), Nabla (healthcare), Luminance (legal), Casca (financial services onboarding) — illustrative, not exhaustive.

**Key investors:** Andreessen Horowitz (a16z), Sequoia Capital, Khosla Ventures, Lightspeed, Index Ventures, Accel (Europe). Dedicated AI funds: Kleiner Perkins' $3.5 billion AI-focused vehicle (2026). Corporate VC: Google Ventures, Microsoft M12. Sovereign participants: Temasek, Qatar Investment Authority, Saudi Arabia's PIF, Abu Dhabi's Mubadala — increasingly active at the frontier model layer.

---

## Key Trends

**Agents.** The shift from AI as a query-response interface to AI as an autonomous actor is the most discussed near-term transition. Agentic AI — systems that plan, use tools, and complete multi-step tasks with minimal human intervention — is earlier-stage than copilots but attracting disproportionate investor attention. Y Combinator's Spring 2025 batch was 46% AI agents.

**Commoditisation of inference.** Model capability improvements and competition are driving inference costs down rapidly. This benefits application developers (lower input costs) but pressures model providers (lower revenue per query). The question of where durable margin lives in the stack remains open.

**Open source vs. closed.** Meta's LLaMA series and Mistral's open models have proven that open-source can approach frontier performance. This creates a floor on proprietary model pricing and a structural option for developers who want to avoid API dependency. The dynamic is ongoing and unresolved.

**Sovereign AI.** Governments are building domestic AI infrastructure — compute, data, and model capacity — as a strategic priority. Europe's AI factories initiative, the UAE's national AI compute investments, and the CHIPS Act in the US all reflect this. For investors, it creates government procurement as a revenue stream and geopolitical risk as a constraint.

**Multimodality.** Models are becoming natively multimodal — processing and generating text, images, audio, and video within a single architecture. This expands the addressable application surface substantially and blurs the boundary between AI and previously distinct software categories (video editing, audio production, design tools).

**Regulatory tightening.** The EU AI Act entered full effect through 2025–2026, with high-risk AI system requirements in force from August 2026. The US federal stance is permissive and innovation-oriented, but state-level regulation (California, Colorado, New York) is creating a patchwork of obligations. Copyright litigation over training data is unresolved across jurisdictions.

---

## Bull Case

AI is a genuine general-purpose technology — the most significant since the internet, potentially since electricity. General-purpose technologies are characterised by pervasive applicability, continuous improvement, and the spawning of complementary innovations; AI exhibits all three. If that framing is correct, the current investment supercycle is early, not late: we are in the infrastructure-build phase, analogous to the 1990s internet build-out, and the productivity gains and new markets created by the application layer are yet to materialise fully.

The specific bull case for VC: the application layer is enormous, the best vertical AI companies have structural advantages (proprietary data, deep workflow integration, domain expertise) that create durable moats, and the falling cost of inference means that new application categories — previously uneconomic — are opening continuously. The companies that establish early distribution and data advantages in specific verticals will be difficult to displace.

---

## Bear Case

The bear case is not that AI is a fraud — the technology demonstrably works — but that the investment may be significantly mispriced relative to the timeline and distribution of returns.

**Concentration and circularity.** The top five AI mega-deals in Q1 2026 accounted for approximately 65% of all global VC investment. Three companies (OpenAI, Anthropic, xAI) accounted for 67% of all AI funding in the quarter. This concentration creates systemic fragility: a rerating of one or two frontier labs would have market-wide effects.

**Infrastructure overbuild.** Between 2024 and 2025, Google, Amazon, Microsoft, and Meta spent approximately $750 billion on AI infrastructure, with projections reaching $3 trillion by 2029. If AI compute demand grows more slowly than expected — or if a more compute-efficient model architecture emerges (as DeepSeek briefly suggested in January 2025) — the asset base could be significantly impaired.

**Application layer fragility.** AI application startups face a fundamental tension: the very models they depend on are improving fast enough to potentially automate their own differentiation. A legal AI startup building on GPT-4 risks being commoditised by GPT-6. Defensibility requires something beyond the AI capability — which most early-stage companies have not yet demonstrated.

**Monetisation lag.** An MIT study in 2025 found that 95% of generative AI enterprise initiatives failed to demonstrate material productivity impact. Even if ultimately valuable, AI adoption in enterprises may be slower, more uneven, and more expensive to implement than current valuations assume.

**Regulatory risk.** EU AI Act full implementation, US state-level legislation, and unresolved copyright litigation introduce compliance costs and potential revenue restrictions, particularly for applications touching high-risk domains (healthcare, employment, financial services).

---

## Open Questions

- Where does durable margin settle in the AI stack — infrastructure, models, or applications? Or does the stack commoditise end-to-end?
- Is scaling (more compute, more data, larger models) still the primary driver of capability improvement, or are we approaching diminishing returns? What is the right architectural bet post-Transformer?
- How does the open-source / closed model dynamic resolve? Can open models reach frontier performance, and if so, what happens to proprietary model economics?
- What is the correct unit economics model for AI application companies — are they more like SaaS (high gross margins, recurring revenue) or more like services (labour substitution, outcome-based pricing)?
- How does the geopolitical bifurcation (US vs. China AI ecosystems, export controls on chips) evolve, and what are the second-order effects on global AI development?
- Does the current capex supercycle resolve in a productive build-out (like telecoms infrastructure in the 1990s, which ultimately powered the internet) or an overbuilt asset base facing a demand shortfall?
- What does AGI mean for VC? If frontier labs are genuinely targeting artificial general intelligence, the return profile and timeline of those investments is qualitatively different from any prior software bet.

---

## Sub-sectors

This page covers AI as a sector-level phenomenon. The following sub-sector pages go deeper on each layer of the stack:

- **AI Stack** — a layer-by-layer breakdown from infrastructure through models, developer tooling, and applications, with specific investment dynamics and key players at each level
- **Enterprise Software** — the incumbent software layer being disrupted and augmented by AI; includes the SaaSmageddon thesis and the question of which software categories AI-native competitors will take
- **Developer Tools** — the tooling layer for engineers building AI-powered products; includes IDEs, coding assistants, testing frameworks, and deployment infrastructure
- **Cybersecurity** — AI as both a threat vector and a defensive capability; the fastest-growing category within security investment
- **Future of Work** — AI's effects on labour markets, productivity tools, HR tech, and the shifting geography of knowledge work

---

## Recommended Reading

**Foundational**
- "Attention Is All You Need" — Vaswani et al. (2017) — the Transformer paper
- "The Bitter Lesson" — Richard Sutton (2019) — the case for scale over human-designed AI features
- *The Coming Wave* — Mustafa Suleyman (2023) — an insider's account of AI's trajectory and risks

**Market & Investment**
- Menlo Ventures: *State of Generative AI in the Enterprise* (annual) — best bottoms-up market sizing
- OECD: *Venture Capital Investments in Artificial Intelligence through 2025* (2026)
- Sequoia Capital: "Generative AI's Act Two" — on the shift from infrastructure to applications
- Andreessen Horowitz: AI Canon — curated reading list on AI fundamentals and market dynamics

**Critical perspectives**
- Man Group: *The AI Bubble* (2025/2026) — sober analysis of the capex cycle and leverage dynamics
- Gary Marcus — ongoing sceptic; useful counterweight on capability limitations

**Ongoing**
- *Import AI* — Jack Clark (weekly newsletter on AI research and policy)
- *The Diff* — Byrne Hobart (macro and technology; recurring AI coverage)
- Stanford HAI: *AI Index* (annual) — the most comprehensive empirical survey of AI progress and investment