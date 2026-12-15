# Glamsterdam on Hoodi: the first Gloas block was finalized

**Source review: 2026-12-15.** Only the Glamsterdam activation on the Hoodi testnet changes from `scheduled` to `active` in the [protocol context](../protocol-context.json). The [December 11 review](protocol-freshness-2026-12-11.md) remains the reference for proposal states, fork assignments and the earlier schedule.

## Schedule and observed block

The [EIP-7773 activation table](https://eips.ethereum.org/EIPS/eip-7773#activation) gives **15 December 2026, 19:12:24 UTC** (16:12:24 in Argentina) and epoch **143616**. The first slot is 143616 × 32 = **4595712**. That timestamp is the fork boundary, not the time of finalization.

1. [Dora, slot 4595712](https://dora.hoodi.ethpandaops.io/slot/4595712) showed epoch 143616, the above UTC time, and **Proposed / Finalized**.
2. The [Beacon API header by slot](https://ethereum-hoodi-beacon-api.publicnode.com/eth/v1/beacon/headers/4595712) returned `data.canonical=true` and the same block root as Dora:
   `0x258342a85880c503bb754909dba5ba5ef4d52776efe9990427646996acdb0cfc`.
3. The [Beacon API block by that root](https://ethereum-hoodi-beacon-api.publicnode.com/eth/v2/beacon/blocks/0x258342a85880c503bb754909dba5ba5ef4d52776efe9990427646996acdb0cfc) returned `data.message.slot="4595712"`, `version="gloas"`, `finalized=true` and `execution_optimistic=false`. The proposer index, parent root and state root also matched the header.

These observations establish a finalized Gloas block at the Hoodi activation boundary. The calendar alone cannot establish finality. One block does not measure builder adoption, network-wide health or client readiness. EIP-7773 lists no mainnet activation time. Sepolia retains its previously reported state, and [EIP-7732](https://eips.ethereum.org/EIPS/eip-7732) remains in Last Call.
