## Databases

Databases are the persistence layer of software — how data is stored, retrieved, and queried. The category spans several distinct markets with different competitive dynamics and VC implications.

**Relational (SQL).** PostgreSQL has become the de facto standard for new application development — open-source, battle-tested, extensible. Neon ($1B+ valuation) is the leading serverless Postgres provider, offering branching (instant database copies for development and testing) that makes Postgres genuinely developer-native for the cloud era. Supabase ($2B valuation) is the open-source Firebase alternative built on Postgres, winning among developers who want a full backend-as-a-service with a relational foundation. PlanetScale (MySQL-based, acquired by HubSpot) pioneered database branching workflows. The VC thesis here is that serverless and branching architectures unlock new developer use cases that managed RDS and Cloud SQL cannot serve.

**NoSQL.** MongoDB (public, $20B+ market cap) dominates document databases and has successfully transitioned from open-source to cloud-native (Atlas). Redis is the standard for caching and real-time data. The NoSQL wave is largely over as a category — the interesting investment is in what comes next rather than in the established players.

**Vector databases.** Covered in MLOps & AI Infrastructure. The category is crowding rapidly; pgvector (PostgreSQL extension) handles most standard RAG use cases at zero additional cost, compressing the market for standalone vector databases toward high-scale specialists.

**NewSQL and distributed databases.** CockroachDB ($5B valuation) and PlanetScale pioneered globally distributed SQL databases with Postgres compatibility. The use case — globally consistent relational data across regions — is real but niche enough that the category has not scaled as fast as early investors hoped.

**AI-native databases.** The emerging frontier: databases designed around AI workloads from the ground up, handling unstructured data, embeddings, and structured data in a unified store. This is early and contested; most existing databases are adding AI features rather than being replaced, but the architectural question of what a database looks like when AI is the primary consumer rather than a human-written SQL query is genuinely open.

---