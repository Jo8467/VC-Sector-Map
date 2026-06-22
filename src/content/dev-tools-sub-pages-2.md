# Agentic Software

*Sub-sector of: AI / AI Stack / Dev Tools & Agents*

---

## Definition

Agentic Software is the infrastructure layer for building AI systems that act autonomously across multiple steps, tools, and systems. It encompasses agent frameworks (the libraries developers use to build agents), orchestration infrastructure (how multiple agents are coordinated), protocol standards (how agents communicate with external tools and each other), and the emerging class of autonomous software engineers that represent the most advanced expression of the category.

The distinction from AI Coding is one of architecture: coding tools augment individual developer workflows; agentic software builds systems that operate continuously, take actions with real-world consequences, and coordinate across multiple AI instances. The shift from "AI that assists" to "AI that acts" is the defining transition of 2026.

---

## Market Structure

The agentic software layer subdivides into three distinct competitive arenas:

**Frameworks and orchestration.** The open-source layer where developers assemble agent systems. LangChain/LangGraph is the clear leader — $125M Series B at $1.25B valuation (October 2025), LangGraph v1.0 as the default runtime for stateful multi-agent workflows, LangSmith for observability. Microsoft's Agent Framework (unified successor to AutoGen and Semantic Kernel, Q1 2026) is the enterprise alternative for .NET and Azure-native teams. CrewAI has strong mindshare for role-based multi-agent prototypes and ease of setup. OpenAI's Agents SDK (February 2026) is provider-agnostic, supporting 100+ LLMs. The consolidation signal is meaningful: Microsoft and OpenAI both deprecated or merged earlier frameworks into unified SDKs, suggesting the era of framework proliferation is ending and standardisation is beginning.

**Protocol and connectivity.** The most strategically important layer. MCP (Model Context Protocol, Anthropic) has become the near-universal standard for agent-to-tool connectivity — 97M installs by March 2026, embraced by OpenAI, Microsoft, Google, and donated to the Linux Foundation's Agentic AI Foundation alongside OpenAI's AGENTS.md. Protocol ownership is historically one of the most durable competitive positions in technology. Google's competing A2A (Agent-to-Agent) protocol has 50+ technology partners but faces an uphill battle against MCP's installed base. Browserbase ($40M, $300M valuation) has emerged as critical infrastructure for web-browsing agents specifically. Composio provides tool integration infrastructure (the connectors that allow agents to take actions across third-party software).

**Autonomous agent platforms.** The commercial product layer: systems that complete entire workflows rather than assisting with individual tasks. Cognition AI (Devin) leads at ~$26B valuation and ~$492M ARR — the clearest proof that autonomous software engineering is a real commercial category. Replit's AI Agent ($650M+, $3B valuation) targets a different wedge: non-technical users building full-stack applications through natural language. Sierra (Bret Taylor) builds customer-facing agents for enterprise workflows. These platforms differ from coding tools in that they target outcome-based pricing (paying for completed work) rather than seat licences.

**The ROI signal.** Average ROI on agentic AI deployments is 171% (192% in US enterprises) — 3× higher than traditional automation. Customer service ($0.25–$0.50 per AI interaction vs. $3–$6 for humans) and coding are the two clearest beachheads. Finance (85% adoption) and manufacturing (77%) lead by industry.

---

## Business Models

Frameworks are predominantly open-source with commercial enterprise tiers (LangChain's playbook mirrors HashiCorp). Autonomous agent platforms are moving toward outcome-based pricing — charging per completed task or per unit of work done — which aligns better with the value delivered but complicates revenue predictability. This is a meaningful pricing innovation: if an agent can replace a contractor doing ten hours of work, seat-based pricing underprices the value captured.

---

## Key Companies

**Frameworks:** LangChain/LangGraph ($1.25B valuation), Microsoft Agent Framework, OpenAI Agents SDK, CrewAI (50,000+ GitHub stars), LlamaIndex, Google ADK, Pydantic AI.

**Protocol/connectivity:** Anthropic MCP (standard), Browserbase, Composio.

**Autonomous platforms:** Cognition AI/Devin ($26B valuation, ~$492M ARR), Replit ($3B valuation), Sierra (Bret Taylor), All Hands AI (OpenHands), Factory AI, Poolside, Magic.

---

## Key Risks

**Reliability gap.** 57% of organisations have agents in production, but quality is the primary deployment barrier (cited by 32%). Agents that fail unpredictably or take irreversible wrong actions are worse than no agents. The "demo to production" gap is larger in agentic systems than in any prior software category. **Platform encroachment.** Foundation model labs are building agent frameworks directly (Claude Agent SDK, OpenAI Agents SDK) that compete with independent framework providers. **Protocol fragmentation.** MCP has strong momentum but is not guaranteed to remain universal — if Google's A2A gains adoption, the ecosystem bifurcates. **Valuation risk.** Cognition AI's $26B valuation at ~$492M ARR implies a ~53× revenue multiple. Sustaining that multiple requires sustained growth and proof that autonomous software engineering scales beyond early adopters.

---

## Open Questions

- Does the framework layer commoditise as hyperscalers bundle orchestration into their AI platforms?
- Can MCP maintain universal standard status, or does the ecosystem fragment between Anthropic/OpenAI and Google protocols?
- What is the appropriate governance model for agents that take irreversible actions — and who is liable when they go wrong?
- Does outcome-based pricing become the dominant model for agentic platforms, and if so, what does that do to revenue predictability and VC return profiles?

---

## Recommended Reading

- LangChain: *State of Agent Engineering* (2025) — the most comprehensive production survey
- New Market Pitch: *Top Startups in the Agentic AI Market* — best funding and valuation data
- a16z: various essays on the shift from copilots to agents

---