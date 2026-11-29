# Glamsterdam contract compatibility: what does a gas reading tell you?

**Reviewed 29 November 2026.** EIP-8037 changes how the EVM accounts for creating state; EIP-8038 reprices particular operations on existing state. Both documents were **Last Call** and [scheduled for Glamsterdam](https://github.com/ethereum/EIPs/blob/228d5ae3cc4defbca331e71e8223aa8a1570ab07/EIPS/eip-7773.md#eips-scheduled-for-inclusion). Neither change is part of the ePBS proposal itself. The [network review](protocol-freshness-2026-11-29.md) treats activation separately.

## 1. Can two gas readings measure what a contract should charge?

**Assumption.** A contract records gas before and after work and uses the difference to calculate what a user owes or a relayer should recover. It expects the later reading to be smaller and all relevant costs to appear in the difference.

**What changes.** Under the reviewed [EIP-8037](https://github.com/ethereum/EIPs/blob/228d5ae3cc4defbca331e71e8223aa8a1570ab07/EIPS/eip-8037.md#backwards-compatibility), a later reading of `gasleft()` can be higher. A checked subtraction can then fail. Independently, when state creation is paid from the state-gas reservoir, that cost does not appear in the reading. Forcing the difference to zero when it would be negative can therefore still give the wrong charge.

**Evidence and limits.** The upstream [INV-5 accounting note](https://github.com/ethereum/glamsterdam-gas-invariants/blob/cac64b253592f0d1caabfea2d585acf49aedaa25/invariants/inv-5.md) explains both effects and gives worked examples. The examples are the authors’ illustrations. We did not run them or verify a particular production deployment.

**What can change.** INV-5 suggests agreeing a fee in advance instead of billing from the two readings. That requires a design in which the user and operator can agree and enforce the fee. It does not change existing immutable bytecode. An integration can change its own fee policy only if it controls that part of the payment path.

## 2. Will a previously signed factory deployment still fit?

**Assumption.** A deployment transaction signed with a fixed gas limit will install the same factory when reused on a new network.

**What changes.** The [deterministic deployment section of EIP-8037](https://github.com/ethereum/EIPs/blob/228d5ae3cc4defbca331e71e8223aa8a1570ab07/EIPS/eip-8037.md#deterministic-deployment-factories) describes a narrower case: a new network applies the rules from genesis, the factory is absent, and the signed limit is too low for the revised creation cost. The original transaction may no longer install it. This does not disable factories already deployed on mainnet.

**What can change.** The specification describes preparing an updated deployment transaction where possible, or having network operators predeploy the factory at genesis. The gas limit cannot be edited while retaining the original signature. Neither option patches immutable bytecode or guarantees the intended address will be available on an arbitrary network. This is an upstream compatibility analysis; Vortik did not perform a deployment.

## 3. Does every storage read become more expensive?

**No.** The [parameter table in EIP-8038](https://github.com/ethereum/EIPs/blob/228d5ae3cc4defbca331e71e8223aa8a1570ab07/EIPS/eip-8038.md#specification) retains **2,100 gas** for a cold storage-slot access and **100 gas** for a warm access. Other entries change, including the prepaid storage-key access-list charge. Classify the operation first: storage reads, account access, writes to existing state and creation are different. These figures are a reading of the specification, not a benchmark of an application's total gas use.

The [Ethereum Foundation compatibility review](https://blog.ethereum.org/2026/11/06/glamsterdam-8037-8038) describes its audit work and explicitly limits its coverage. Where the cited material does not identify a reproduction for a particular application or network, we leave that outcome unverified. Revisit this note if the specification or INV-5 changes, or when a maintainer publishes a reproducible result with the client, version and network identified.
