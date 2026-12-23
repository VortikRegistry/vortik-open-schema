# Gloas checks attester slashings earlier in block gossip

Reviewed 23 December 2026. The [22:27 UTC comment on Protocol Watch #192](https://github.com/VortikRegistry/vortik-open-schema/issues/192#issuecomment-7970099049) reported one P2P change. The [earlier review](glamsterdam-gloas-2026-12-22.md) covers the original alert. EIP-8560 entered Last Call separately on December 23.

## What changed in Gloas

[Consensus PR #6057](https://github.com/ethereum/consensus-specs/pull/6057) moved the existing EIP-8560 check in `validate_beacon_block_gossip`. The following identifiers are file blobs. The links pin the corresponding repository commits.

| Gloas P2P file | Git blob | Check position |
| --- | --- | --- |
| [Before](https://github.com/ethereum/consensus-specs/blob/80ea799efa9c20682cf47c36df3104cee65d1ef3/specs/gloas/p2p-interface.md#L685-L689) | `72c1d3f33c06b9b5e5f04ccbe87a6002fd03b71f` | After the parent payload check |
| [After](https://github.com/ethereum/consensus-specs/blob/3b8777d2118f4561abc1c7d7796690e078ee843a/specs/gloas/p2p-interface.md#L644-L648) | `55885a51f3708afdf49cb59b2f5fcfb8dfe5963b` | After the seen slot/proposer check |

Moving those five lines reproduces the new Gloas file byte for byte. The [same commit](https://github.com/ethereum/consensus-specs/commit/3b8777d2118f4561abc1c7d7796690e078ee843a) adjusts the Izar diff to keep removing the temporary check at Izar.

For a block containing at least one attester slashing, assuming other checks pass, the first applicable outcome is now:

| Condition | Before | After |
| --- | --- | --- |
| Slot and proposer already seen | IGNORE | IGNORE |
| Future slot or slot at or before the finalized boundary | IGNORE | REJECT |
| Parent unseen | IGNORE | REJECT |
| Full parent with payload verification pending | IGNORE | REJECT |
| All preceding checks pass | REJECT | REJECT |

Nodes can reject these invalid blocks before looking up the parent, verifying the proposer signature or waiting for the parent payload. Blocks with an empty attester slashing list follow the same checks as before. Standalone attester slashings are still ignored until Izar. Proposer slashings are unaffected.

## ePBS and network scope

The [EIP-7732](https://github.com/ethereum/EIPs/blob/e9ce5c346c224354d21092e1c03e022e816857b5/EIPS/eip-7732.md) bid and payload rules are unchanged. An invalid block can now exit gossip validation before the ePBS parent payload check. This does not relax that check for other blocks or change builder selection. There is no change to the ePBS anchor, registry, schemas, feed or map.

The [v1.7.0 Mainnet configuration](https://github.com/ethereum/consensus-specs/blob/2c9db45badf116acf6b96fb256cdeb47c04a9b1a/configs/mainnet.yaml) and [December 22 configuration](https://github.com/ethereum/consensus-specs/blob/5a6e0025e51f3d95d10ac6e4b65771af54437213/configs/mainnet.yaml) schedule Gloas for **26 January 2027 at 14:40:23 UTC**, epoch 505600, slot 16179200, with a 200,000,000 gas limit. The [EIP-7773 Mainnet row](https://github.com/ethereum/EIPs/blob/e9ce5c346c224354d21092e1c03e022e816857b5/EIPS/eip-7773.md#activation) remains empty. A specification edit cannot establish Mainnet activation or deployment by individual clients on Sepolia or Hoodi.

## Separate document update

[ACDC #194](https://github.com/ethereum/pm/blob/8428d91c87aaf53e2e32ba4697b5e805cd0812bd/.github/ACDbot/artifacts/acdc/2026-12-22_194/transcript_corrected.vtt) scheduled EIP-8560 for Glamsterdam and EIP-4758 for Hegotá. [EIP-8560](https://github.com/ethereum/EIPs/blob/e9ce5c346c224354d21092e1c03e022e816857b5/EIPS/eip-8560.md) moved from Draft to Last Call with a **6 January 2027** review deadline. The [edit](https://github.com/ethereum/EIPs/commit/e9ce5c346c224354d21092e1c03e022e816857b5) also removed references to EIP-8530 in the Izar discussion and retained the same rule window. EIP-4758 remains Draft.

The [13-source comparison](../../protocol-watch/reviews/2026-12-23-alert-192.json) records both changes against the December 22 baseline. Eleven fingerprints matched, including the Gloas beacon chain, Mainnet configuration and EIP-7732. The [catalog](../ethereum-catalog.md#december-23-update) uses the EIP-8560 commit for the EIPs snapshot.
