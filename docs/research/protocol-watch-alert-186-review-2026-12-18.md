# Protocol Watch #186: Gloas Mainnet schedule

**Reviewed: 2026-12-18.**

The [v1.7.0 Mainnet consensus configuration](https://github.com/ethereum/consensus-specs/blob/2c9db45badf116acf6b96fb256cdeb47c04a9b1a/configs/mainnet.yaml) schedules Gloas for **26 January 2027 at 14:40:23 UTC**, epoch **505600** (slot **16179200**). This is a schedule, not observed Mainnet activation. The tagged configuration also adds a 200,000,000 gas-limit entry at the same epoch. See [consensus-specs PR #6010](https://github.com/ethereum/consensus-specs/pull/6010). The first slot is epoch × 32.

The [EIP-7773 activation table](https://eips.ethereum.org/EIPS/eip-7773#activation) still left Mainnet blank at this review. The December 31 Last Call deadline is a document review date, not a fork date. The tagged consensus configuration is the evidence for the schedule; this review does not establish that all clients have shipped compatible releases or that Mainnet has activated. The [finalized Hoodi block](protocol-freshness-2026-12-15.md) is separate testnet evidence.

[Protocol Watch #186](https://github.com/VortikRegistry/vortik-open-schema/issues/186) flagged the Beacon Chain and P2P files. The Beacon Chain change adds the gas-limit schedule and updates references; the P2P change removes a work-in-progress note. These two diffs do not change the reviewed bid-gossip rules. No Hegotá schedule or canonical registry classification changed.
