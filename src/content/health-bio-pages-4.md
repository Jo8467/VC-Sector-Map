# AI Drug Discovery

*Sub-sector of: Health & Bio / Biotech*

---

## Definition

AI Drug Discovery covers companies applying machine learning, foundation models, and laboratory automation to the pharmaceutical development pipeline: identifying disease targets, designing and optimising molecules, predicting safety and efficacy, and accelerating clinical development. The category is distinguished from broader biotech by its technical approach — computation-first rather than biology-first — and from healthtech by its output: a drug candidate rather than a software product.

The significance of the category goes beyond its current funding numbers. Drug discovery is one of the few domains where AI may genuinely compress a multi-decade physical process — historically 10–15 years from target identification to approval — rather than merely augmenting human productivity. If the thesis proves out, the economic and humanitarian implications are larger than almost any other AI application.

---

## Why Now

Three developments have converged to make AI drug discovery technically credible rather than speculative:

**AlphaFold and structural biology.** DeepMind's AlphaFold protein structure prediction model — which won the 2024 Nobel Prize in Chemistry for Demis Hassabis and John Jumper — solved a 50-year grand challenge in biology. Predicting how a protein folds from its amino acid sequence was previously intractable; AlphaFold does it accurately in seconds. This is the foundation layer for AI drug design: if you can predict protein structures, you can rationally design molecules that interact with them. AlphaFold 3 (2024) extended this to predict the structure of complexes between proteins, DNA, RNA, and small molecules — making drug-protein binding prediction tractable at scale.

**Generative models for molecular design.** The same generative AI techniques that produce text and images can be applied to molecules: generating novel chemical structures with specified properties, optimising existing molecules for improved potency or safety. Foundation models trained on the chemical space of known drugs and biological data can propose candidate molecules faster than traditional medicinal chemistry.

**Lab automation closing the data loop.** Robotic laboratory systems can now run thousands of experiments simultaneously, generating the experimental data needed to train and validate AI models. The combination of AI-proposed candidates + automated synthesis + high-throughput screening creates a continuous improvement loop that traditional drug discovery cannot match in throughput.

---

## Market Structure

The AI drug discovery capital stack is large and concentrated at the top. The largest single financing event was Xaira Therapeutics launching in April 2024 with more than $1 billion of committed capital. Isomorphic Labs (DeepMind spinout) raised $600 million in its first external round in March 2025, plus a deal book with Eli Lilly and Novartis worth nearly $3 billion in upfront and milestone value. Eikon Therapeutics raised $381 million in its February 2026 IPO, having accumulated $1.5 billion total. Recursion Pharmaceuticals (post-Exscientia acquisition, public) has $436 million in its IPO base plus substantial follow-ons.

**The technical approaches differ meaningfully:**

*Structure-based and protein design (Isomorphic, Chai Discovery).* Starting from protein structure prediction (AlphaFold heritage) and designing molecules that interact with specific targets. Isomorphic's approach uses "AI Science Factories" — specialised AI models feeding into automated lab robotics for continual drug discovery. Chai Discovery ($130M Series B, December 2025, $1.3B valuation, OpenAI-backed) focuses on AI-designed antibodies, with Pfizer's CSO on the board.

*Phenotypic and cellular AI (Recursion, insitro).* Rather than designing molecules based on known targets, these companies screen millions of compounds against cellular models and use AI to identify which compounds produce desired biological effects, even when the mechanism is unknown. Recursion (public) uses cell morphology imaging at massive scale. Insitro (Gilead-backed, $643M raised) uses ML on genomics and patient data to identify new drug targets.

*Platform-as-a-service (Cradle Bio, Schrödinger).* Rather than building a drug pipeline, some companies offer AI protein engineering and molecular design as a platform to pharma and biotech customers. Cradle Bio (Amsterdam, ~$102M raised) provides protein language models as SaaS. Schrödinger (public) sells physics-based computational chemistry platforms with AI integration.

**The pharma partnership model.** The dominant commercial structure at the frontier is not product revenue but partnership: AI drug discovery companies sign agreements with large pharmaceutical companies that pay upfront fees for access to specific programme rights, plus milestones tied to clinical progress. Isomorphic's Lilly and Novartis deals ($3B combined deal value) are the clearest example. This model provides near-term revenue without requiring the company to fund its own clinical trials, but it also caps upside relative to fully independent drug development.

---

## Key Companies

**Frontier labs:** Isomorphic Labs (DeepMind/Google, $600M, Lilly/Novartis partnerships), Xaira Therapeutics ($1B+), Chai Discovery ($1.3B valuation), Lila Sciences (NVIDIA-backed, $1.3B valuation).

**Public companies:** Recursion Pharmaceuticals (public, post-Exscientia), Schrödinger (public), Eikon Therapeutics (IPO February 2026).

**Funded private:** insitro ($643M, Gilead partnership), Iambic ($300M+), Genesis Therapeutics ($200M Series B), Enveda Biosciences.

**Platform / SaaS:** Cradle Bio (Amsterdam, $102M), EvolutionaryScale (protein design), Atomic AI (RNA structure).

**Key investors:** Flagship Pioneering, ARCH Venture Partners, Andreessen Horowitz Bio (a16z), GV (Google Ventures), Foresite Capital, Deerfield Management. Alphabet is both investor and spinout parent (Isomorphic). NVIDIA has backed multiple companies (Lila Sciences, Recursion) in its life science strategy.

---

## Key Risks

**The valley of death.** AI can accelerate the discovery and optimisation phases of drug development (target identification, lead generation, lead optimisation), but it cannot eliminate the clinical trial phase. A molecule that AI predicts to be safe and effective still has to be tested in humans. The 90% clinical trial failure rate is driven by biology, not information quality — and AI has not yet demonstrably changed that rate. The risk: AI drug discovery companies raise at extraordinary valuations based on the discovery pipeline, but the clinical readouts that will validate or invalidate those valuations are still 5–10 years away.

**Data quality and biological complexity.** AI models are only as good as their training data. Biological data is messy, context-dependent, and often generated in experimental conditions that don't replicate human physiology. The models that look impressive on benchmark tasks may fail when applied to the biological complexity of a specific human disease.

**Incumbent response.** Every major pharmaceutical company is now investing heavily in AI-powered drug discovery internally. Novartis, Roche, Pfizer, and AstraZeneca all have large AI teams. If the technology is genuinely transformative, incumbents have the resources to replicate it — which changes the competitive dynamics for pure-play AI drug discovery startups from moat-building to race dynamics.

---

## Open Questions

- Will AI drug discovery companies advance candidates through clinical trials successfully — and at what rate? The proof of the thesis is a drug that AI meaningfully accelerated reaching patients.
- Does the pharma partnership model (licensing programmes to big pharma) generate venture returns, or does it require companies to build and own their own clinical pipelines to fully capture value?
- How does AlphaFold's release as open-source infrastructure change the competitive dynamics — does it commoditise structure prediction as a capability and concentrate competition on the generation and optimisation layers above it?
- Can AI change the fundamental 90% failure rate of clinical trials by improving the selection of patient populations (biomarker-driven patient selection) rather than just improving the molecule itself?

---

## Recommended Reading

- Demis Hassabis Nobel Prize lecture (2024) — the best accessible account of AlphaFold's development and implications for biology
- On Healthcare: *The AI Drug Discovery Capital Stack in 2026* — the most granular analysis of funding, technical differentiation, and competitive positioning across the category
- Nature: AlphaFold 3 paper (2024) — the primary source on what the current state of structural biology AI can actually do
- Endpoints News — the best ongoing source for clinical trial readouts from AI-discovered drug candidates