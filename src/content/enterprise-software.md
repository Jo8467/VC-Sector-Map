# Enterprise Software

*Sub-sector of: Enterprise & SaaS*

---

## Definition

Enterprise Software covers the incumbent horizontal SaaS layer — the platforms that have become the operational infrastructure of large organisations over the past two decades: CRM, ERP, HCM, data and analytics, workflow automation, and collaboration. These are not primarily VC investment targets — most are large public companies — but understanding this layer is essential context for every VC conversation about AI, because it defines what is being disrupted, what is being defended, and where the new category leaders are emerging.

The central dynamic in 2026 is bifurcation. Systems of record with deep data ownership and high switching costs (SAP, Oracle, Workday, Salesforce at the platform level) are adapting and recovering. Horizontal point solutions with thin moats (workflow tools, bolt-on analytics, basic automation) are under structural pressure from AI agents that replicate their core value proposition. The VC opportunity lies in identifying which categories AI is genuinely replacing (and backing the replacements) versus which categories AI is augmenting (and backing the augmented incumbents' challengers).

---

## The SaaSmageddon Context

The backdrop to this entire sector is the SaaS repricing that accelerated through late 2025 and early 2026. Software & Services as a sector is down approximately 14% year-to-date in mid-2026, while semiconductors are up 38%. The repricing wiped approximately $285 billion from software valuations at its trough. Seat-based pricing has fallen from 21% to 15% of vendors as a primary model within twelve months; 35% of enterprise builders have already replaced at least one SaaS tool with a custom internal AI build.

The important nuance: this is a repricing of growth assumptions, not a death of software. Contracts still renew. Enterprises still buy software. But budget that would have funded SaaS growth is now flowing into AI, and the multiple compression reflects lower expected growth, not zero growth. Public software valuations now reflect AI application risk above all else — design and engineering software (Autodesk, Adobe) and vertical AI-native applications trade at premium multiples; sales automation and horizontal point solutions trade at steep discounts. The enterprise software market was valued at approximately $182.5 billion in 2026, projected to reach $330.8 billion by 2035 — growth that continues, just more slowly and with different winners than before.

---

## CRM

Customer relationship management is the category most acutely exposed to AI disruption. The core workflow — logging calls, updating deal stages, tracking contacts — is precisely the kind of repetitive, data-entry-heavy task that AI agents can automate entirely. Sales automation multiples sit well below the broader SaaS average for this reason.

Salesforce ($172B market cap, down 25% over the past 52 weeks as of mid-2026) is the defining example of an incumbent navigating existential pressure through platform expansion. Its response — Agentforce (AI agents for sales, service, and marketing), Data Cloud (unified customer data platform), and the acquisitions of Informatica and Regrello — is a bet that CRM evolves into an "agentic enterprise" platform rather than being replaced by one. The strategy has merit: Salesforce's data moat (years of customer interaction data across its installed base) is genuinely hard to replicate. But the stock's performance reflects investor uncertainty about whether the transition is fast enough.

The VC opportunity is at the edges of CRM rather than its core. Clay ($1.25B valuation) is the clearest example: it attacks the research, personalisation, and enrichment workflows that sit outside Salesforce's data model — unstructured signals from web, social, and email that legacy CRM was never designed to capture. AI-native sales intelligence (Apollo, Common Room) and outbound automation platforms are growing at the expense of traditional CRM seat licences. The pattern: startups win by attacking workflows the incumbent doesn't own, not by displacing the system of record directly.

---

## ERP & Finance

ERP is the most defensible category in enterprise software — and the slowest to change. SAP and Oracle together control the majority of global ERP spend; SAP's S/4HANA migration (forcing enterprises off on-premise to cloud) is generating sustained implementation spend that will run through the late 2020s. The switching costs are real: if SAP goes down, factories stop. If Oracle ERP fails, financials break. These systems are not being replaced; they are being abstracted.

The AI opportunity in ERP is not disruption but augmentation — AI agents that sit above the ERP layer, interpreting its data and automating the workflows around it without touching the core system. Workday ($40B+ market cap) is the HCM and financial management leader for mid-to-large enterprises; it is adding AI capabilities but faces pressure from below (Rippling) and from AI-native finance tooling (Ramp, Brex, Zip at the spend management layer).

The VC opportunity is in the AI-native finance layer: expense management and corporate cards with AI-native workflows (Ramp at $13.5B valuation, Brex at $12B), procurement automation (Zip, Coupa alternatives), and revenue operations tooling. These attack the workflows around ERP without requiring displacement of the core system — a much lower-friction entry point.

---

## HR Tech

HR software spans the full employee lifecycle: recruiting, onboarding, payroll, benefits, performance management, and offboarding. The incumbent layer (Workday for enterprise, BambooHR/HiBob for mid-market) is under pressure from platform consolidators and AI-native point solutions simultaneously.

Rippling ($13.5B valuation) is the most interesting structural challenger: it is rebuilding HR, IT, and finance as a unified operating system rather than three separate tools, with deep automation across the employee lifecycle. Its "Employee Graph" architecture — a single data model connecting HR status to IT access provisioning, device management, and payroll in real time — creates switching costs that go beyond any individual module. Forty-two percent HR and payroll efficiency gains (Forrester) are the kind of ROI that justifies premium pricing and drives enterprise consolidation.

The AI-native disruption in HR is most acute in recruiting (AI screening, interview intelligence — HireVue, Ashby, Gem) and performance management (AI-driven feedback synthesis, skills mapping). The deeper question is whether AI reduces headcount in HR functions themselves — which would shrink the TAM for HR software even as it improves the product.

---

## Data & Analytics

Data and analytics infrastructure is covered in depth in the MLOps & AI Infrastructure sub-page under the AI Stack. The key points for the enterprise software context:

Snowflake (public) and Databricks ($134B valuation, IPO anticipated) are the two dominant modern data platforms, competing on cloud data warehouse versus data lakehouse architecture with increasingly overlapping capabilities. Both are adding AI and ML capabilities to their platforms; Databricks' acquisition of Tecton and its MosaicML heritage make it the more AI-native of the two.

The VC opportunity here has largely been captured at the platform level. The greenfield is in the application layer above data platforms: AI-native business intelligence (ThoughtSpot, Sigma), data observability (Monte Carlo, Bigeye), and the emerging category of "AI analysts" that turn natural language questions into data insights without requiring SQL expertise. The convergence of BI and AI is making traditional dashboard-centric analytics tools (Tableau, Looker, Power BI) feel increasingly dated.

---

## Business Process Automation

This category covers the tooling that automates repetitive workflows across enterprise systems: RPA (robotic process automation), iPaaS (integration platform as a service), and the emerging agentic automation layer that is superseding both.

RPA — the prior generation of automation — is under acute pressure. UiPath (public, $8B market cap) and Automation Anywhere built businesses on automating human behaviour at the UI layer: bots that click buttons, fill forms, and move data between systems. AI agents make this approach largely obsolete. You do not need a bot to click buttons on a screen when an agent can use the API directly, understand context, and handle exceptions. UiPath's response is a pivot toward "agentic automation" — combining its workflow orchestration heritage with LLM-based reasoning — but the transition is uncertain and the stock reflects it.

iPaaS (Zapier, Make, MuleSoft, Boomi) is in a more ambiguous position. Workflow automation and integration remain genuinely necessary; the question is whether the tools become simpler (natural language workflow building, as Zapier is attempting) or get absorbed into AI agent platforms. The VC opportunity is in AI-native workflow automation — n8n, Relay.app, and similar tools that are building workflow orchestration for agentic systems rather than trying to extend legacy automation platforms.

---

## Collaboration

Collaboration software is the most commoditised category in enterprise software — and the most Microsoft-dominated. Microsoft Teams (320M+ monthly active users) won the synchronous collaboration market during COVID and has not lost it. Slack (Salesforce) holds a strong position in developer-heavy and startup environments. Zoom remains the video standard for external meetings.

The VC opportunity in collaboration is narrow because the category is structurally dominated by platform players with distribution advantages that are nearly impossible to overcome. The interesting adjacent categories are: AI-native meeting intelligence (Granola, Fireflies, Otter.ai — capturing, summarising, and acting on meeting content), async video (Loom, acquired by Atlassian) and document collaboration (Notion as the clearest AI-augmented challenger to Confluence and Google Docs).

The broader question for collaboration is whether AI reduces meeting load — by handling more communication autonomously — which would actually shrink the addressable market for synchronous collaboration tools even as it creates new markets for async AI communication infrastructure.

---

## Vertical SaaS

The prior generation of vertical software — companies that built SaaS for specific industries before the AI wave — represents both a threat and an opportunity in the current market. Veeva (pharma, $50B market cap), Procore (construction, $15B market cap), Toast (restaurants), Mindbody (fitness), and dozens of others built strong positions on deep workflow integration and domain expertise that general-purpose horizontal SaaS could not replicate.

These incumbents now face the same disruption from AI-native vertical challengers that they once posed to the legacy on-premise software vendors they displaced. The pattern is repeating: AI-native startups (covered in the Vertical AI sub-page) are attacking the workflows that vertical SaaS owns, with better models, outcome-based pricing, and lighter implementation burden. The incumbents' defence is the data layer — years of proprietary operational data that AI-native startups cannot easily replicate — and the switching costs embedded in mission-critical workflows.

The VC question: which vertical SaaS categories are early enough in their AI-native disruption cycle that a startup can still establish a leadership position, and which are already contested by well-funded AI-native companies that have captured the narrative?

---

## Key Trends

**The great unbundling and rebundling.** AI agents are unbundling the point solutions that grew up around core systems of record — replacing individual tools (expense management, contract review, customer support) with agents that perform the same workflow. Simultaneously, platform incumbents (Salesforce, ServiceNow, Microsoft) are rebundling by adding agentic capabilities to their platforms. The mid-market of horizontal SaaS — too small to be a platform, too generic to be defensible — is the most exposed.

**Outcome-based pricing as the new contract structure.** Forty percent of enterprise SaaS spend is projected to shift to usage-, agent-, or outcome-based pricing by 2030 (Gartner). This transition is already happening: seat-based licensing is falling as a primary model, hybrid models are surging. The companies that lead this transition — building the measurement and governance infrastructure to charge for outcomes — gain pricing power; those that resist face both competitive pressure and contract renegotiation from procurement.

**M&A as the primary exit path.** 2025 was the strongest year for enterprise SaaS M&A since 2021, with corporate M&A surging 168.5% QoQ in Q4 alone. Strategics are acquiring AI capability rather than building it; sponsors are consolidating categories. This creates a realistic exit path for vertical AI companies even below IPO scale, which changes the return math for early-stage investors.

**The agent operating system thesis.** Deloitte forecasts the emergence of an "enterprise AI operating system" — a governance and orchestration layer that sits above existing enterprise software and coordinates AI agents across functions. Microsoft (Copilot Studio), Salesforce (Agentforce), and ServiceNow (Now Assist) are each attempting to own this layer. If one of them succeeds, the value of point solutions below the orchestration layer compresses further.

---

## Bull Case

Enterprise software is not dying — it is being rebuilt. The companies that successfully navigate the transition from seat-based SaaS to AI-native, outcome-based platforms will emerge more valuable than their predecessors, with larger revenue per customer and deeper switching costs. The M&A wave creates liquidity for founders and investors before the public markets are ready to value AI-native enterprise companies correctly. And the sheer scale of enterprise software spend ($182.5B market in 2026) means that even modest share shifts toward AI-native challengers represent large absolute revenue opportunities.

---

## Bear Case

The SaaSmageddon repricing may be a leading indicator rather than an overreaction. If AI agents genuinely replace the workflows that 40% of enterprise SaaS licences support by 2030, the revenue base of the incumbent layer contracts materially. The VC opportunity in enterprise software challengers requires those challengers to either achieve platform status (hard) or exit to strategics (dependent on M&A appetite) — neither of which is guaranteed. And the outcome-based pricing transition, while compelling in theory, is operationally complex and creates revenue unpredictability that makes the category harder to fund at scale.

---

## Open Questions

- Does the "enterprise AI operating system" thesis resolve in favour of Microsoft, Salesforce, or ServiceNow — or does a new entrant own the orchestration layer?
- Which horizontal SaaS categories are genuinely being replaced by AI agents (RPA, basic analytics, generic workflow tools) versus which are being augmented and extended?
- What is the sustainable multiple for AI-native enterprise software in a world where the business model is still transitioning from seat-based to outcome-based?
- Does the M&A wave of 2025–2026 represent a durable exit environment for enterprise software startups, or is it a cyclical spike driven by incumbent anxiety?

---

## Recommended Reading

- Sapphire Ventures: *2026 Software × AI Report* — the most comprehensive analysis of the SaaSmageddon dynamic and enterprise software valuation
- Bain: *Will Agentic AI Disrupt SaaS?* (Technology Report 2025) — framework for which categories are vulnerable vs. defensible
- SVB/First Citizens: *State of Enterprise Software 2026* — bottoms-up survey of VC-backed enterprise software companies on pricing model transition
- PitchBook: *Q4 2025 Enterprise SaaS M&A Review* — data on the M&A wave and what categories are attracting acquirers
- Multiples.vc — live public comp data for SaaS valuation multiples by category; essential for understanding how the market is pricing AI disruption risk across sub-sectors