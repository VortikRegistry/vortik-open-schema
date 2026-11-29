# Glamsterdam on Hoodi: from a proposed week to a configured date

**Source review: 29 November 2026.** Hoodi is scheduled for **15 December 2026 at 19:12:24 UTC**, epoch **143616**, first slot **4595712**. Execution and consensus configurations agree. This is a future testnet schedule. We found no mainnet date in the sources below.

## What changed since 19 November?

| Evidence | What it establishes | Limit |
| --- | --- | --- |
| 19 Nov · [ACDE #249 and earlier review](protocol-freshness-2026-11-19.md) | The week of 14 December was proposed. The October date had been postponed. | The proposal did not set an epoch. The conditional mainnet estimate was not a schedule. |
| 26 Nov · [ACDC #192, corrected transcript](https://github.com/ethereum/pm/blob/b140e4c44df36ca4d987be9ab248e3e049a29c45/.github/ACDbot/artifacts/acdc/2026-11-26_192/transcript_corrected.vtt) | At 00:34:38–00:35:24 the call records rough consensus to proceed with the current design; at 00:53:39–00:53:59 it identifies 15 December and epoch 143616 for Hoodi. | Coordination did not establish that every client or application was ready. |
| 28 Nov · [Hoodi execution genesis](https://github.com/eth-clients/hoodi/blob/615af5e5c734f1515f1ee1b9f935220bb2601b50/metadata/genesis.json) and [consensus config](https://github.com/eth-clients/hoodi/blob/615af5e5c734f1515f1ee1b9f935220bb2601b50/metadata/config.yaml) | Amsterdam (execution) sets `amsterdamTime=1797361944`. Gloas (consensus) sets `GLOAS_FORK_EPOCH=143616`. The [network schedule](https://github.com/eth-clients/hoodi/blob/615af5e5c734f1515f1ee1b9f935220bb2601b50/README.md) ties them to the same fork. First slot is calculated: 143616 × 32 = 4595712. | Configuration establishes a schedule. It does not show blocks produced under the new rules. |
| 29 Nov · [EIP-7773 activation table, reviewed revision](https://github.com/ethereum/EIPs/blob/228d5ae3cc4defbca331e71e8223aa8a1570ab07/EIPS/eip-7773.md#activation) | Sepolia has an entry; Hoodi and mainnet are blank. | An empty Hoodi row does not cancel the newer network configuration. The [current table](https://eips.ethereum.org/EIPS/eip-7773#activation) can change after this review. |

**Sepolia** is recorded as active on the strength of the [Ethereum Foundation’s report](https://blog.ethereum.org/2026/10/16/glamsterdam-hoodi-announcement) that the transition occurred on 6 October. The October Hoodi date in that post was [withdrawn](https://blog.ethereum.org/2026/10/22/glamsterdam-hoodi-delay). **Mainnet** has no verified date here: in addition to the empty meta-EIP row, the reviewed [execution configuration](https://github.com/ethereum/go-ethereum/blob/6fe8b63d41be9218808adb9b25d6b21c55b37b54/params/chainspecs/mainnet.json) lacks an Amsterdam timestamp and the [consensus configuration](https://github.com/ethereum/consensus-specs/blob/36888ee87b0faa6ad7804b017a0184e8e6e6a1c6/configs/mainnet.yaml) still uses the far-future Gloas epoch. No live network probe was part of this review.

## Which proposal statements were checked?

We read the ten selected [EIP documents at one revision](https://github.com/ethereum/EIPs/tree/228d5ae3cc4defbca331e71e8223aa8a1570ab07/EIPS) and matched their front-matter statuses to the inclusion lists in [Glamsterdam](https://github.com/ethereum/EIPs/blob/228d5ae3cc4defbca331e71e8223aa8a1570ab07/EIPS/eip-7773.md) and [Hegotá](https://github.com/ethereum/EIPs/blob/228d5ae3cc4defbca331e71e8223aa8a1570ab07/EIPS/eip-8081.md). No selected assignment changed.

| Selected documents | Document status | Assignment in the reviewed context |
| --- | --- | --- |
| ePBS (7732), BALs (7928), state creation (8037), state access (8038), builder requests (8282) | Last Call | Scheduled for Glamsterdam |
| FOCIL (7805), Frame Transaction (8141) | Draft | Separately scheduled for Hegotá |
| Optional Execution Proofs (8025), BAL Sidecars (8146) | Draft | Declined for Hegotá |
| Fee market change (1559) | Final | No fork assignment tracked in this dataset |

At 00:58:03–00:58:16, ACDC #192 left a decision on removing FOCIL to a later call. The reviewed Hegotá meta EIP still lists it and leaves all three network dates blank. The Hoodi date above belongs to **Glamsterdam**.

The [contract compatibility note](glamsterdam-contract-compatibility-2026-11-29.md) explains two distinct kinds of gas change and what can be inferred from upstream examples. The [1,233-proposal catalog](../ethereum-catalog.md) is the separate 19 November metadata import; no new import or implementation audit was performed. The registry's 12 terms and classifications retain their existing review history.

**Next evidence to look for:** a change to either Hoodi configuration, a revision to the meta EIP, a mainnet configuration, or a dated post-transition report. The passage of the scheduled time alone is insufficient to mark Hoodi active.
