<!-- AUTO-GENERATED:START -->
# fork-choice enforced inclusion lists (FOCIL) — Sources

## Overview

This document compiles source context and terminology support for the Vortik semantic anchor associated with `inclusionlist.eth`.

It supports the machine-readable schema set and human-readable documentation set of the **Vortik Semantic Registry**.

This document is a research-support artifact. It is not an official Ethereum protocol specification.

---

## Registry Metadata

- **Registry:** vortik-semantic-registry
- **Registry version:** 0.6.5
- **Registry ID:** `inclusionlist`
- **Associated ENS:** `inclusionlist.eth`
- **Canonical term:** fork-choice enforced inclusion lists (FOCIL)
- **Classification:** core
- **Status:** eip-active
- **Status label:** core
- **Stage:** canonical
- **Type:** constraint
- **Market priority:** high
- **Visibility:** featured

---

## Semantic Classification

Protocol-aligned anchor with strong semantic grounding.

---

## Type Interpretation

Constraint surface affecting coordination behavior.

---

## Registry Role

protocol-enforced inclusion constraint with fork-scoped relevance, validator committee enforcement, and direct alignment with FOCIL-style inclusion guarantees

---

## Linked Files

- **Anchor document:** `anchors/inclusionlist.md`
- **Schema:** `schemas/inclusionlist/0.1-draft/schema.json`

---

## Naming Context

- **ENS anchor:** `inclusionlist.eth`
- **Canonical term:** fork-choice enforced inclusion lists (FOCIL)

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

## Current follow-up — 2026-12-15

The revised EIP-7805 draft tests omitted transactions against gas and size limits. Fork choice can favor the empty branch without invalidating the beacon block. FOCIL remains declined for Hegotá. See the [source review](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-watch-alert-176-review-2026-12-15.md).

## Previous follow-up — 2026-12-11

[EIP-8081](https://eips.ethereum.org/EIPS/eip-8081#declined-for-inclusion) now puts FOCIL under Declined for Inclusion in Hegotá. EIP-7805 remains Draft; Frame Transaction remains scheduled separately. The Hegotá activation table is still empty. See the [December 11 source review](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-freshness-2026-12-11.md).

## Previous follow-up — 2026-11-29

ACDC #192 deferred a decision on removing FOCIL. The reviewed EIP-8081 still schedules FOCIL and Frame Transaction separately, with all three network dates blank. The December Hoodi configuration is for Glamsterdam. See the [29 November review and call timestamps](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-freshness-2026-11-29.md).

## Previous follow-up — 2026-11-19

[EIP-8081](https://eips.ethereum.org/EIPS/eip-8081) still lists both FOCIL and Frame Transaction for Hegotá without network dates. FOCIL remains Draft. The [ACDE #249 transcript](https://github.com/ethereum/pm/blob/27b51c935352cad737c76775f5cea2d3aca539a3/.github/ACDbot/artifacts/acde/2026-11-19_249/transcript_corrected.vtt) discusses a narrower scope but does not remove either proposal. See the [source review](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-freshness-2026-11-19.md).

## Previous follow-up — 2026-10-30

The [October 30 review](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-freshness-2026-10-30.md) supersedes earlier Hoodi scheduling notes: the [Foundation postponement](https://blog.ethereum.org/2026/10/22/glamsterdam-hoodi-delay) removes the October 26 activation with no replacement date. Selected EIP document states and fork assignments remain unchanged. EIP-7928 now explicitly requires minimal unsigned-integer RLP encoding for integer fields; addresses remain 20-byte strings. The dated notes below remain historical.


## Calendar follow-up — 2026-10-21

The [October 21 targeted review](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-freshness-2026-10-21.md) supersedes only the calendar discrepancy below: EIP-8081 now leaves all three activation rows empty, and EIP-7773 includes the announced Hoodi schedule. Other proposal states retain their dated review.

## Historical targeted follow-up — 2026-10-20

Read the [October 20 source review](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-freshness-2026-10-20.md) for the selected EIP states and the Hegotá calendar discrepancy. EIP-7732 and EIP-8282 remain Last Call and scheduled for Glamsterdam; FOCIL remains Draft and scheduled for Hegotá. The Foundation reports Glamsterdam activation on Sepolia and schedules Hoodi for October 26. Hegotá testnet dates are unverified because its meta EIP repeats those Glamsterdam dates. Earlier dated findings below are preserved as history.

## Curated References

- EIP-7805 — Fork-Choice Enforced Inclusion Lists  
  https://eips.ethereum.org/EIPS/eip-7805

- EIP-7773 — Hardfork Meta: Glamsterdam  
  https://eips.ethereum.org/EIPS/eip-7773

- EIP-8081 — Hardfork Meta: Hegotá  
  https://eips.ethereum.org/EIPS/eip-8081

- Ethereum Foundation — Checkpoint #9: Apr 2026  
  https://blog.ethereum.org/2026/04/10/checkpoint-9

- Ethereum Foundation — Soldøgn Interop Recap  
  https://blog.ethereum.org/2026/05/02/soldogn-interop-recap

- Ethereum Foundation — Protocol Cluster Updates: May 2026  
  https://blog.ethereum.org/2026/05/11/protocol-update-may-26

- Ethereum Research — Inclusion Lists and FOCIL-related discussions  
  https://ethresear.ch/

## Source Notes

Inclusion lists are treated by Vortik as a core protocol-facing constraint because they map directly to transaction inclusion guarantees and fork-choice enforced censorship-resistance mechanisms. EIP-7805 / FOCIL is the primary EIP source for this constraint surface.

Fork inclusion must be read with fork-specific context. As reviewed on 2026-09-30, EIP-7805 / FOCIL does not appear in EIP-7773's Glamsterdam Scheduled for Inclusion list. At that September review, EIP-8081 listed EIP-7805 / FOCIL as Scheduled for Inclusion in Hegotá. The December 11 follow-up above supersedes that assignment, which was never a deployment claim.

Ethereum Foundation updates report functional early FOCIL prototypes and identify multi-client interoperability and a dedicated FOCIL devnet as immediate implementation steps. This supports implementation-facing relevance, but it does not establish deployment or activation.

EIP-8081 remains a Draft meta EIP and currently provides no activation values for Sepolia, Hoodi, or mainnet. Scheduled for Inclusion must not be interpreted as activated, deployed, or guaranteed final delivery.

This anchor is grounded in the transition from discretionary transaction inclusion toward protocol-constrained inclusion behavior.

The strongest semantic objects to monitor around this anchor are:

- inclusion list
- FOCIL
- inclusion guarantee
- fork-choice enforcement
- validator committee
- censorship resistance
- builder constraint
- proposer constraint
- transaction inclusion requirement

The ENS anchor `inclusionlist.eth` is treated as strongly aligned because it captures the durable human-readable inclusion-list category, while the canonical term tracks the more precise FOCIL mechanism. The ENS anchor is a semantic entry point for the inclusion-list / FOCIL constraint surface, not a deployment claim or protocol authority.

These references and notes are curated to support source traceability and semantic interpretation.

They should be updated only when primary protocol references, implementation materials, or Ethereum core development discussions materially change.
<!-- MANUAL-SOURCES:END -->
