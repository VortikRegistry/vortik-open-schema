<!-- AUTO-GENERATED:START -->
# builder — Sources

## Overview

This document compiles source context and terminology support for the Vortik semantic anchor associated with `buildermarket.eth`.

It supports the machine-readable schema set and human-readable documentation set of the **Vortik Semantic Registry**.

This document is a research-support artifact. It is not an official Ethereum protocol specification.

---

## Registry Metadata

- **Registry:** vortik-semantic-registry
- **Registry version:** 0.6.5
- **Registry ID:** `buildermarket`
- **Associated ENS:** `buildermarket.eth`
- **Canonical term:** builder
- **Classification:** deprecated
- **Status:** research
- **Status label:** deprecated
- **Stage:** research
- **Type:** misaligned_abstraction
- **Market priority:** low
- **Visibility:** background

---

## Semantic Classification

Legacy, broad, or market-oriented abstraction with reduced precision relative to protocol-native terminology.

---

## Type Interpretation

Broad abstraction retained for comparison but not treated as canonical.

---

## Registry Role

legacy market framing displaced by the protocol-native builder role under ePBS and more precise proposer-builder coordination terminology

---

## Linked Files

- **Anchor document:** `anchors/buildermarket.md`
- **Schema:** `schemas/buildermarket/0.1-research/schema.json`

---

## Naming Context

- **ENS anchor:** `buildermarket.eth`
- **Canonical term:** builder

The ENS name is treated as a semantic entry point.

The canonical term is treated as the technical reference used by the registry.

If the ENS name and canonical term diverge, the mismatch should be documented in the corresponding anchor document and schema naming fields.

---

## Source Policy

Sources should prioritize:

- primary EIPs
- official specifications
- client or implementation references
- Ethereum research discussions
- protocol roadmap materials
- directly relevant technical documents

Avoid treating social commentary, price speculation, or unsupported market claims as formal sources.

---

## Maintenance Notes

This section is generated from `registry.json`.

Do not manually edit the auto-generated section unless the generation script is being changed.

Curated references and source notes should be placed in the protected section below.
<!-- AUTO-GENERATED:END -->

<!-- MANUAL-SOURCES:START -->
## Curated References

- [EIP-7732 — Enshrined Proposer-Builder Separation](https://eips.ethereum.org/EIPS/eip-7732): specifies the builder role, payload bids, proposer payments, and payload reveal duties.
- [EIP-8282 — Builder Execution Requests](https://eips.ethereum.org/EIPS/eip-8282): specifies builder deposit, top-up, and exit request paths.
- [EIP-7773 — Glamsterdam](https://eips.ethereum.org/EIPS/eip-7773): records the scheduled fork set, including EIP-7732 and EIP-8282.

## Source Notes

**Reviewed: 2026-12-15.** EIP-7732 and EIP-8282 are in Last Call and Scheduled for Inclusion in Glamsterdam. The builder remains a concrete protocol role in these designs; builder bidding and competition are not declared obsolete by ePBS.

Vortik's retained `deprecated` classification concerns its broad market abstraction and ENS-to-canonical naming model. It is an editorial registry classification, not an Ethereum deprecation notice or evidence that builder competition is declining. The sources define specific roles and interfaces; they do not establish an official `buildermarket.eth` namespace.
<!-- MANUAL-SOURCES:END -->
