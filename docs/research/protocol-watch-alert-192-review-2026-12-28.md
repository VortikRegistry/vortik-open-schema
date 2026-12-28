# What changed in Gloas gossip and the Glamsterdam schedule

On 28 December 2026, [Protocol Watch #192](https://github.com/VortikRegistry/vortik-open-schema/issues/192#issuecomment-8156949130) flagged EIP-7773 and the Hoodi configuration. A [second comparison at 20:41 UTC](../../protocol-watch/reviews/2026-12-28-alert-192.json) also found changes to the Gloas P2P specification. Ten other monitored sources matched the [24 December review](protocol-watch-alert-192-review-2026-12-24.md).

## Two checks for ePBS implementers

The [Gloas networking specification](https://github.com/ethereum/consensus-specs/blob/42b5c82bcd57cf2389b2232025c243144b9fa9b0/specs/gloas/p2p-interface.md) changes which local data a node uses when checking messages. The [EIP-7732 document](https://eips.ethereum.org/EIPS/eip-7732) did not change in this comparison.

- **Builder bids.** [Consensus #6103](https://github.com/ethereum/consensus-specs/pull/6103) replaces the cache of payloads seen via gossip with verified payloads in the fork choice store. A node ignores a bid if it cannot find the parent execution hash there. It uses the matching parent's gas limit for the compatibility check. Seeing a signed envelope alone is insufficient.
- **Votes on competing branches.** [Consensus #6108](https://github.com/ethereum/consensus-specs/pull/6108) derives committees from the block being attested to. This avoids judging a vote against a different branch when the receiver's head differs. For attestations and aggregates the node checks timing and target epoch first, then advances a copy of the state to the target epoch if needed. For payload attestations it reads the state at the referenced beacon root.

## Why 7 January and 26 January are both on the calendar

[ACDC #194](https://github.com/ethereum/pm/blob/8428d91c87aaf53e2e32ba4697b5e805cd0812bd/.github/ACDbot/artifacts/acdc/2026-12-22_194/transcript_corrected.vtt) originally placed EIP-8560 with Glamsterdam. [EIP-7773](https://github.com/ethereum/EIPs/blob/38758e0cb0172d2dd7d55ec37ec92b8b94ed2e32/EIPS/eip-7773.md) now explicitly lists it for inclusion. [EIP-8560](https://eips.ethereum.org/EIPS/eip-8560#activation-and-end) sets a separate start per network. Its Last Call deadline is 6 January 2027.

| Event | Configured UTC time in 2027 | Epoch |
| --- | --- | --- |
| [Mainnet EIP-8560](https://github.com/ethereum/consensus-specs/blob/f6c5571616b2e22b1975a7da6757a026f909c49b/configs/mainnet.yaml) | 7 January, 06:27:35 | 501248 |
| [Hoodi EIP-8560](https://github.com/eth-clients/hoodi/blob/766d69ecc412b969d036535df8ef88e30e175113/metadata/config.yaml) | 7 January, 06:30:48 | 148672 |
| [Mainnet Gloas](https://github.com/ethereum/consensus-specs/blob/f6c5571616b2e22b1975a7da6757a026f909c49b/configs/mainnet.yaml) | 26 January, 14:40:23 | 505600 |

The [December 22 configuration](https://github.com/ethereum/consensus-specs/blob/5a6e0025e51f3d95d10ac6e4b65771af54437213/configs/mainnet.yaml) and the current Mainnet schedule agree on Gloas. The configured gas limit is 200,000,000 at that fork. Hoodi already activated Gloas on 15 December 2026. Its January entry concerns the temporary attester slashing rule only. The review establishes neither client adoption nor activation of the January events.
