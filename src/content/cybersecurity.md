# Cybersecurity

*Sub-sector of: Enterprise & SaaS*

---

## Definition

Cybersecurity encompasses the tools, platforms, and services that protect organisations from digital threats: detecting and preventing breaches, managing identities and access, securing cloud environments, protecting endpoints and networks, and increasingly, governing the AI systems that are expanding the attack surface. It is one of the most durable investment categories in enterprise software — secular demand driven by an adversary that never stops improving — and the one category explicitly called out as structurally insulated from the SaaSmageddon repricing. The threat intelligence moat (continuous, telemetry-derived threat data accumulated across thousands of enterprise deployments) is something no AI agent can replicate from scratch.

The global cybersecurity market is projected to reach $248–350 billion in 2026, growing at approximately 12–14% CAGR through 2031. VC investment reached $18.7 billion in 2025 across 400+ deals — up 47% in funding dollars and 31% in rounds from 2024 — and is projected to reach $22.3 billion in 2026.

---

## History

The cybersecurity market has evolved through three distinct eras, each catalysed by a technology platform shift that expanded the attack surface:

**Perimeter security (1990s–2000s).** The original model: firewalls and antivirus protecting a defined network boundary. Symantec, McAfee, Check Point, and Cisco dominated. The model worked when enterprise IT was on-premise and the perimeter was legible. Cloud adoption dissolved it.

**Cloud-native security (2010s).** The shift to cloud, mobile, and SaaS eliminated the defined perimeter. The response was cloud-native security platforms built on behavioural analytics and AI-driven detection rather than signature-based rules. CrowdStrike (founded 2011) and Palo Alto Networks (founded 2005, transformed through acquisition) led this generation, along with Okta (identity), Zscaler (network security), and Wiz (cloud security, founded 2020, acquired by Google for $32B in 2025). The defining insight was that you cannot defend a perimeter that does not exist — you secure identities, workloads, and data instead.

**AI-expanded attack surface (2023–present).** Generative AI is simultaneously the most powerful threat amplification tool adversaries have ever had and the primary new attack surface enterprises are creating. Every AI agent, every LLM deployment, every copilot integration is a potential vector. Security is now two concurrent challenges: using AI to defend faster, and defending the AI systems themselves.

---

## Market Structure

Cybersecurity is consolidating faster than almost any other enterprise software category, driven by enterprise buyer fatigue with managing dozens of point solutions. The trend is toward platform vendors that unify multiple security functions under a single agent, data model, and console.

**The platform leaders.** Palo Alto Networks ($9.2B ARR, next-gen security ARR growing 32% YoY) is the broadest platform — network, cloud, SOC, AI application security, and identity all under one umbrella following its acquisition of CyberArk for $25B in July 2025. Its strategy of replacing point solutions with platform modules and offering "platformisation" discounts (free modules for customers who consolidate) has been controversial but effective at expanding wallet share. CrowdStrike ($5.25B ARR, 24% YoY growth, 29,000+ customers) takes an endpoint-first architecture approach: a single lightweight sensor feeds a unified cloud data lake, allowing every module to run without separate integration. Its recovery from the July 2024 global outage — which briefly threatened its market leadership — has been remarkable.

**Cloud security.** Wiz, acquired by Google for $32B in 2025, was the fastest-growing cybersecurity company in history before the acquisition. Its agentless cloud security scanning approach — no sensors required, connects to cloud APIs directly — democratised cloud security visibility and won enterprise customers at a pace that no prior security startup had matched. The acquisition gives Google a cloud security platform that competes directly with CrowdStrike and Palo Alto in their cloud security modules. Orca Security and Lacework are the remaining independent cloud security native players of scale.

**Identity.** Identity and access management (IAM) has become the most contested battleground in security — the principle that "identity is the new perimeter" has proven correct as credential theft remains the primary initial attack vector. Okta (public, $17B+ market cap) is the dominant independent identity provider; Microsoft Entra (formerly Azure AD) has the enterprise distribution advantage. CyberArk (acquired by Palo Alto for $25B) led privileged access management. The startup layer is active: Opal, Indent, and a wave of AI-native identity governance companies are attacking the access review and provisioning workflows that legacy identity tools handle badly.

**AI for Security vs. Security for AI.** An important distinction that the Return on Security annual report articulates clearly: 95%+ of companies marketed as "AI security" are using AI to accelerate existing security workflows (faster threat detection, automated triage, reduced analyst burden) rather than specifically securing AI systems. The distinction matters for investment analysis. AI for Security — applying LLMs and ML to SOC operations, threat intelligence, and vulnerability management — is the dominant and more immediate opportunity. Security for AI — protecting AI models, agent pipelines, and LLM deployments from prompt injection, data poisoning, and model theft — is the emerging category that will grow as AI infrastructure proliferates.

**The SOC transformation.** Security operations centres are being rebuilt around AI. The traditional SOC metric was "alerts reviewed"; the emerging metric is "cases closed autonomously." Autonomous SOC platforms that handle investigation and remediation end-to-end — not just alert enrichment — are where the most aggressive investment theses are forming. Simbian, Dropzone AI, and a cohort of AI-native SOC platforms are competing with CrowdStrike's Charlotte AI and Palo Alto's Cortex XSIAM for this redefined market.

**Israel as innovation hub.** Israel accounts for approximately 15% of global cybersecurity VC despite representing a fraction of global GDP, producing disproportionate category-creating companies: Check Point, CyberArk, Wiz, Snyk, Axonius, Cyera ($9B valuation, data security). The combination of IDF Unit 8200 alumni, a deeply networked security community, and a culture of adversarial thinking that treats every system as something to be broken has made Israel the second most important geography in security after the US.

---

## Sub-Sectors

**Identity & Access Management (IAM)** — who can access what, enforced at every layer. Okta, Microsoft Entra, CyberArk (Palo Alto), Opal, Indent.

**Endpoint Security** — protecting devices (laptops, servers, cloud workloads) from malware, ransomware, and lateral movement. CrowdStrike Falcon, Microsoft Defender, SentinelOne.

**Cloud Security** — securing cloud infrastructure, configurations, and workloads. Wiz (Google), Orca Security, Lacework, Prisma Cloud (Palo Alto).

**Network Security** — securing traffic, preventing intrusion, zero trust network access. Palo Alto Networks, Zscaler (public), Cloudflare One.

**Data Security** — classifying, monitoring, and protecting sensitive data across cloud environments. Cyera ($9B valuation), Varonis (public), BigID.

**Threat Intelligence** — adversary tracking, vulnerability research, and intelligence feeds. Recorded Future (acquired by Mastercard), Mandiant (Google), Flashpoint.

**Security Operations / SOC** — detection, investigation, and response operations. CrowdStrike Falcon, Palo Alto Cortex XSIAM, Simbian, Dropzone AI.

**Application & API Security** — securing code, APIs, and web applications. Snyk ($7B valuation, developer-first security), Veracode, Salt Security.

**Security for AI** — protecting AI models, pipelines, and agent deployments. Robust Intelligence (acquired by Cisco), Hidden Layer, Protect AI, Lumia Security.

**GRC & Compliance** — governance, risk, and compliance tooling. Drata, Vanta ($2.45B valuation), Secureframe.

---

## Business Models

Cybersecurity has some of the most durable business model characteristics in enterprise software. Threat intelligence accumulates with scale — more customers means more telemetry means better detection — creating a compounding data moat that improves the product as it grows. Switching costs are high: ripping out a security platform that is integrated across endpoints, identities, and cloud environments is a multi-year project, and the consequence of a gap in coverage during transition is a breach. These dynamics justify the premium multiples the category commands even amid broader SaaS repricing — security software multiples have held up materially better than horizontal SaaS.

The platform consolidation strategy (Palo Alto, CrowdStrike) is effectively a land-and-expand model with security as the land: win on one product, then replace adjacent point solutions with platform modules at incremental cost. The VC opportunity is in startups that find new attack surfaces (AI systems, agent pipelines) or new workflows (automated compliance, AI-native SOC) before the platforms extend into them.

---

## Key Companies

**Platform leaders (public):** Palo Alto Networks ($9.2B ARR), CrowdStrike ($5.25B ARR), Zscaler, SentinelOne, Fortinet.

**Cloud security:** Wiz (Google, $32B acquisition), Orca Security, Lacework.

**Identity:** Okta (public), CyberArk (Palo Alto), Opal, Indent.

**Data security:** Cyera ($9B valuation), Varonis (public), BigID.

**GRC / Compliance:** Vanta ($2.45B valuation), Drata, Secureframe.

**AI-native SOC:** Simbian, Dropzone AI, Torq.

**Application security:** Snyk ($7B valuation), Salt Security, Noname Security.

**Security for AI:** Hidden Layer, Protect AI, Lumia Security.

**Key investors:** Sequoia (Wiz, Snyk), Insight Partners (most active by deal count), Accel, YL Ventures (Israel-focused, Unit 8200 network), Ten Eleven Ventures (pure-play cyber VC), CrowdStrike Falcon Fund (strategic CVC).

---

## Key Trends

**Platform consolidation.** Enterprise buyers are actively reducing security vendor counts — from an average of 45 point solutions toward 3–5 platform relationships. This is the structural tailwind for CrowdStrike and Palo Alto, and the structural headwind for point-solution startups that cannot articulate why they belong on the short list.

**AI as a dual-use weapon.** AI is making attacks cheaper, faster, and more targeted — automated phishing at scale, AI-generated deepfakes for social engineering, LLM-powered vulnerability scanning. Simultaneously, AI is improving defence — faster threat detection, automated triage, and reduced mean time to respond. The attack-defence balance is the central question: is AI a net benefit to attackers or defenders?

**The AI attack surface.** Every enterprise AI deployment — copilots, agents, LLM APIs — is a new attack vector. Prompt injection (manipulating an AI agent to take malicious actions), shadow AI (employees using unapproved AI tools with enterprise data), and AI supply chain attacks (poisoned training data, compromised models) are the emerging threat categories that existing security platforms were not designed to address. Security for AI is the fastest-growing new category.

**Autonomous SOC.** The shift from analyst-assisted to fully autonomous investigation and response is the defining architectural evolution in security operations. MTTR (mean time to respond) measured in days is being compressed to minutes or seconds by AI-native SOC platforms. The human role shifts from triage to oversight of edge cases the autonomous system escalates.

**Regulatory acceleration.** NIS2 (EU), DORA (EU financial services), and the SEC cybersecurity disclosure rules (US) are creating mandatory compliance spending across European and US enterprises. Regulatory requirements are a structural demand driver that operates independently of the threat landscape — even organisations that feel secure must spend on compliance documentation and governance tooling.

**Geopolitical cyber.** Nation-state cyber activity — Russia, China, North Korea, Iran — is targeting critical infrastructure, financial systems, and supply chains at unprecedented scale. This is creating demand for threat intelligence and OT (operational technology) security that goes beyond traditional enterprise security buying centres.

---

## Bull Case

Cybersecurity is the most structurally durable investment category in enterprise software. Demand is adversarially driven — the threat never stops improving, so budgets never stop growing, even in downturns. The AI platform shift is expanding the attack surface dramatically, creating entirely new security categories (AI model security, agent governance, autonomous SOC) with no established incumbents. The threat intelligence moat compounds with scale in a way that few other software categories can match. And the regulatory tailwind (NIS2, DORA, SEC rules) creates mandatory spend that is largely independent of CIO discretion. Ninety-one percent of organisations plan to increase threat intelligence spending in 2026, even as broader software budgets come under pressure.

---

## Bear Case

Platform consolidation compresses the independent market faster than new categories emerge. If CrowdStrike and Palo Alto successfully absorb endpoint, cloud, identity, data security, and SOC into two platform relationships per enterprise, the addressable market for independent security startups narrows to greenfield categories that the platforms have not yet extended into — a window that typically lasts 18–36 months before acquisition or internal development closes it. The distinction between "AI for Security" and "Security for AI" also matters: most of the marketed innovation is the former (AI accelerating existing workflows), which is a product improvement, not a new market. The genuinely new market — securing AI systems themselves — is real but early, and its size depends on how quickly enterprises deploy AI in mission-critical, security-sensitive contexts.

---

## Open Questions

- Does the platform consolidation dynamic leave room for independent security companies at scale, or does the market converge toward 3–4 platform relationships per enterprise with everything else acquired or eliminated?
- Is AI a net benefit to attackers or defenders? The answer shapes whether security budgets grow faster or slower than the AI adoption curve.
- How quickly does Security for AI develop into a standalone category — and which of the current startups establishes the category-defining position before the platform players extend into it?
- What does the Wiz/Google acquisition mean for the independent cloud security market? Does Google's distribution advantage compress the independent cloud security startup opportunity, or does it validate the category and attract more capital?

---

## Recommended Reading

- Return on Security: *2025 State of the Cybersecurity Market* — the most analytically honest annual market review; particularly strong on separating genuine innovation from marketing noise
- Momentum Cyber: *Cybersecurity Almanac* (annual) — comprehensive deal and M&A data
- Gartner: *Magic Quadrant for Endpoint Protection* and *Magic Quadrant for Cloud Security* — the enterprise procurement reference that shapes buyer decisions and therefore competitive dynamics
- CISA advisories — primary source on nation-state threat activity and critical infrastructure vulnerabilities
- Risky Business (Patrick Gray) — the best security podcast for understanding the practitioner perspective on what actually works