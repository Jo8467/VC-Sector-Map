# Developer Tools

*Sub-sector of: Enterprise & SaaS*

---

## Definition

Developer Tools covers the software infrastructure that engineering teams use to build, ship, and maintain software: version control, CI/CD pipelines, cloud infrastructure, databases, containerisation, testing, monitoring, and incident response. It is distinct from the AI-native developer tooling covered in the Dev Tools & Agents sub-pages under the AI Stack (AI Coding, Agentic Software, MLOps, Observability & Reliability), which address the new layer being built on top of this foundation. Classic developer infrastructure is the substrate; AI-native tools are what is being built on it.

For VC purposes, this distinction matters. Classic developer infrastructure is largely a mature, consolidated market dominated by public companies, hyperscaler bundles, and open-source projects. The primary VC opportunity in developer tooling in 2026 is in the AI-native layer, not here. This page covers the classic layer for context and flags where genuine VC opportunity still exists at the edges.

The sub-sectors covered here each have their own nested page:
- **Cloud** — hyperscaler infrastructure and the independent cloud market
- **Databases** — relational, NoSQL, and AI-native data stores
- **DevOps** — CI/CD, version control, and software delivery
- **Observability & Reliability** — *see AI Stack / Dev Tools & Agents for the AI-native treatment; this page notes the classic infrastructure layer only*

---

## Market Structure

**Version control and code collaboration.** GitHub (Microsoft) is the dominant platform with 100M+ developers, having won the network-effects war decisively. GitLab (public) holds a strong position among enterprises that prefer self-hosted or full DevSecOps platform deployments. The category is mature and effectively a duopoly. The interesting AI layer is already covered — GitHub Copilot, Claude Code, Cursor — and lives in the AI Stack section.

**CI/CD and build infrastructure.** CircleCI, Jenkins (open-source), GitHub Actions (bundled), GitLab CI, and Buildkite are the main players. GitHub Actions' bundling with the dominant version control platform is steadily compressing the independent CI/CD market — the same hyperscaler bundling dynamic that affects most classic dev tools categories. Harness ($3.7B valuation) is the most VC-relevant player, positioned as an AI-native software delivery platform that goes beyond CI/CD into feature flags, cost management, and chaos engineering.

**Containerisation and orchestration.** Docker and Kubernetes have won their respective categories and are now infrastructure standards rather than competitive markets. The investment opportunity is in the tooling around Kubernetes — platform engineering, developer experience layers (Backstage, Port), and internal developer platforms that abstract Kubernetes complexity for application developers. This "platform engineering" category is nascent and genuinely interesting: as engineering organisations scale, the cost of each developer managing their own infrastructure becomes prohibitive, creating demand for internal platforms that standardise deployment, observability, and security.

**Testing and QA.** A category in transition. Traditional testing tools (Selenium, Cypress, Playwright for end-to-end; Jest for unit testing) are being augmented and partially replaced by AI-native testing (Momentic, Autify, QA.tech) that can generate, run, and maintain tests autonomously. This is covered more fully in the AI Coding and Observability pages; the point here is that the traditional testing market is contracting as AI automates test generation.

**Monitoring and incident response.** Datadog (public, $30B+ market cap) is the dominant cloud monitoring platform — infrastructure, APM, logs, and increasingly AI/LLM observability. PagerDuty handles incident response and on-call management. New Relic (taken private, $6.5B by Francisco Partners and TPG) and Dynatrace compete. The category is mature at the infrastructure layer and the primary growth opportunity is in AI-specific monitoring, which is covered in the Observability & Reliability sub-page.

**API management and developer portals.** Postman ($5.6B valuation) is the standard for API development and testing; Kong for API gateway management. The category is consolidating; the interesting adjacent opportunity is in AI API management — routing, rate limiting, cost management, and observability for LLM API calls, which a wave of startups (Helicone, Portkey, Braintrust) are addressing and which sits in the Observability & Reliability sub-page.

**Low-code / no-code.** Retool ($3.2B valuation) for internal tool building, Webflow for website creation, Bubble for application development. The category's original promise — enabling non-engineers to build software — is being largely superseded by AI coding tools that are making it faster for engineers to build things directly than for non-engineers to use visual builders. The interesting survivors are those repositioning around AI-assisted building rather than visual drag-and-drop.

---

## Cloud

Cloud infrastructure is the foundational layer of modern software — the compute, storage, networking, and managed services that everything else runs on. AWS, Azure, and GCP are the market, collectively controlling approximately 65% of global cloud infrastructure spend ($270B+ market in 2025). They are not VC targets, but they shape everything that is: every developer tool, every SaaS company, and every AI application runs on one of the three hyperscalers, which gives them structural leverage over pricing, bundling, and distribution across the entire stack.

The independent cloud opportunity exists in the gaps the hyperscalers leave: multi-cloud management and FinOps (cloud cost optimisation), where Cloudability, CloudHealth, and a wave of AI-native FinOps startups compete; edge computing and low-latency infrastructure, where Cloudflare ($30B+ market cap) is the dominant independent player; and sovereign or on-premise cloud requirements driven by EU data residency regulations, where OVHcloud (France) and Hetzner hold meaningful positions. Cloudflare Workers in particular is worth noting as an infrastructure play that has moved from CDN into a genuine developer platform — serverless compute, AI inference at the edge, and R2 object storage — with a developer community that rivals the hyperscalers on certain workloads.

The AI-specific cloud story — GPU cloud, data centre power constraints, hyperscaler capex — is covered in detail in the AI Hardware / Compute page.

---

## Databases

Databases are the persistence layer of software — how data is stored, retrieved, and queried. The category spans several distinct markets with different competitive dynamics and VC implications.

**Relational (SQL).** PostgreSQL has become the de facto standard for new application development — open-source, battle-tested, extensible. Neon ($1B+ valuation) is the leading serverless Postgres provider, offering branching (instant database copies for development and testing) that makes Postgres genuinely developer-native for the cloud era. Supabase ($2B valuation) is the open-source Firebase alternative built on Postgres, winning among developers who want a full backend-as-a-service with a relational foundation. PlanetScale (MySQL-based, acquired by HubSpot) pioneered database branching workflows. The VC thesis here is that serverless and branching architectures unlock new developer use cases that managed RDS and Cloud SQL cannot serve.

**NoSQL.** MongoDB (public, $20B+ market cap) dominates document databases and has successfully transitioned from open-source to cloud-native (Atlas). Redis is the standard for caching and real-time data. The NoSQL wave is largely over as a category — the interesting investment is in what comes next rather than in the established players.

**Vector databases.** Covered in MLOps & AI Infrastructure. The category is crowding rapidly; pgvector (PostgreSQL extension) handles most standard RAG use cases at zero additional cost, compressing the market for standalone vector databases toward high-scale specialists.

**NewSQL and distributed databases.** CockroachDB ($5B valuation) and PlanetScale pioneered globally distributed SQL databases with Postgres compatibility. The use case — globally consistent relational data across regions — is real but niche enough that the category has not scaled as fast as early investors hoped.

**AI-native databases.** The emerging frontier: databases designed around AI workloads from the ground up, handling unstructured data, embeddings, and structured data in a unified store. This is early and contested; most existing databases are adding AI features rather than being replaced, but the architectural question of what a database looks like when AI is the primary consumer rather than a human-written SQL query is genuinely open.

---

## DevOps

DevOps is a practice as much as a product category — the cultural and technical movement toward faster, more automated software delivery through tighter integration of development and operations. As a product market it encompasses version control, CI/CD, infrastructure-as-code, and the broader software delivery lifecycle.

**Version control and code collaboration.** GitHub (Microsoft, 100M+ developers) won the network-effects war decisively. GitLab (public) holds a strong position among enterprises preferring self-hosted or full DevSecOps platform deployments. The category is a mature duopoly; the interesting AI layer (Copilot, Claude Code, Cursor) is covered in the AI Stack.

**CI/CD and build infrastructure.** CircleCI, Jenkins (open-source), GitHub Actions (bundled into GitHub), GitLab CI, and Buildkite are the main players. GitHub Actions' bundling with the dominant version control platform is steadily compressing the independent CI/CD market. Harness ($3.7B valuation) is the most VC-relevant player, positioned as an AI-native software delivery platform spanning CI/CD, feature flags, cost management, and chaos engineering.

**Infrastructure-as-code.** Terraform (HashiCorp, acquired by IBM for $6.4B in 2024) is the dominant IaC tool; Pulumi is the developer-friendly alternative using general-purpose programming languages rather than HCL. The HashiCorp acquisition and subsequent licence change (BSL) created an opening for OpenTofu (open-source Terraform fork) and accelerated Pulumi's enterprise momentum.

**Containerisation and orchestration.** Docker and Kubernetes have won their respective categories and are now infrastructure standards rather than competitive markets. The investment opportunity is in tooling around Kubernetes — platform engineering, developer experience layers, and internal developer platforms.

---

## The Platform Engineering Opportunity

The most interesting VC thesis in classic developer infrastructure in 2026 is platform engineering: the internal teams and tools that build the "paved roads" — standardised deployment patterns, self-service infrastructure, security guardrails — that allow application developers to ship without managing infrastructure directly.

As engineering organisations scale and AI coding tools dramatically increase the volume of code being written and deployed, the platform engineering layer becomes more important, not less. More code, shipped faster, by agents as well as humans, requires more robust deployment infrastructure, better testing automation, and clearer governance. Backstage (open-source, Spotify) is the dominant framework for internal developer portals; Port is the leading commercial alternative. This is a category where the VC opportunity is real and underpopulated relative to the attention paid to AI application tooling.

---

## Key Companies

**Cloud:** AWS (Amazon), Azure (Microsoft), GCP (Google), Cloudflare (public, ~$30B), OVHcloud (France).

**Databases:** Neon ($1B+ valuation), Supabase ($2B valuation), MongoDB (public), CockroachDB ($5B valuation), Redis (acquired by Redis Labs), PlanetScale (acquired by HubSpot).

**Version control:** GitHub (Microsoft), GitLab (public).

**CI/CD and DevOps:** Harness ($3.7B valuation), GitHub Actions, CircleCI, Buildkite, Pulumi.

**IaC:** HashiCorp/Terraform (IBM), Pulumi, OpenTofu (open-source).

**Monitoring:** Datadog (public), Dynatrace (public), New Relic (private).

**Platform engineering / IDP:** Backstage (open-source/Spotify), Port, Cortex, Humanitec.

**Low-code:** Retool ($3.2B), Webflow, Bubble, Lovable (AI-native).

**Testing:** Playwright/Cypress (open-source), Momentic, QA.tech (AI-native, covered in AI Coding).

**Key investors:** Sequoia and a16z active across the category historically. IVP, Insight Partners for growth-stage developer tools. Unusual Ventures most active at early-stage in platform engineering. Amplify Partners focuses specifically on developer infrastructure.

---

## Key Risks

**Hyperscaler bundling.** GitHub Actions, AWS CodePipeline, Google Cloud Build, and Azure DevOps are all bundled into cloud platform agreements. The independent market for CI/CD, monitoring, and deployment tooling faces continuous compression as hyperscalers add comparable features to their platforms at no additional cost. **AI disintermediation.** AI coding tools that generate, test, and deploy code autonomously reduce the number of manual developer workflow steps that traditional dev tools are designed to support. A world where 80% of code is written by agents is a world where some classic developer tooling categories shrink. **Open-source commoditisation.** Many classic dev tools categories are anchored by open-source projects (Jenkins, Kubernetes, Playwright, MLflow) that make it hard for commercial vendors to charge for undifferentiated capabilities.

---

## Relationship to AI Stack Pages

This page covers the classic, non-AI-native developer infrastructure layer and its nested sub-pages (Cloud, Databases, DevOps). The following AI Stack sub-pages cover the AI-native developer tooling built on top of it:

- **AI Coding** — AI-powered coding tools from autocomplete to agentic software engineers
- **Agentic Software** — frameworks and orchestration for autonomous AI agents
- **MLOps & AI Infrastructure** — the data and model management pipeline
- **Observability & Reliability** — LLM tracing, evaluation, and runtime governance (note: classic infrastructure monitoring — Datadog, PagerDuty — is covered in the DevOps section above)

Readers interested in the primary VC opportunity in developer tooling should start with those pages. This page and its sub-pages provide the incumbent landscape context.

---

## Recommended Reading

- The Pragmatic Engineer (Gergely Orosz) — the most credible independent source on developer tool adoption and market dynamics; essential reading for understanding what engineers actually use vs. what gets funded
- Thoughtworks: *Technology Radar* (biannual) — the best map of emerging vs. mature developer technologies
- CNCF: *Cloud Native Survey* (annual) — data on Kubernetes and cloud native tooling adoption across the industry