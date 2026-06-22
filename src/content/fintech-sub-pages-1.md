# Payments & Infrastructure

*Sub-sector of: Fintech*

---

## Definition

Payments and infrastructure covers the rails, protocols, and middleware that move money between parties: card network processing, real-time payment systems, cross-border transfers, embedded finance infrastructure, and the emerging stablecoin settlement layer. It is the most foundational sub-sector of fintech — every other financial product depends on a payment moving somewhere — and the one with the most durable infrastructure economics: high volumes, low margins per transaction, enormous switching costs.

---

## Market Structure

The payments layer has a well-established hierarchy. Card networks (Visa, Mastercard) sit at the top, setting rules and earning a small fee on every transaction globally — the most durable toll-booth business model in finance. Below them, payment processors and acquirers (Adyen, Worldpay, Fiserv) handle merchant acceptance and settlement. Above them, software-first payment platforms (Stripe, Checkout.com, Airwallex) have abstracted the complexity of payments infrastructure into developer-friendly APIs, making them the primary interface between modern internet companies and the underlying rails.

Stripe processed $1.4 trillion in 2024 with 38% year-over-year growth while achieving profitability — a landmark for a company long criticised for burning cash. Its acquisition of Bridge (stablecoin infrastructure) signals where it sees the next payment rail. Adyen (public, Amsterdam) remains the preferred choice for global enterprise merchants needing unified multi-market acquiring. Airwallex ($6.2B valuation) is the most compelling growth-stage player, building the global business account and payment infrastructure that multinational startups and SMEs need without requiring local banking relationships in each market.

**Real-time payments.** The shift from batch settlement (T+1 or T+2) to real-time payment rails is structurally underway. FedNow (US, launched 2023) and RTP (The Clearing House) are expanding bank participation. UK Faster Payments and SEPA Instant (Europe) are increasingly the default for domestic transfers. Real-time payment infrastructure has reached broad adoption; the competitive question has shifted from whether you offer instant settlement to how well your fraud detection and prevention architecture keeps pace.

**Stablecoins as the emerging rail.** In 2025, adjusted stablecoin transaction volumes grew 91% to $10.9 trillion, rivaling Visa's $14.2 trillion of annual payments volume. Real-world stablecoin payments volume doubled in 2025 to $400 billion, 60% of which is estimated to be B2B payments. Visa, Mastercard, Stripe, Ramp, Meta, Cloudflare, Klarna, Western Union, Intuit, Fiserv, Zelle, and PayPal have already integrated or announced plans to adopt stablecoin rails. The use cases are clearest in cross-border B2B payments (eliminating correspondent bank delays and FX markups), treasury management for multinationals, and SME marketplace payouts.

**Embedded finance.** Financial services embedded in non-financial platforms have gone from concept to default for many software companies. Shopify Capital, Uber's driver financial products, Airbnb's host insurance — these are all powered by infrastructure companies (Marqeta for card issuance, Stripe Treasury for banking-as-a-service, Unit for embedded banking). The BaaS infrastructure layer is maturing and consolidating after a wave of compliance failures at sponsor banks (Synapse, Blue Ridge Bank) tightened regulatory expectations.

---

## Key Companies

**Card networks:** Visa (public), Mastercard (public). **Processors:** Adyen (public), Worldpay (FIS/private), Fiserv (public). **API-first platforms:** Stripe (~$65B valuation, IPO pipeline), Checkout.com, Airwallex ($6.2B). **Cross-border:** Wise (public), Ripple, Payoneer (public). **Stablecoin infrastructure:** Bridge (Stripe), Circle (IPO 2025), BVNK, Paxos. **Embedded finance:** Marqeta (public), Unit, Railsr, Moov. **B2B spend management:** Ramp ($13.5B), Brex ($12B).

**Key investors:** Sequoia and Andreessen Horowitz active across the stack. Ribbit Capital (specialist fintech). Bessemer for infrastructure. QED Investors across payments and cross-border.

---

## Key Risks

**Regulatory compression on interchange.** European interchange caps have materially reduced neobank revenue per transaction; similar pressure in the US is a persistent risk for interchange-dependent business models. **Stablecoin GENIUS Act compliance complexity.** Full reserve requirements and licensing rules take effect January 2027; issuers need significant compliance infrastructure. **BaaS regulatory tightening.** Sponsor bank compliance failures have led regulators to scrutinise the BaaS model more carefully, adding friction for embedded finance infrastructure providers. **Hyperscaler entry.** AWS, Google, and Microsoft are all building payments infrastructure capabilities; the risk of hyperscaler commoditisation applies here as much as in SaaS.

---

## Open Questions

- Do stablecoins displace correspondent banking for cross-border B2B payments in the next 5 years, or do CBDCs capture that opportunity?
- Can Stripe maintain its premium positioning as the developer-default payment platform as Adyen moves downmarket and hyperscalers add payments APIs?
- Does the BaaS regulatory tightening create a consolidation opportunity (fewer, better-capitalised infrastructure providers) or a market contraction?

---

## Recommended Reading

- Bessemer Venture Partners: *Stablecoins: From DeFi Primitive to Global Financial Infrastructure* (2026) — the clearest investor framework for the stablecoin payment rail thesis
- Fintech Brainfood (Simon Taylor) — weekly; consistently the best analysis of payment rail dynamics
- JP Morgan Payments: *Fintech Infrastructure — Six Fronts for Payment Leaders* — enterprise perspective on real-time payments and AI fraud prevention

---