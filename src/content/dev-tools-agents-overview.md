# Infrastructure: Dev Tools & Agents

*Sub-sector of: AI / AI Stack*

---

## Definition

Dev Tools & Agents is the infrastructure layer between foundation models and end-user applications. It encompasses the tools that engineers and organisations use to build, deploy, evaluate, and govern AI-powered systems: coding assistants and agentic development environments, agent frameworks and orchestration infrastructure, and the observability, evaluation, and safety tooling that makes AI systems reliable enough to run in production.

The layer is defined by its customer: developers and AI engineering teams, not end users. Its products are inputs to the creation of AI applications, not finished applications themselves. This makes it analogous to prior developer infrastructure cycles — databases, cloud DevOps, API tooling — where the infrastructure layer proved highly durable and sticky once embedded in engineering workflows.

The three sub-sectors covered here are:

- **AI Coding** — tools that augment or automate software development, from autocomplete to fully agentic software engineers
- **Agentic Software** — the frameworks, runtimes, and orchestration infrastructure for building autonomous AI agents that act across systems
- **AI Safety / Eval** — observability, evaluation, red-teaming, guardrails, and governance tooling for AI systems in production

---

## Why Now

Three forces are making the developer infrastructure layer investable right now in a way it was not two years ago.

**AI in production is hard.** The initial wave of AI adoption consisted largely of experiments and pilots. As enterprises move AI from demos to production — serving real customers, making consequential decisions, running continuously — the engineering challenges multiply. Production AI systems need to be monitored, evaluated, debugged, secured, and governed, just like any other software. The tooling for this is still nascent, which creates a large greenfield opportunity.

**The shift from copilots to agents.** Early AI coding tools were glorified autocomplete — they suggested the next line of code. The category has moved rapidly toward agents that plan, execute, and iterate across entire codebases and tasks with minimal human direction. This shift increases the value delivered (and therefore the pricing power) of developer tools, while also raising the stakes for reliability and governance.

**Regulatory and enterprise compliance pressure.** The EU AI Act's full implementation through 2025–2026 and the patchwork of US state-level AI regulations have created genuine demand for AI governance infrastructure. Enterprises deploying AI in high-risk domains — healthcare, financial services, hiring, legal — need audit trails, explainability, and human oversight mechanisms. This is not optional compliance overhead; it is a precondition for enterprise adoption at scale.

---

## Market Overview

AI coding tools alone represent a $12.8 billion market in 2026, up from $5.1 billion in 2024, growing at roughly 50% per year. The AI-powered software development agent market was valued at $10.4 billion in 2025 and is projected to reach $149.6 billion by 2034 at a 39.5% CAGR — one of the faster growth projections in the sector map.

The MLOps and AI observability market was valued at $2.2 billion in 2025 and is projected to expand at 41.3% CAGR through 2033. The AI safety and evaluation market is earlier-stage: the disclosed funding across 20 companies tracked in 2025–2026 totalled approximately $560 million, with AI evaluation tools leading by dollars (41% of capital) and AI risk platforms leading by deal count.

84% of developers now use or plan to use AI coding tools. 51% of professional developers use them daily. Over 46% of newly written code in 2026 is AI-assisted, projected to reach 60% by end of year. 57% of organisations have AI agents in production, with 89% having implemented some form of observability for those agents.

The category as a whole is at an inflection point: past the early-adopter phase, not yet fully industrialised. The tooling is maturing faster than the governance practices, which is where the investment opportunity is concentrated.

---

## Core Market Structure

The dev tools and agents layer has a more fragmented and contestable competitive structure than the compute or foundation model layers. There is no NVIDIA equivalent — no single player with a dominant platform position across the full stack. The competitive dynamics differ by sub-sector:

**AI Coding** is a three-tier market. At the top, Microsoft (GitHub Copilot, ~37% market share, 20M+ users) benefits from enterprise procurement dominance — large organisations default to Copilot because it integrates with existing Microsoft tooling. Below that, pure-play IDEs (Cursor at ~$500M ARR, Windsurf/Codeium) compete on developer experience and product velocity and are winning among individual developers and smaller teams. Foundation model labs (Claude Code at $1B ARR six months after general availability, OpenAI's Codex) are building directly into the category, leveraging their model quality as a distribution wedge. The interesting dynamic is that enterprise procurement and individual developer preference diverge sharply: large enterprises default to Copilot; startups and power users overwhelmingly prefer Claude Code and Cursor.

**Agentic Software** is earlier-stage and more fragmented. The infrastructure layer (frameworks for building multi-agent systems) is contested between open-source community projects (LangChain/LangGraph, CrewAI, AutoGen) and commercial platforms. The consolidation signal is meaningful: Microsoft merged AutoGen and Semantic Kernel into a single agent framework in Q1 2026; OpenAI deprecated Swarm and launched a provider-agnostic Agents SDK in February 2026. Fewer frameworks, more standardisation. Above the framework layer, pure-play agentic platforms (Cognition AI at $26B valuation and ~$492M ARR, Devin at $155M ARR trajectory) are building opinionated products for specific agentic workflows. MCP (Anthropic's Model Context Protocol, 97M installs by March 2026, now donated to the Linux Foundation) has emerged as the near-universal standard for agent-to-tool connectivity — a protocol play that, if it holds, represents significant ecosystem leverage for Anthropic.

**AI Safety / Eval** is the earliest-stage sub-sector and the most fragmented. The category is splitting into distinct niches rather than converging on a platform: Braintrust (evaluation workflows, $80M round at $800M valuation, early 2026), Arize/Phoenix (observability with open-source angle), Patronus AI (hallucination and regulated-industry focus), LangSmith (LangChain ecosystem), Promptfoo (red-teaming). The market is moving from pre-deployment assurance (model evaluation before launch) toward runtime control (monitoring, intervention, and audit trails for live systems). Agent oversight is the clearest demand centre: 89% of organisations with agents in production have implemented observability, but only 52% are running structured evaluations — a gap that will close as regulatory pressure increases.

**Incumbents and the platform question.** The central competitive risk for pure-play developer tool startups is platform encroachment. Foundation model labs (Anthropic with Claude Code, OpenAI with Codex and the Agents SDK) are building directly into the developer tool layer. Hyperscalers (Microsoft with Copilot and the Copilot SDK, Google with Gemini Code Assist, Amazon with Q Developer) have distribution advantages that are hard to overcome at enterprise scale. The pure-play startups' bet is that product velocity, developer love, and workflow depth outweigh distribution — a bet that has worked in prior developer tool cycles (JetBrains vs. Eclipse, Datadog vs. CloudWatch) but is not guaranteed here given how fast the foundation model labs are moving downstream.

---

## Business Models

**Seat-based SaaS.** The dominant model for coding tools: monthly or annual subscription per developer seat ($10–$40/month at consumer tier, negotiated enterprise pricing). High gross margins once model costs are managed. The key metric is developer NPS and daily active usage — low-friction, high-engagement tools win on retention. GitHub Copilot's 3.3% free-to-paid conversion signals that seat pricing requires genuine daily value delivery to convert.

**Usage-based / API.** Agent frameworks and evaluation platforms often charge based on usage: API calls, number of evaluations run, tokens processed. More aligned with value delivered but requires customer commitment to production scale before revenue is meaningful.

**Enterprise platform licensing.** Larger contracts for governance, compliance, and multi-team deployment. Higher ACV, longer sales cycles, procurement complexity. The evaluation and safety sub-sector is moving toward this model as regulatory requirements create procurement-level demand.

**Open-source + commercial.** Several players (Arize/Phoenix, LangSmith/LangChain, Langfuse) use open-source as a distribution strategy and monetise enterprise features, managed hosting, and support. This mirrors the successful playbook of HashiCorp, Elastic, and MongoDB from the prior developer infrastructure cycle — but carries the risk of a cloud provider forking and commoditising the open-source layer.

---

## Key Companies & Investors

**AI Coding:** GitHub Copilot (Microsoft), Cursor (~$500M ARR), Claude Code (Anthropic, $1B ARR), Windsurf/Codeium, Amazon Q Developer, Google Gemini Code Assist, Cognition AI (Devin, $26B valuation).

**Agentic Software:** LangChain/LangGraph, CrewAI, Autogen (Microsoft), OpenAI Agents SDK, Cognition AI, All Hands AI (OpenHands), Augment Code.

**AI Safety / Eval:** Braintrust ($800M valuation), Arize AI (Phoenix), Patronus AI, Galileo, LangSmith, Langfuse, Helicone, Promptfoo, Noma Security, WitnessAI.

**Key investors:** Andreessen Horowitz (Braintrust, Promptfoo, LMArena — exposed across red-teaming, evaluation, and observability), Insight Partners (Promptfoo, Darwin AI), Accel and Index active across European developer tool plays. The category is early enough that seed and Series A rounds dominate by count, but the largest rounds (Cognition AI's $1B Series D) signal that conviction at growth stage is forming.

---

## Key Trends

**Copilot to agent.** The defining transition: from AI that suggests code when asked to AI that autonomously completes tasks. Average coding agent session length increased from 4 minutes to 23 minutes between Q1 2025 and Q1 2026. Multi-file edits in Claude Code sessions went from 34% to 78% of sessions in the same period. Developers are not asking for functions; they are delegating features.

**Protocol standardisation.** MCP's rapid adoption (97M installs, embraced by OpenAI, Microsoft, Google) suggests the agentic infrastructure layer is consolidating around open standards faster than the application layer did. Protocol ownership is a powerful competitive position — whoever controls the standard for agent-to-tool connectivity influences the entire ecosystem above it.

**Observability as table stakes.** 89% of organisations with production agents have implemented observability. The category is maturing from logging (what happened) to evaluation (was it good?) to runtime control (intervene when it goes wrong). Gartner projects LLM observability investments will reach 50% of GenAI deployments by 2028, up from 15% today.

**The trust deficit.** Developer trust in AI tool output has fallen from 70%+ in 2023 to 29% in 2026, per Stack Overflow's Developer Survey. AI-generated code contains 2.74× more vulnerabilities than human-written code, with 45% of AI code samples failing security tests. This is not a reason to avoid the category — it is the reason the safety and eval sub-sector exists and has durable demand.

**The platform question.** Foundation model labs and hyperscalers are moving downstream into developer tools aggressively. The next 12–18 months will reveal whether pure-play developer tool companies can establish defensible positions before distribution advantages compress their margins.

---

## Bull Case

Developer infrastructure is one of the most durable investment categories in software. Once a tool is embedded in an engineering team's daily workflow, switching costs are high — not because of lock-in mechanisms, but because the cognitive overhead of changing tools is real and developers are reluctant to disrupt productive workflows. The AI developer tool category is being built at a moment of genuine paradigm shift: the move from writing code to orchestrating agents is as significant as the move from on-premise to cloud, and the tooling required to manage that shift (evaluation, observability, governance, agent frameworks) will be embedded infrastructure for the next decade. The regulatory tailwind from the EU AI Act and US state laws creates durable enterprise demand for safety and governance tooling that is not cyclical.

---

## Bear Case

The core risk is platform compression from both directions. Foundation model labs building developer tools have model quality as a distribution wedge that pure-play tools cannot match — if Claude Code or OpenAI Codex is materially better because it uses the best underlying model with the tightest integration, the pure-play advantage in UX narrows. From the other direction, hyperscalers have enterprise distribution that individual tools cannot replicate. The pure-play window may be shorter than prior developer tool cycles. Additionally, the trust deficit in AI-generated code is real: a METR randomised controlled trial found AI tools made experienced developers 19% *slower* on familiar codebases, contradicting self-reported productivity gains. If the productivity narrative weakens, enterprise willingness to pay at current price points comes under pressure.

---

## Open Questions

- Does the developer tool layer consolidate around a small number of platforms (Microsoft, Anthropic, Google), or does it remain fragmented with strong pure-play companies at each layer?
- Can MCP maintain its position as the universal agent connectivity standard, or does fragmentation reassert itself as OpenAI, Google, and others build competing protocols?
- What is the right evaluation framework for agentic systems that take irreversible real-world actions? The eval tooling for single-turn LLM outputs is reasonably mature; for long-horizon agents, it is not.
- How does the developer job market evolve as AI coding tools mature? If agents can handle 80% of implementation work, what does the demand curve for software engineers look like in five years, and what does that mean for the TAM of developer tools?
- Does the AI safety / eval category consolidate into a platform, or remain fragmented by niche (red-teaming vs. observability vs. governance vs. regulated-industry-specific)?

---

## Sub-sectors

- **AI Coding** — the market for AI-powered coding tools, from autocomplete to agentic software engineers; competitive dynamics between IDE-native tools, foundation model labs, and hyperscalers
- **Agentic Software** — the infrastructure for building autonomous AI agents: frameworks, orchestration, runtimes, and the emerging standard protocols for agent-to-tool connectivity
- **AI Safety / Eval** — observability, evaluation, red-teaming, guardrails, and governance tooling; the infrastructure layer that makes AI systems trustworthy enough for production deployment in regulated environments

---

## Recommended Reading

- Menlo Ventures: *2025 State of Generative AI in the Enterprise* — best data on enterprise AI tool adoption and spending
- LangChain: *State of Agent Engineering* (2025/2026) — the most comprehensive survey of how organisations are building and deploying agents
- The Pragmatic Engineer (Gergely Orosz): *AI Tooling for Software Engineers in 2026* — ground-level view of developer tool adoption
- Anthropic: *2026 Agentic Coding Trends Report* — data on how coding agent usage is evolving
- a16z: *The Developer Tool Playbook* — on what makes developer infrastructure companies durable
- Gartner: *LLM Observability and Explainable AI* (2026) — enterprise governance requirements and the trust layer