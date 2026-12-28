# Protocol context data

Use the [protocol context JSON](protocol-context.json) to distinguish a concept's meaning, an EIP's document status, its fork assignment, and a network's activation schedule. The [explorer](app.html) presents the same snapshot for people; the JSON is for dashboards, research tools, and local agents.

The dataset covers all 12 registry anchors and twelve related EIPs, including BALs, builder requests, frame transactions, execution proofs, BAL sidecars, and gas-accounting changes. EIPs can be useful references without becoming new ENS anchors. This is selected coverage, not a complete Ethereum roadmap.

## Fetch or use locally

```bash
curl -fsSL https://vortikregistry.github.io/vortik-open-schema/protocol-context.json
```

Inside a clone, these commands use only local files:

```bash
npm run validate:protocol-context
npm run test:protocol-context
npm run example:protocol-context -- inclusionlist
```

The example also accepts an ENS label, such as `epbs.eth`, as a lookup key in committed data. It does not resolve ENS or use an RPC endpoint.

```js
import { readProtocolContext, getAnchorContext } from "../lib/protocol-context.mjs";

const data = await readProtocolContext();
const result = getAnchorContext(data, "provingmarket");
console.log(result.reviewed_at);
console.log(result.related_eips); // EIP-8025: Draft; Hegotá assignment: declined
```

## Independent facts

| Field | Meaning | Example in the December 28 snapshot |
| --- | --- | --- |
| `reviewed_at` | Date of this editorial source review | `2026-12-28` |
| `registry.last_updated` | Date of the referenced canonical registry | `2026-09-13` |
| `anchors[].context_kind` | Vortik's description of the source context | `protocol`, `research`, `application`, or `editorial` |
| `eips[].document_status` | Status on the EIP document | FOCIL: `Draft` |
| `eips[].fork.assignment` | Assignment in the cited call record or fork meta EIP | FOCIL: `declined` for Hegotá |
| `forks[].activations[].status` | Network state supported by reviewed evidence | Glamsterdam/Sepolia: `active`; Hoodi: `active`; Mainnet: `scheduled` |
| `forks[].activations[].activation_at` | Explicit UTC activation time, if recorded | Hoodi: `2026-12-15T19:12:24Z`; Mainnet: `2027-01-26T14:40:23Z` |

Sepolia is `active` because the Foundation reported the transition. Hoodi is `active` because the [December 15 check](research/protocol-freshness-2026-12-15.md) identified the finalized Gloas block at the activation slot. Mainnet is `scheduled` in the [v1.7.3 configuration](https://github.com/ethereum/consensus-specs/blob/f6c5571616b2e22b1975a7da6757a026f909c49b/configs/mainnet.yaml), although the separately maintained EIP-7773 row was still blank at review. The calendar alone never promotes a network to `active`.

[EIP-8560](research/protocol-watch-alert-192-review-2026-12-28.md) remains in Last Call through 6 January 2027. The [Mainnet configuration](https://github.com/ethereum/consensus-specs/blob/f6c5571616b2e22b1975a7da6757a026f909c49b/configs/mainnet.yaml) schedules its temporary rule for 7 January at 06:27:35 UTC, epoch 501248. The [ACDC #194 transcript](https://github.com/ethereum/pm/blob/8428d91c87aaf53e2e32ba4697b5e805cd0812bd/.github/ACDbot/artifacts/acdc/2026-12-22_194/transcript_corrected.vtt) records the earlier Glamsterdam decision and the separate EIP-4758 assignment to Hegotá. EIP-4758 remains Draft.

An EIP being `Draft` does not determine whether it is scheduled. A scheduled fork feature is not automatically active on mainnet. An anchor's `eip_refs` are contextual references: a related EIP does not standardize an entire umbrella term or assign a fork status to an ENS name. `getAnchorContext` preserves the names `related_eips` and `related_forks` for this reason.

The source review remains separate from canonical classifications in `registry.json`. In particular, the registry's `deprecated` abstractions do not represent Ethereum deprecation notices for builders or economic concepts.

## Null and missing information

- `eips[].fork: null` means this dataset does not review a fork assignment for that EIP. EIP-1559 uses this value for historical coverage.
- EIP-7773 now lists EIP-8560 as scheduled for Glamsterdam. Its [Hoodi start](https://github.com/eth-clients/hoodi/blob/766d69ecc412b969d036535df8ef88e30e175113/metadata/config.yaml) is 7 January 2027 at 06:30:48 UTC, epoch 148672. See `scope` and the cited EIP for that schedule. Do not infer the EIP start from a fork activation row.
- `not_scheduled` means the reviewed source leaves that network's activation schedule unset.
- `unverified` means this dataset cannot establish that network's activation state. It is different from `not_scheduled`.
- Both values require explicit `null` time, epoch, and slot fields. Required fields may not be omitted.
- A `scheduled` or `active` state requires an explicit UTC time. An `active` value must not be later than the source review date.

An empty `eip_refs` array means no EIP is linked in this selected context. It is not evidence that no related research or proposal exists.

## Contract and validation

Contract: `vortik.protocol-context/1.0.0`. The public [JSON Schema](protocol-context.schema.json) rejects unknown fields and unsupported states. The local validator additionally checks exact registry coverage and identity, source and EIP references, allowed HTTPS primary-source hosts or pinned URLs, local document paths, dates, duplicate records, and epoch/slot consistency. It requires the review document and all linked anchor/source notes to exist locally.

These checks protect structure and consistency. They do not independently prove that a statement still matches an upstream document. Source links are citations to read, not endpoints fetched by validation or by the local example. Human source review is required when the facts change.

The dataset is maintained directly under `docs/`; it is not a generated registry mirror. `npm run generate` preserves it. It is separate from the existing versioned ePBS feed and agent-discovery contracts.

## Updating the snapshot

1. Read the relevant primary documents. Recheck EIP document status separately from the call decision, the fork meta EIP and the network activation schedule.
2. Update `protocol-context.json` and add a dated review document. Keep earlier review documents as history; set `review_path` to the new review.
3. Change `reviewed_at` only after the source review. Preserve `registry.last_updated` unless the canonical registry itself changed.
4. Update the dated regression assertions with the new evidence, then run the protocol-context checks, public-safety checks, and full repository validation.

The [December 15 watch review](research/protocol-watch-alert-176-review-2026-12-15.md) covers Gloas networking, builder deposits, BALs, FOCIL and the EIP-7773 document deadline. The [December 11 review](research/protocol-freshness-2026-12-11.md) covers the new fork decision and Hoodi table. The [November 29 review](research/protocol-freshness-2026-11-29.md) documents the schedule and the limits of the [compatibility evidence](research/glamsterdam-contract-compatibility-2026-11-29.md). The [November 19 review](research/protocol-freshness-2026-11-19.md) retains the earlier planning window, Gloas networking notes and catalog import.
