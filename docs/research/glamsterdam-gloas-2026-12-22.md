# Gloas: what changes for attester slashings?

**Source cut: 22 December 2026, 12:51 UTC.** This review precedes [ACDC #194](https://github.com/ethereum/pm/issues/2346). An agenda states what participants intend to discuss, not what they decided.

## Evidence for EIP-8560

[Consensus PR #6043](https://github.com/ethereum/consensus-specs/pull/6043) was merged on December 22. The [Gloas beacon-chain specification](https://github.com/ethereum/consensus-specs/blob/80ea799efa9c20682cf47c36df3104cee65d1ef3/specs/gloas/beacon-chain.md) references EIP-8560. The [networking rules](https://github.com/ethereum/consensus-specs/blob/80ea799efa9c20682cf47c36df3104cee65d1ef3/specs/gloas/p2p-interface.md) distinguish two cases:

- In a block: a node rejects the entire block if it includes an attester slashing.
- Outside a block: a node ignores the standalone attester slashing message.

The [proposal at this review](https://github.com/ethereum/EIPs/blob/643ad71e33f3da8282ef38d7a658d395fdd79086/EIPS/eip-8560.md) describes a temporary rule from Gloas until Izar. Proposer slashings are unaffected. Operators should not interpret this as disabling all validator penalties. This review checked the text, not individual client deployments.

[EIP-8560](https://eips.ethereum.org/EIPS/eip-8560) is a Draft Informational document. The [Glamsterdam meta-EIP at this cut](https://github.com/ethereum/EIPs/blob/643ad71e33f3da8282ef38d7a658d395fdd79086/EIPS/eip-7773.md) does not list it. The protocol context records the merged rule as a Gloas source and leaves the formal assignment unasserted (`fork: null`). A specification merge does not establish that any network is running the rule.

## Network schedule

The [v1.7.0 configuration](https://github.com/ethereum/consensus-specs/blob/2c9db45badf116acf6b96fb256cdeb47c04a9b1a/configs/mainnet.yaml) and [configuration at the Gloas change](https://github.com/ethereum/consensus-specs/blob/80ea799efa9c20682cf47c36df3104cee65d1ef3/configs/mainnet.yaml) have the same file fingerprint. Mainnet is scheduled for **26 January 2027 at 14:40:23 UTC**, epoch 505600, slot 16179200, with a configured gas limit of 200,000,000. The [EIP-7773 table](https://eips.ethereum.org/EIPS/eip-7773#activation) still has an empty Mainnet row at this cut. The [December 18 review](protocol-watch-alert-186-review-2026-12-18.md) explains the schedule. Activation requires separate evidence.

Sepolia remains reported active and [Hoodi's first Gloas block was finalized](protocol-freshness-2026-12-15.md). Neither observation verifies a subsequent rule change. EIP-7732 and EIP-7928 remain in Last Call. FOCIL remains declined for Hegotá.

## Catalog and watch

The [catalog update](../ethereum-catalog.md#december-22-update) changes two records. EIP-4758 returning to Draft does not promote it to scheduled: [EIP-8081 at this cut](https://github.com/ethereum/EIPs/blob/643ad71e33f3da8282ef38d7a658d395fdd79086/EIPS/eip-8081.md) lists it as considered for Hegotá. The other change is the ERC-8441 description.

The [observation](../../protocol-watch/reviews/2026-12-22-gloas-observation.json) contains 13 sources. Eight fingerprints held steady. Two Gloas files changed as described above. The [devnet repository comparison](https://github.com/ethpandaops/glamsterdam-devnets/compare/076348e0b50fab0cc7251bf5bfe57df076f301c4...b2887b39859be9074f3042d737417840cd7d7003) covers explorer, access and infrastructure configuration, not a public network activation. Two new fingerprints track EIP-8560 and the Mainnet configuration directly. A future file change calls for review; the watcher cannot change network status.
