# Gloas: what changes for attester slashings?

**Reviewed 2026-12-22 at 17:53 UTC.** [ACDC #194](https://github.com/ethereum/pm/blob/8428d91c87aaf53e2e32ba4697b5e805cd0812bd/.github/ACDbot/artifacts/acdc/2026-12-22_194/transcript_corrected.vtt) scheduled EIP-8560 for inclusion in Glamsterdam (Gloas) and EIP-4758 in Hegotá. Both proposals are still Draft. Neither decision establishes Mainnet activation.

## Decisions and document status

The [agenda](https://github.com/ethereum/pm/issues/2346) proposed the decisions. The following times refer to the corrected transcript, with the [decision log](https://github.com/ethereum/pm/blob/8428d91c87aaf53e2e32ba4697b5e805cd0812bd/.github/ACDbot/artifacts/acdc/2026-12-22_194/tldr.json) as a cross-check.

- **Glamsterdam.** [09:14–10:15](https://github.com/ethereum/pm/blob/8428d91c87aaf53e2e32ba4697b5e805cd0812bd/.github/ACDbot/artifacts/acdc/2026-12-22_194/transcript_corrected.vtt#L251-L269) identifies the temporary Gloas rule. At [14:24–14:56](https://github.com/ethereum/pm/blob/8428d91c87aaf53e2e32ba4697b5e805cd0812bd/.github/ACDbot/artifacts/acdc/2026-12-22_194/transcript_corrected.vtt#L403-L429), the chair confirms the Core classification and closes the scheduled-for-inclusion (SFI) discussion after checking support. [EIP-8560](https://github.com/ethereum/EIPs/blob/255a0b123e449404e1fa8c732cd14a5afda3ca2b/EIPS/eip-8560.md) now says Standards Track / Core. [EIP-7773](https://github.com/ethereum/EIPs/blob/255a0b123e449404e1fa8c732cd14a5afda3ca2b/EIPS/eip-7773.md) remains in Last Call and omits it.
- **Hegotá.** The [EIP-4758 discussion and decision](https://github.com/ethereum/pm/blob/8428d91c87aaf53e2e32ba4697b5e805cd0812bd/.github/ACDbot/artifacts/acdc/2026-12-22_194/transcript_corrected.vtt#L103-L245) ends with SFI at 08:47–08:59. Application compatibility still needs investigation. [EIP-4758](https://github.com/ethereum/EIPs/blob/255a0b123e449404e1fa8c732cd14a5afda3ca2b/EIPS/eip-4758.md) specifies that SENDALL transfers the balance to the beneficiary and halts without deleting code or storage. [EIP-8081](https://github.com/ethereum/EIPs/blob/255a0b123e449404e1fa8c732cd14a5afda3ca2b/EIPS/eip-8081.md) remains Draft and still lists it as considered. No Hegotá Mainnet date follows from the decision.

The [protocol context](../protocol-context.json) records both assignments as `scheduled` with `acdc-194` as the source. The meta-EIPs and network schedules are tracked separately.

## Evidence for EIP-8560

[Consensus PR #6043](https://github.com/ethereum/consensus-specs/pull/6043) was merged on December 22. The [Gloas beacon-chain specification](https://github.com/ethereum/consensus-specs/blob/80ea799efa9c20682cf47c36df3104cee65d1ef3/specs/gloas/beacon-chain.md) references EIP-8560. The [networking rules](https://github.com/ethereum/consensus-specs/blob/80ea799efa9c20682cf47c36df3104cee65d1ef3/specs/gloas/p2p-interface.md) distinguish two cases:

- In a block: a node rejects the entire block if it includes an attester slashing.
- Outside a block: a node ignores the standalone attester slashing message.

The rule applies from Gloas up to, but excluding, Izar. Proposer slashings remain in force. The revised [block requirements](https://github.com/ethereum/EIPs/blob/255a0b123e449404e1fa8c732cd14a5afda3ca2b/EIPS/eip-8560.md#blocks) explicitly require rejection on the beacon block topic and remove the earlier qualification about gossip IGNORE conditions. This review does not establish individual client adoption.

## Network schedule

The [v1.7.0 configuration](https://github.com/ethereum/consensus-specs/blob/2c9db45badf116acf6b96fb256cdeb47c04a9b1a/configs/mainnet.yaml) and [December 22 configuration](https://github.com/ethereum/consensus-specs/blob/5a6e0025e51f3d95d10ac6e4b65771af54437213/configs/mainnet.yaml) agree on **26 January 2027 at 14:40:23 UTC**, epoch 505600, slot 16179200 and a gas limit of 200,000,000 for Mainnet. The [EIP-7773 activation table](https://github.com/ethereum/EIPs/blob/255a0b123e449404e1fa8c732cd14a5afda3ca2b/EIPS/eip-7773.md#activation) still has an empty Mainnet row. The [December 18 review](protocol-watch-alert-186-review-2026-12-18.md) explains the schedule. Activation requires separate evidence.

Sepolia remains reported active and [Hoodi's first Gloas block was finalized](protocol-freshness-2026-12-15.md). Neither observation verifies a subsequent rule change. EIP-7732 and EIP-7928 remain in Last Call. FOCIL remains declined for Hegotá.

## Catalog and watch

The [catalog update](../ethereum-catalog.md#december-22-update) covers EIP-4758, EIP-8560 and ERC-8441. The monitor watches EIP-8081 but does not monitor EIP-4758 directly.

The [post-call observation](../../protocol-watch/reviews/2026-12-22-acdc-194.json) changed two of 13 fingerprints. The EIP-8560 changes are described above. The only additions to the Mainnet configuration are Izar parameters `CORE_SIZE` (7168), `ORBIT_SIZE` (1024), `ATTESTATION_SUBNET_COUNT_IZAR` (1) and `SUBNETS_PER_NODE_IZAR` (1). The other eleven fingerprints held steady, including both Gloas files and both meta-EIPs.

### Earlier check at 12:51 UTC

The [observation](../../protocol-watch/reviews/2026-12-22-gloas-observation.json) contains 13 sources. Eight fingerprints held steady. Two Gloas files changed as described above. The [devnet repository comparison](https://github.com/ethpandaops/glamsterdam-devnets/compare/076348e0b50fab0cc7251bf5bfe57df076f301c4...b2887b39859be9074f3042d737417840cd7d7003) covers explorer, access and infrastructure configuration, not a public network activation. Two new fingerprints track EIP-8560 and the Mainnet configuration directly. A future file change calls for review; the watcher cannot change network status.
