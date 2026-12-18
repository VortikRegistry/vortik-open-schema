<!-- AUTO-GENERATED:START -->
# enshrined proposer-builder separation (ePBS) — Sources

## Overview

This document compiles source context and terminology support for the Vortik semantic anchor associated with `epbs.eth`.

It supports the machine-readable schema set and human-readable documentation set of the **Vortik Semantic Registry**.

This document is a research-support artifact. It is not an official Ethereum protocol specification.

---

## Registry Metadata

- **Registry:** vortik-semantic-registry
- **Registry version:** 0.6.5
- **Registry ID:** `epbs`
- **Associated ENS:** `epbs.eth`
- **Canonical term:** enshrined proposer-builder separation (ePBS)
- **Classification:** core
- **Status:** implementation-facing
- **Status label:** core
- **Stage:** canonical
- **Type:** primitive
- **Market priority:** high
- **Visibility:** featured

---

## Semantic Classification

Protocol-aligned anchor with strong semantic grounding.

---

## Type Interpretation

Protocol or research primitive tracked as a semantic object.

---

## Registry Role

protocol-defined proposer-builder separation with active implementation-facing relevance, commitment-based block production, signed bid flow, payload reveal semantics, and growing consensus-specs convergence

---

## Linked Files

- **Anchor document:** `anchors/epbs.md`
- **Schema:** `schemas/epbs/1.0-draft/schema.json`

---

## Naming Context

- **ENS anchor:** `epbs.eth`
- **Canonical term:** enshrined proposer-builder separation (ePBS)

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

## Current follow-up — 2026-12-18

The [v1.7.0 Mainnet consensus configuration](https://github.com/ethereum/consensus-specs/blob/2c9db45badf116acf6b96fb256cdeb47c04a9b1a/configs/mainnet.yaml) schedules Gloas for **26 January 2027 at 14:40:23 UTC**, epoch **505600** (slot **16179200**). This is a schedule, not observed Mainnet activation. See the [December 18 source review](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-watch-alert-186-review-2026-12-18.md).

## Previous follow-up — 2026-12-15

The [Protocol Watch review](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-watch-alert-176-review-2026-12-15.md) covers Gloas bid timing and the EIP-7773 Last Call deadline. [EIP-8282](https://eips.ethereum.org/EIPS/eip-8282#locked-funds) specifies a 0xB0 credential prefix for deposits and top-ups. A request can be accepted on the execution layer but ignored by consensus for a wrong prefix, permanently locking the principal.

The [Hoodi block review](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-freshness-2026-12-15.md) matches [slot 4595712](https://dora.hoodi.ethpandaops.io/slot/4595712) to the finalized Gloas block returned by the Beacon API. This confirms testnet activation, not a mainnet date.

## Previous follow-up — 2026-12-11

The [EIP-7773 activation table](https://eips.ethereum.org/EIPS/eip-7773#activation) now matches the Hoodi configuration: 15 December 2026 at 19:12:24 UTC, epoch 143616. Hoodi is scheduled, not verified active by this review. Mainnet remains blank. See the [December 11 source review](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-freshness-2026-12-11.md).

## Previous follow-up — 2026-11-29

The [Hoodi network configuration](https://github.com/eth-clients/hoodi/commit/615af5e5c734f1515f1ee1b9f935220bb2601b50) schedules Glamsterdam for 15 December at 19:12:24 UTC, epoch 143616. The [29 November review](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-freshness-2026-11-29.md) explains why the meta-EIP row is still blank and why a configured date is not proof of activation. No mainnet date was verified.

## Previous follow-up — 2026-11-19

The [Gloas P2P specification](https://github.com/ethereum/consensus-specs/blob/6ea84333433a840fbd534f8ebbe9dd5e1b599115/specs/gloas/p2p-interface.md) distinguishes local proposer selection from the forwarding limit, which excludes pending builder withdrawals. EIP-8282 clarifies pre-fork deposits and exit initialization. The [November 19 source review](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-freshness-2026-11-19.md) links the separate network configurations and ACDE discussion; Hoodi and mainnet remain unscheduled.

## Previous follow-up — 2026-10-30

The [October 30 review](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-freshness-2026-10-30.md) supersedes earlier Hoodi scheduling notes: the [Foundation postponement](https://blog.ethereum.org/2026/10/22/glamsterdam-hoodi-delay) removes the October 26 activation with no replacement date. Selected EIP document states and fork assignments remain unchanged. EIP-7928 now explicitly requires minimal unsigned-integer RLP encoding for integer fields; addresses remain 20-byte strings. The dated notes below remain historical.


## Calendar follow-up — 2026-10-21

The [October 21 targeted review](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-freshness-2026-10-21.md) supersedes only the calendar discrepancy below: EIP-8081 now leaves all three activation rows empty, and EIP-7773 includes the announced Hoodi schedule. Other proposal states retain their dated review.

## Historical targeted follow-up — 2026-10-20

Read the [October 20 source review](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-freshness-2026-10-20.md) for the selected EIP states and the Hegotá calendar discrepancy. EIP-7732 and EIP-8282 remain Last Call and scheduled for Glamsterdam; FOCIL remains Draft and scheduled for Hegotá. The Foundation reports Glamsterdam activation on Sepolia and schedules Hoodi for October 26. Hegotá testnet dates are unverified because its meta EIP repeats those Glamsterdam dates. Earlier dated findings below are preserved as history.

## Curated References

Primary and implementation-facing sources reviewed on **2026-09-30**, with the targeted **2026-10-08** follow-up below:

- EIP-7732 — Enshrined Proposer-Builder Separation  
  https://eips.ethereum.org/EIPS/eip-7732
- EIP-7773 — Hardfork Meta: Glamsterdam  
  https://eips.ethereum.org/EIPS/eip-7773
- EIP-8282 — Builder Execution Requests  
  https://eips.ethereum.org/EIPS/eip-8282
- Ethereum consensus specifications  
  https://github.com/ethereum/consensus-specs
- Ethereum Foundation — Announcing the Platåberget Testnet (2026-08-17)  
  https://blog.ethereum.org/2026/08/17/plataberget-testnet
- ethPandaOps — Glamsterdam devnet-9 specification  
  https://notes.ethereum.org/@ethpandaops/glamsterdam-devnet-9
- ethereum.org — Glamsterdam roadmap  
  https://ethereum.org/roadmap/glamsterdam/
- Ethereum Foundation — [Glamsterdam Testnet Announcement (posted 2026-09-28)](https://blog.ethereum.org/2026/09/17/glamsterdam-testnet-announcement)
- [EIP-8081 — Hardfork Meta: Hegotá](https://eips.ethereum.org/EIPS/eip-8081) (status of EIP-8146)

## Source Notes

### Source state as of 2026-09-13

- EIP-7732 is a **Review** Standards Track Core EIP. It is no longer accurately described as Draft.
- EIP-7773 lists EIP-7732 as **Scheduled for Inclusion** in Glamsterdam. Scheduled inclusion is not mainnet activation.
- Platåberget is an Ethereum Foundation-announced, public early testing ground for Glamsterdam. It provides public implementation evidence for post-Glamsterdam behavior and explicitly exposes breaking assumptions around hard-capped gas limits.
- Glamsterdam devnet-9 began on 2026-09-01, forked to Gloas on 2026-09-02, and exercises a large pre-fork state plus non-finality recovery. Its EIP list includes EIP-7732 and EIP-7928 and records EIP-7610 as removed.
- EIP-8282 is a Review Core EIP Scheduled for Inclusion in Glamsterdam. It adds dedicated builder deposit and exit request types and contracts for EIP-7732 builders, making builder lifecycle coordination more explicit.
- At the September 13 review, ethereum.org described devnet testing and a Sepolia target of 2026-10-06; the September 28 Foundation announcement below supersedes the target wording.

### Source update as of 2026-09-30

- The Ethereum Foundation schedules Glamsterdam on Sepolia for **2026-10-06 13:53:36 UTC**, epoch 353024, slot 11296768. This activation has not yet occurred as of this review.
- Hoodi and mainnet activation dates are **TBD** in both the Foundation announcement and EIP-7773. Scheduled inclusion of EIP-7732, EIP-7928 and EIP-8282 does not establish mainnet activation.
- EIP-8081 now marks EIP-8146 BAL Sidecars **Declined for Inclusion** in Hegotá; this does not change the Glamsterdam ePBS/BAL schedule.

### Source update as of 2026-10-08

- EIP-7732 and EIP-8282 are now **Last Call**, each with a 2026-11-01 deadline. Their Glamsterdam assignment is unchanged.
- The published Sepolia time has passed. This review records that schedule without confirming activation; Hoodi and mainnet dates remain unset in the reviewed sources.
- The [dated follow-up](https://github.com/VortikRegistry/vortik-open-schema/blob/main/docs/research/protocol-freshness-2026-10-08.md) records the selected Gloas specification changes and the incomplete devnet comparison. Earlier testing evidence above remains dated evidence.

### Interpretation boundary

These sources support `epbs.eth` as an implementation-facing semantic anchor. They do **not** establish that ePBS is active on Ethereum mainnet, that Vortik has protocol authority, or that `epbs.eth` is an official Ethereum namespace.
<!-- MANUAL-SOURCES:END -->
