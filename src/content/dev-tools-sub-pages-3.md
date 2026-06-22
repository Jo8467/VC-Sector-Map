# MLOps & AI Infrastructure

*Sub-sector of: AI / AI Stack / Dev Tools & Agents*

---

## Definition

MLOps (Machine Learning Operations) is the engineering discipline that covers the full lifecycle of AI and ML systems beyond their initial training: data pipelines, experiment tracking, model versioning, deployment automation, feature engineering, and the governance infrastructure that makes AI systems reproducible, auditable, and manageable at enterprise scale. LLMOps is the emerging subset specifically addressing the unique challenges of large language models in production — prompt versioning, cost management, context management, and non-deterministic output handling.

This sub-sector covers the infrastructure tooling layer: not the models themselves, not the observability layer (covered separately), but the engineering plumbing that makes it possible to build, version, deploy, and maintain AI systems reliably.

---

## Market Structure

The MLOps market ($2.4B in 2025, projected $56.6B by 2035 at 37% CAGR) is undergoing consolidation after years of fragmentation. The general-purpose MLOps platform era is contracting — many earlier players have exited, been acquired, or pivoted to narrower niches. The market is reorganising around a smaller number of well-capitalised platforms with clearer value propositions.

**Data and AI platforms.** Databricks is the dominant enterprise-grade platform: $5.4B ARR in Q1 2026 with 65% YoY growth, $5B Series F at $134B valuation, preparing for what would be one of the largest technology IPOs in history. Its acquisition of Tecton (feature store, August 2025) signals intent to own the full ML infrastructure stack from data ingestion to model deployment. Databricks wins where the workload requires managing large-scale data pipelines alongside model training and AI deployment in a governed environment. Snowflake competes from a data warehouse heritage; Google's BigQuery is growing fastest of the three by some measures.

**Experiment tracking and model management.** Weights & Biases is the research favourite — team dashboards, hyperparameter sweep automation, rich visualisation — but was acquired by CoreWeave in 2025, a notable move that vertically integrates experiment tracking with GPU infrastructure. MLflow (open-source, primarily through Databricks) is the most widely adopted open-source alternative. The category is maturing: most ML teams have some form of experiment tracking; the differentiation is now at the enterprise governance and LLMOps extension layer.

**Model distribution and open-source hub.** Hugging Face ($4.5B valuation) is the de facto distribution layer for open-weight models — the central repository where Llama, Mistral, Qwen, and DeepSeek are distributed with versioning, model cards, and evaluation results. Over 400,000 models hosted; 84% open-source. Its Inference Endpoints give developers managed deployment of any Hub model. Hugging Face's strategic position is unusual: it is infrastructure that the entire open-weight ecosystem depends on, yet it is independent of any single lab.

**Inference serving.** vLLM (open-source, now commercialised by Inferact) is the default self-hosted serving framework for LLM inference, supporting continuous batching, tensor parallelism, and OpenAI-compatible APIs. SGLang is faster for multi-turn and structured output workloads. Fireworks AI ($4B valuation, Lightspeed-led $250M Series C) is the leading commercial inference optimisation platform. Together AI ($3.3B valuation, $305M round) combines infrastructure with model serving.

**Vector databases.** The RAG (retrieval-augmented generation) wave drove rapid growth in vector databases: Pinecone, Weaviate, Qdrant, Chroma, pgvector. The category is crowding and commoditising — pgvector (PostgreSQL extension) handles most standard RAG use cases at zero additional cost, compressing the market for standalone vector databases toward specialised high-scale use cases.

**The LLMOps shift.** Traditional MLOps was built around deterministic models with defined inputs and outputs. LLMs require a different operational posture: prompts need version control and A/B testing; "correctness" is often subjective and requires evaluation infrastructure; a single inference call can cost 100× a traditional ML prediction, requiring active cost management; and outputs are non-deterministic, making regression testing fundamentally different. This is driving investment in LLMOps-specific tooling distinct from traditional MLOps platforms.

---

## Business Models

Open-source with commercial enterprise tiers is the dominant playbook: Databricks (MLflow open-source, Databricks platform paid), Hugging Face (Hub open, Inference Endpoints and Enterprise paid), vLLM (open-source, Inferact commercial). The risk for pure-play vendors is hyperscaler commoditisation — AWS SageMaker, Google Vertex AI, and Azure ML all offer managed MLOps as part of their cloud platform, making it hard for independent vendors to charge meaningful premiums for undifferentiated capabilities. The survivors are either deeply integrated data platforms (Databricks), developer-beloved open-source projects with enterprise extensions, or specialists in categories the hyperscalers haven't commoditised yet.

---

## Key Companies

**Platforms:** Databricks ($134B valuation), Snowflake (public), Google Vertex AI, AWS SageMaker, Azure ML.

**Experiment tracking:** Weights & Biases (acquired by CoreWeave), MLflow (open-source/Databricks), Neptune.ai.

**Model distribution:** Hugging Face ($4.5B valuation), Replicate.

**Inference serving:** vLLM/Inferact, Fireworks AI ($4B valuation), Together AI ($3.3B valuation), Modal ($2.5B valuation), Baseten.

**Vector databases:** Pinecone, Weaviate, Qdrant, Chroma (most use cases converging on pgvector).

**Feature stores / data pipelines:** Tecton (acquired by Databricks), Feast (open-source).

---

## Key Risks

**Hyperscaler commoditisation.** AWS, Google, and Azure are packaging MLOps capabilities into their cloud platforms at no additional cost. Pure-play vendors need a differentiated reason to exist. **Consolidation.** The MLOps market is contracting around a smaller number of winners — category losers will exit or be acqui-hired. **LLMOps is partially cannibalising MLOps.** The skills, tooling, and workflows for LLMs differ enough from traditional ML that new category leaders may emerge from scratch rather than from incumbent MLOps vendors extending upward.

---

## Open Questions

- Does Databricks' planned IPO validate the enterprise AI infrastructure platform thesis, and at what multiple?
- Can vector database companies establish defensible positions before pgvector commoditises the standard use case?
- Will LLMOps converge with observability (see next page) into a unified AI operations category, or remain distinct disciplines?

---

## Recommended Reading

- LakeFS: *State of Data and AI Engineering 2025* — honest assessment of MLOps consolidation and what's actually used in production
- Databricks blog — the best primary source on data and AI platform evolution
- Hugging Face blog — open-source model ecosystem signals

---