# AI Compute / Hardware

*Sub-sector of: AI*

---

## Definition

AI compute and hardware encompasses the physical infrastructure required to train and deploy AI models: the chips that perform the computation, the data centres that house them, the networking that connects them, and the power infrastructure that runs them. It is the foundational layer of the AI stack — nothing above it exists without it.

The sector subdivides into four layers, each with distinct economics and competitive dynamics:

- **Semiconductors / AI accelerators** — the chips themselves (GPUs, ASICs, TPUs)
- **Data centre infrastructure** — facilities, servers, networking, cooling
- **GPU cloud / compute-as-a-service** — renting compute capacity by the hour or by the job
- **Power and energy infrastructure** — the electricity supply and grid connectivity that is increasingly the binding constraint

---

## Why Now (Compute-specific)

The current compute supercycle is driven by a specific technical dynamic: the scaling hypothesis. The dominant paradigm in frontier AI holds that model capability improves predictably with more compute, more data, and larger models. Whether or not this continues to hold at the frontier, it has been directionally correct for a decade, and it has produced an almost insatiable demand for GPU capacity.

The shift from training to inference is the defining transition of 2025–2026. Training runs are large, infrequent, and dominated by a small number of frontier labs. Inference — running models at scale for end users — is continuous, distributed, and growing faster as AI applications proliferate. This shift changes the hardware requirements: inference favours lower latency, higher throughput, and energy efficiency over raw training throughput, which is why purpose-built inference chips are attracting investment.

---

## Market Overview

Hyperscaler capital expenditure on AI infrastructure is running at a pace with no peacetime precedent. The five largest hyperscalers (Microsoft, Google, Amazon, Meta, plus the Stargate consortium) collectively spent roughly $448 billion on capex in 2025 — quadruple the 2022 baseline — and are projected to exceed $600 billion in 2026, with approximately 75% directed at AI infrastructure.

The data centre semiconductor market is projected to grow from $86.8 billion in 2024 to $265.8 billion by 2029. GPU cloud providers (non-hyperscaler compute rental) represent the most VC-relevant segment, with CoreWeave as the dominant independent player following its 2025 IPO.

Power is rapidly becoming the binding constraint. US data centre power demand is projected to reach approximately 76 GW by 2026, up from roughly 50 GW in 2024. Goldman Sachs projects global data centre power demand to rise 165% by 2030 versus 2023. Between 30% and 50% of data centre capacity planned for 2026 is expected to be delayed until 2028 or later due to power and grid constraints — making energy access as important a competitive moat as chip access.

---

## Core Market Structure

**NVIDIA's dominance — and its nature**

NVIDIA holds approximately 80–92% of the AI accelerator market, depending on how it is measured. Its position rests on two distinct foundations that are worth separating:

The first is hardware performance. NVIDIA's H100 and Blackwell GPU architectures set the benchmark for AI training throughput, and each new generation (Blackwell Ultra in H2 2025, Vera Rubin expected late 2026) extends the lead. The company spent over $18 billion on R&D in its most recent fiscal year.

The second — and more durable — is CUDA, the software ecosystem that underpins how AI models are written, optimised, and deployed. After more than 15 years, CUDA is deeply embedded in AI research and production workloads. Switching away from it is not simply a hardware swap; it requires rewriting software stacks that have been optimised for NVIDIA architectures. This is the real moat, and it is what makes NVIDIA harder to displace than the hardware performance gap alone would suggest.

**The challenger landscape**

Three categories of challenger are worth distinguishing:

*Established semiconductor players.* AMD is the most credible near-term alternative, with its MI300 and MI350 series achieving meaningful penetration at Meta and OpenAI for inference workloads. AMD benefits from its EPYC CPU strength as agentic AI demands higher CPU core counts. Intel remains a distant third, constrained by foundry and execution challenges.

*Hyperscaler custom silicon (ASICs).* Google (TPUs), Amazon (Trainium/Inferentia), Microsoft (Maia), and Meta are all building custom chips optimised for their specific workloads. Broadcom is the primary design partner, and is projected to control approximately 60% of the AI custom ASIC market by 2027. Custom ASICs offer superior energy efficiency for specific, well-defined workloads — inference at scale — at the cost of flexibility. ASIC shipments from cloud providers are projected to grow 44.6% in 2026 versus 16.1% for GPUs, signalling a structural shift at the hyperscaler level.

*Inference-specialised startups.* A wave of startups is targeting the inference market on the thesis that GPUs were not purpose-designed for it. Notable raises in 2026 include Cerebras ($1 billion), MatX ($500 million), Ayar Labs ($500 million), and Etched ($500 million) in the US; Axelera and Olix (both $200 million+) in Europe. Total AI chip startup funding in 2026 reached $8.3 billion globally. The investment thesis is plausible — inference workloads have different latency and throughput profiles than training — but the barriers to displacing NVIDIA's ecosystem remain substantial, and most challengers have not yet proven the proposition at scale.

**GPU cloud providers**

Below the hyperscalers sits a tier of independent GPU cloud companies — CoreWeave (IPO'd 2025), Lambda Labs, Together AI, Vast.ai — that rent NVIDIA capacity to AI companies that cannot or do not want to commit to hyperscaler contracts. These companies function more like infrastructure operators than technology companies: their moat is access to GPU supply (constrained by NVIDIA allocation), long-term power contracts, and relationships with frontier labs. CoreWeave's $14.2 billion multi-year agreement with Meta illustrates how hyperscaler offtake is the key underwriting mechanism.

---

## Business Models

**Chip design (fabless).** NVIDIA, AMD, and the startup challengers design chips but outsource fabrication to TSMC (overwhelmingly) and Samsung. Revenue is per-chip, with gross margins in the 70–80% range at NVIDIA's scale. The critical input is TSMC's advanced process nodes (3nm, 2nm), which creates a chokepoint: TSMC's capacity is finite, and allocation is a zero-sum competition.

**Hyperscaler capex.** The largest compute spenders are vertically integrating — building their own chips, owning their own data centres, and renting the surplus. This is not a VC-backable model directly, but it shapes the competitive environment for every company in the layer.

**Compute-as-a-service.** GPU cloud companies generate revenue on utilisation — hourly or per-token rates for GPU access. The economics look like real estate: high fixed costs (GPU procurement, data centre leases, power contracts), thin margins on utilisation, and significant operating leverage at scale. The key risk is GPU supply allocation and the possibility that hyperscaler spot capacity undercuts independent providers on price.

**Power and cooling infrastructure.** Data centre power demand is growing faster than the grid can supply it. This creates investment opportunities in: co-located power generation (natural gas, nuclear), grid interconnection and substations, liquid cooling (denser GPU clusters require cooling beyond air), and backup power systems. This layer is attracting private equity as much as VC, given the infrastructure-like return profile.

---

## Key Companies & Investors

**Chips:** NVIDIA (public, dominant), AMD (public, primary alternative), Broadcom (public, ASIC design), TSMC (public, primary fabricator), Cerebras, SambaNova, Groq (acquired by NVIDIA 2025), Etched, MatX, Tenstorrent (Jim Keller), Positron.

**European chips:** Axelera (Netherlands), Olix (UK), Optalysys, Fractile, Arago (France) — all at or approaching nine-figure funding rounds.

**GPU cloud:** CoreWeave (public), Lambda Labs, Together AI, Vast.ai.

**Data centre / power:** Vertiv (power and cooling infrastructure, public), Equinix (colocation, public), Digital Realty (colocation, public).

**Key investors:** Sequoia, Andreessen Horowitz, and Kleiner Perkins are active across the stack. The NATO Innovation Fund is backing European chip startups. Sovereign wealth funds (Temasek, QIA, PIF) are participating in the largest rounds directly.

---

## Key Trends

**Training to inference shift.** The centre of gravity of compute demand is moving from large, concentrated training runs to continuous, distributed inference. This reshapes the hardware requirements — inference favours efficiency and latency over raw throughput — and opens the market to purpose-built challengers.

**Custom silicon proliferation.** Hyperscalers are increasingly designing their own chips for their specific workloads, reducing dependence on NVIDIA for inference and creating a structural market for ASIC design services (primarily Broadcom). This does not threaten NVIDIA's training monopoly near-term, but it constrains its inference upside.

**Power as the new GPU.** The binding constraint on AI infrastructure is shifting from chip availability to power availability. Grid interconnection queues in the US run 5–7 years. Data centre projects are being delayed not by capital but by megawatts. This is creating investment opportunities in power generation, grid infrastructure, and energy efficiency — and a structural advantage for operators with long-term power contracts already in place.

**Edge and on-device inference.** As inference costs fall and models become more efficient, inference is moving closer to end users — onto laptops, phones, and industrial devices. Apple's Neural Engine, Qualcomm's Snapdragon AI capabilities, and NVIDIA's DGX Spark desktop system all point in this direction. Edge inference reduces latency and data transfer costs, and creates a new market for efficient, small-model chips.

**Geopolitics and export controls.** US export controls on advanced chips to China are a material structural factor. NVIDIA's H20 (a China-compliant chip) was subject to further restrictions in 2025. China's response — domestic chip development through Huawei and others, plus the shock of DeepSeek demonstrating near-frontier performance on constrained hardware — has accelerated the bifurcation of the global AI compute market into US-aligned and China-aligned ecosystems.

---

## Bull Case

Compute is the oil of the AI economy, and demand is structurally growing faster than supply can be built. The combination of training requirements, inference proliferation, and agentic AI (which is far more compute-intensive per user interaction than query-response models) creates a multi-year runway of demand growth. NVIDIA's CUDA moat has proven more durable than skeptics expected, and the inference-specialised challengers, even if they succeed, expand the total market rather than simply taking share. The infrastructure layer — power, data centres, networking — offers infrastructure-like durability with technology-like growth rates, which is an unusual combination.

---

## Bear Case

The compute supercycle could face three distinct disruption vectors. First, algorithmic efficiency: DeepSeek's January 2025 demonstration that near-frontier performance is achievable with far less compute than US frontier labs assumed was a warning shot. If model efficiency improves faster than demand grows, the economics of the infrastructure build-out deteriorate sharply. Second, the training-to-inference transition reduces the addressable market for high-margin training compute and opens the door to challengers better positioned for inference. Third, the physical infrastructure build-out faces genuine constraints — power grid timelines, community opposition, and supply chain bottlenecks — that could create a demand/supply mismatch in the other direction: more committed capital than deployable infrastructure.

At the venture level, the specific bear case is that the compute layer is increasingly dominated by hyperscalers and large private players with cost-of-capital advantages that startups cannot match. The addressable market for venture-backed compute companies may be narrower than the headline investment numbers suggest.

---

## Open Questions

- Does the scaling hypothesis continue to hold? If model capability improvements decelerate with scale, the case for ever-larger training runs weakens, and the composition of compute demand changes.
- Can any inference-specialised startup achieve the software ecosystem depth needed to challenge CUDA? Or do they remain niche, workload-specific solutions?
- How does the US-China chip bifurcation evolve? Does China develop a credible domestic alternative to NVIDIA, and what are the second-order effects on global AI development timelines?
- Is nuclear power the answer to the data centre energy problem? Several hyperscalers have signed agreements with nuclear operators; the timeline for new capacity is measured in years, not quarters.
- What happens to GPU cloud independents if hyperscalers use spot capacity to undercut them on price? Is there a durable independent market here, or does it consolidate into hyperscaler infrastructure?

---

## Recommended Reading

- Epoch AI: *Tracking AI Compute* — the most rigorous longitudinal dataset on training compute and hardware requirements
- OECD: *Competition in Artificial Intelligence Infrastructure* (2025) — detailed analysis of the supply chain and concentration risks
- Semianalysis (Dylan Patel) — the best independent research on semiconductor economics and the GPU market
- IEA: *Energy and AI* (2025) — on power demand projections and infrastructure constraints
- NVIDIA annual reports — worth reading directly; Jensen Huang's letters are unusually substantive