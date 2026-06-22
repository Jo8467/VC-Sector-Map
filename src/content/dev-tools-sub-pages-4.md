# Observability & Reliability

*Sub-sector of: AI / AI Stack / Dev Tools & Agents*

---

## Definition

Observability & Reliability covers the tooling that makes AI systems in production trustworthy, debuggable, and governable: LLM tracing and monitoring, evaluation frameworks, red-teaming and safety testing, guardrails, and runtime intervention. The category answers a fundamental question that traditional software observability does not: it is not enough to know that the model responded — you need to know whether the response was good, safe, accurate, and consistent with what you intended.

This is distinct from MLOps (which covers the deployment pipeline) and from AI safety as a research discipline. It is the operational layer: production systems need continuous evaluation and intervention mechanisms, not just pre-deployment assurance.

---

## Market Structure

The category is early-stage and fragmented, splitting into distinct niches rather than converging on a platform — a pattern typical of infrastructure markets before a dominant standard emerges.

**LLM Observability / Tracing.** The infrastructure for recording what AI systems are doing: tracing individual agent steps and tool calls, logging inputs and outputs, tracking latency and cost. 89% of organisations with production agents have implemented some form of observability; 62% have detailed step-level tracing. This is becoming table stakes rather than a differentiator. Key players: Langfuse (most widely deployed self-hosted tracing, open-source), Helicone (lightweight gateway with cost/latency visibility), Datadog LLM Monitoring (for teams already on Datadog), Arize/Phoenix (open-source observability with broader evaluation capabilities).

**Evaluation frameworks.** The tooling for measuring whether AI outputs are actually good: offline evaluation on test sets, online evaluation on production traces, LLM-as-judge scoring, human-in-the-loop review. Only 52% of organisations with production agents run structured evaluations — a meaningful gap given that 89% have observability. This gap is where the most interesting investment opportunity sits. Key players: Braintrust ($80M round at $800M valuation, early 2026 — the clearest recent signal on category conviction), LangSmith (LangChain ecosystem), Patronus AI (hallucination and regulated-industry focus), Galileo, Confident AI.

**Red-teaming and safety testing.** Pre-deployment adversarial testing to find vulnerabilities before they reach production users. Promptfoo is the leading open-source red-teaming tool (a16z-backed). The category includes automated jailbreak testing, prompt injection detection, and compliance scanning. Regulatory requirements under the EU AI Act are creating enterprise procurement demand for formal safety testing as a pre-deployment gate.

**Guardrails and runtime control.** Intervention at execution time: filtering outputs, enforcing policies, blocking unsafe actions, maintaining audit trails. The market is moving from pre-deployment assurance toward runtime control as the locus of investment. Noma Security, WitnessAI, NeMo Guardrails (NVIDIA), and a wave of agent-specific security startups (Lumia Security, JetStream, OpenBox AI) target this layer. For agentic systems specifically, the question is not just "was this output safe?" but "should this agent be allowed to take this action?" — a harder problem requiring runtime intervention rather than output filtering.

**The regulatory catalyst.** The EU AI Act's August 2026 deadline for high-risk AI system compliance is the most concrete near-term driver of enterprise demand. Organisations deploying AI in healthcare, employment, financial services, and law enforcement need audit trails, explainability, and human oversight mechanisms as legal requirements. Gartner projects LLM observability investments to reach 50% of GenAI deployments by 2028, up from 15% today.

**The trust deficit as tailwind.** Developer trust in AI output has fallen from 70%+ in 2023 to 29% in 2026. AI-assisted code contains 2.74× more vulnerabilities than human-written code. These are not reasons to avoid AI — they are reasons that every serious enterprise AI deployment needs an evaluation and reliability layer. The trust problem creates durable demand for this sub-sector.

---

## Business Models

The category is moving toward enterprise platform licensing as regulatory requirements create procurement-level demand. Earlier tools monetised via SaaS (per seat, per evaluation run); the newer motion is compliance and governance platforms with larger ACV and longer sales cycles. Open-source as distribution (Langfuse, Phoenix/Arize, Promptfoo) remains important for developer adoption, with commercial tiers for enterprise features, managed hosting, and regulated-industry-specific capabilities.

---

## Key Companies

**Observability/tracing:** Langfuse (open-source, self-hostable), Arize AI/Phoenix ($70M Series C, open-source angle), Helicone, Datadog LLM Monitoring.

**Evaluation:** Braintrust ($800M valuation), LangSmith (LangChain), Patronus AI, Galileo, Confident AI.

**Red-teaming:** Promptfoo (a16z-backed), LMArena (a16z-backed).

**Guardrails/runtime:** NVIDIA NeMo Guardrails, Noma Security, WitnessAI, Lumia Security.

**Key investors:** Andreessen Horowitz (Braintrust, Promptfoo, LMArena — deliberately spread across evaluation, red-teaming, and observability), Insight Partners.

---

## Key Risks

**Hyperscaler integration.** Datadog, Splunk, and cloud providers are adding LLM observability features to their existing platforms. The question is whether AI-specific observability depth justifies a separate tool or gets absorbed. **Category fragmentation.** The split between tracing, evaluation, red-teaming, and guardrails may consolidate into two or three platforms or remain permanently specialised — the outcome is not yet clear. **Regulatory timing risk.** If enterprise AI adoption slows or regulatory enforcement is weaker than anticipated, demand for governance tooling follows.

---

## Open Questions

- Does the observability/evaluation/guardrails category consolidate into a platform (like Datadog did for infrastructure observability), or remain fragmented by niche indefinitely?
- What is the right evaluation framework for long-horizon agentic systems, where "was this multi-step task completed correctly?" is fundamentally harder than "was this single output accurate?"
- How does the EU AI Act enforcement in practice — and US state-level legislation — shape enterprise procurement of safety and governance tooling?

---

## Recommended Reading

- New Market Pitch: *AI Safety Startup Funding 2025–2026* — the most granular funding dataset for this sub-sector
- LangChain: *State of Agent Engineering* — includes detailed observability and evaluation adoption data
- Gartner: *LLM Observability and Explainable AI* press release (March 2026) — enterprise investment projections
- OWASP Top 10 for Agentic Apps — the emerging security framework for agent-specific vulnerabilities