# EIP-8560 is scheduled before Gloas on Mainnet

Reviewed 2026-12-24 UTC. [Protocol Watch #192](https://github.com/VortikRegistry/vortik-open-schema/issues/192#issuecomment-7970099049) reported a change in block validation order. The [December 23 review](protocol-watch-alert-192-review-2026-12-23.md) and [Vortik PR #198](https://github.com/VortikRegistry/vortik-open-schema/pull/198) already cover that change. A [later alert](https://github.com/VortikRegistry/vortik-open-schema/issues/192#issuecomment-8011954397) concerns the start epoch.

## Three dates with different meanings

| UTC | Event | Evidence |
| --- | --- | --- |
| 6 January 2027 | Last Call deadline for EIP-8560 | [Core document](https://github.com/ethereum/EIPs/blob/ac34b0a5761332f33805f910d6aab52ccc495954/EIPS/eip-8560.md) |
| 7 January 2027, 06:27:35 | Scheduled Mainnet start of EIP-8560, epoch 501248, slot 16039936 | [Mainnet configuration](https://github.com/ethereum/consensus-specs/blob/f6c5571616b2e22b1975a7da6757a026f909c49b/configs/mainnet.yaml#L174-L175) |
| 26 January 2027, 14:40:23 | Scheduled Mainnet Gloas, epoch 505600, slot 16179200, 200,000,000 gas per block | [Gloas epoch](https://github.com/ethereum/consensus-specs/blob/f6c5571616b2e22b1975a7da6757a026f909c49b/configs/mainnet.yaml#L60) and [gas limit](https://github.com/ethereum/consensus-specs/blob/f6c5571616b2e22b1975a7da6757a026f909c49b/configs/mainnet.yaml#L271-L273) |

[ACDC #194](https://github.com/ethereum/pm/blob/8428d91c87aaf53e2e32ba4697b5e805cd0812bd/.github/ACDbot/artifacts/acdc/2026-12-22_194/transcript_corrected.vtt) originally placed EIP-8560 with Glamsterdam. The [December 22 configuration](https://github.com/ethereum/consensus-specs/blob/5a6e0025e51f3d95d10ac6e4b65771af54437213/configs/mainnet.yaml) set the same Gloas date. [Consensus change #6072](https://github.com/ethereum/consensus-specs/pull/6072) now sets an independent start. The [fork meta EIP](https://eips.ethereum.org/EIPS/eip-7773) lists ePBS. The earlier call remains historical evidence. The context records no current fork assignment for EIP-8560 and keeps the EIP-4758 decision separate.

## What a node checks

[PR #6057](https://github.com/ethereum/consensus-specs/pull/6057) moved five lines from after the full parent payload check to immediately after the seen slot/proposer check. For a new block containing an attester slashing this can change IGNORE to REJECT for a future slot, an old finalized slot, an unknown parent or a pending parent payload. The duplicate check still runs first. Other blocks still face the existing parent payload checks.

The [Fulu gossip rules](https://github.com/ethereum/consensus-specs/blob/f6c5571616b2e22b1975a7da6757a026f909c49b/specs/fulu/p2p-interface.md) and [Gloas gossip rules](https://github.com/ethereum/consensus-specs/blob/f6c5571616b2e22b1975a7da6757a026f909c49b/specs/gloas/p2p-interface.md) use the block epoch for the temporary rejection. [Fulu fork choice](https://github.com/ethereum/consensus-specs/blob/f6c5571616b2e22b1975a7da6757a026f909c49b/specs/fulu/fork-choice.md) also checks imported blocks. For standalone attester slashings the current epoch controls IGNORE. The rule ends at Izar. Proposer slashings remain in force. The [Gloas beacon chain](https://github.com/ethereum/consensus-specs/blob/f6c5571616b2e22b1975a7da6757a026f909c49b/specs/gloas/beacon-chain.md) removes the EIP from its introductory list. The [ePBS specification](https://eips.ethereum.org/EIPS/eip-7732), builder selection, bid and payload rules are unchanged by these edits.

[EIP-8560](https://eips.ethereum.org/EIPS/eip-8560#activation-and-end) also lists Hoodi epoch 148672 and Sepolia epoch 373880. The monitored Hoodi configuration did not yet contain the new parameter. No testnet enforcement, client rollout or Mainnet activation is inferred here.

## Review scope

The [source comparison](../../protocol-watch/reviews/2026-12-24-alert-192.json) records changes to EIP-8560, the Mainnet configuration and both monitored Gloas files. Nine other fingerprints matched. The EIP front matter is unchanged, so the December 23 proposal catalog retains its date. Registry entries, schemas, feeds and maps are unchanged.
