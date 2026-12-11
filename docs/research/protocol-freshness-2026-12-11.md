# Hoodi in the official Glamsterdam schedule; FOCIL declined for Hegotá

**Source review: 2026-12-11.** This is a targeted review of the two fork meta-EIPs, the ten selected proposal records in Vortik's protocol context, and the December 10 consensus call. It supersedes the relevant schedule and fork-assignment statements in the [November 29 review](protocol-freshness-2026-11-29.md). The earlier review, catalog import and contract-compatibility analysis retain their dates.

## What changed

| Evidence | What it establishes | What it does not establish |
| --- | --- | --- |
| [EIP-8081](https://eips.ethereum.org/EIPS/eip-8081#declined-for-inclusion) · [reviewed revision](https://github.com/ethereum/EIPs/blob/c4f09a4fa8e12556072091e93746f3af99767eff/EIPS/eip-8081.md#declined-for-inclusion) | FOCIL (EIP-7805) is **Declined for Inclusion** in Hegotá. Frame Transaction (EIP-8141) is still scheduled separately. The Hegotá activation table has no dates. | A new fork assignment for FOCIL or a change to the EIP-7805 document's **Draft** state. |
| [EIP-7773](https://eips.ethereum.org/EIPS/eip-7773#activation) · [reviewed revision](https://github.com/ethereum/EIPs/blob/b8ced4e56e10f5c335991cde51bbcaf1c264f9ad/EIPS/eip-7773.md#activation) | The Hoodi row now matches the [network configuration](https://github.com/eth-clients/hoodi/commit/615af5e5c734f1515f1ee1b9f935220bb2601b50) and [Ethereum Foundation announcement](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule): **15 December 2026 at 19:12:24 UTC**, epoch **143616** (first slot **4595712**, calculated as epoch × 32). | A Hoodi block produced under the new rules, network finality, client readiness, or a mainnet date. The mainnet row is blank. |
| [ACDC #193, corrected transcript](https://github.com/ethereum/pm/blob/2f35a38cc6faf6e6fb623a224d98846316991d9b/.github/ACDbot/artifacts/acdc/2026-12-10_193/transcript_corrected.vtt) | At 00:34:08 the call records the FOCIL decision. At 00:06:10–00:11:00 participants discuss January 26, 2027 as the working target for Glamsterdam mainnet. | A scheduled activation timestamp or epoch in EIP-7773; do not populate the mainnet fields from the call. |

## Networks and selected proposals

- **Glamsterdam / Sepolia:** the [Ethereum Foundation](https://blog.ethereum.org/2026/10/16/glamsterdam-hoodi-announcement) reported activation on October 6. The schedule in that older article for Hoodi is historical.
- **Glamsterdam / Hoodi:** scheduled, not observed active. After the scheduled boundary, check actual Hoodi chain data before changing the status to active. An observed post-fork block is different evidence from a configuration or release; check whether it is canonical and finalized.
- **Glamsterdam / mainnet:** no time or epoch in the activation table. **Hegotá:** all three activation rows remain unset.

| EIP documents | Document status on this review | Assignment in the selected context |
| --- | --- | --- |
| [7732](https://eips.ethereum.org/EIPS/eip-7732), [7928](https://eips.ethereum.org/EIPS/eip-7928), [8037](https://eips.ethereum.org/EIPS/eip-8037), [8038](https://eips.ethereum.org/EIPS/eip-8038), [8282](https://eips.ethereum.org/EIPS/eip-8282) | Last Call | Scheduled for Inclusion in Glamsterdam |
| [7805](https://eips.ethereum.org/EIPS/eip-7805), [8025](https://eips.ethereum.org/EIPS/eip-8025), [8146](https://eips.ethereum.org/EIPS/eip-8146) | Draft | Declined for Inclusion in Hegotá |
| [8141](https://eips.ethereum.org/EIPS/eip-8141) | Draft | Scheduled for Inclusion in Hegotá |
| [1559](https://eips.ethereum.org/EIPS/eip-1559) | Final | Historical context only; fork assignment not reviewed here |

The [protocol context JSON](../protocol-context.json) records the same distinctions. This review does not change semantic classifications, the registry version, the proposal catalog, release metadata or the separately deployed agent service. No live chain health, application operation or contract behavior was tested as part of this source review.
