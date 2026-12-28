import { readFile } from "node:fs/promises";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const root = new URL("../", import.meta.url);
const readJson = async (path) => JSON.parse(await readFile(new URL(path, root), "utf8"));
const ajv = new Ajv2020({ allErrors: true, strict: true });
addFormats(ajv);
const schema = await readJson("docs/protocol-context.schema.json");
const validateShape = ajv.compile(schema);
const primaryHosts = new Set([
  "eips.ethereum.org",
  "blog.ethereum.org",
  "consensus.ethereum.foundation",
  "ethresear.ch",
  "docs.cow.fi",
  "docs.flashbots.net"
]);

// Pin individual observations and repository revisions, not their entire hosts.
const pinnedPrimaryUrls = new Set([
  "https://github.com/ethereum/consensus-specs/blob/42b5c82bcd57cf2389b2232025c243144b9fa9b0/specs/gloas/p2p-interface.md",
  "https://github.com/eth-clients/hoodi/blob/766d69ecc412b969d036535df8ef88e30e175113/metadata/config.yaml",
  "https://github.com/ethereum/pm/blob/8428d91c87aaf53e2e32ba4697b5e805cd0812bd/.github/ACDbot/artifacts/acdc/2026-12-22_194/transcript_corrected.vtt",
  "https://github.com/ethereum/consensus-specs/blob/5a6e0025e51f3d95d10ac6e4b65771af54437213/configs/mainnet.yaml",
  "https://github.com/ethereum/consensus-specs/blob/f6c5571616b2e22b1975a7da6757a026f909c49b/specs/gloas/p2p-interface.md",
  "https://github.com/ethereum/consensus-specs/blob/f6c5571616b2e22b1975a7da6757a026f909c49b/specs/fulu/p2p-interface.md",
  "https://github.com/ethereum/consensus-specs/blob/f6c5571616b2e22b1975a7da6757a026f909c49b/configs/mainnet.yaml",
  "https://dora.hoodi.ethpandaops.io/slot/4595712",
  "https://ethereum-hoodi-beacon-api.publicnode.com/eth/v2/beacon/blocks/0x258342a85880c503bb754909dba5ba5ef4d52776efe9990427646996acdb0cfc",
  "https://github.com/ethereum/pm/blob/2f35a38cc6faf6e6fb623a224d98846316991d9b/.github/ACDbot/artifacts/acdc/2026-12-10_193/transcript_corrected.vtt",
  "https://github.com/ethereum/pm/blob/27b51c935352cad737c76775f5cea2d3aca539a3/.github/ACDbot/artifacts/acde/2026-11-19_249/transcript_corrected.vtt",
  "https://github.com/ethereum/consensus-specs/blob/ca97b3d0a31d40af10f3ea8278f596d368e294df/specs/gloas/p2p-interface.md",
  "https://github.com/ethereum/pm/blob/b140e4c44df36ca4d987be9ab248e3e049a29c45/.github/ACDbot/artifacts/acdc/2026-11-26_192/transcript_corrected.vtt",
  "https://github.com/eth-clients/hoodi/blob/615af5e5c734f1515f1ee1b9f935220bb2601b50/metadata/genesis.json",
  "https://github.com/eth-clients/hoodi/blob/615af5e5c734f1515f1ee1b9f935220bb2601b50/metadata/config.yaml",
  "https://github.com/ethereum/glamsterdam-gas-invariants/blob/cac64b253592f0d1caabfea2d585acf49aedaa25/invariants/inv-5.md"
]);

function uniqueMap(items, key, label, errors) {
  const map = new Map();
  for (const item of items) {
    if (map.has(item[key])) errors.push(`duplicate ${label}: ${item[key]}`);
    map.set(item[key], item);
  }
  return map;
}

/** Validate structure and local consistency; this never checks live protocol state. */
export function assertProtocolContext(data, registry) {
  if (!validateShape(data)) {
    throw new Error(`Protocol context contract: ${ajv.errorsText(validateShape.errors)}`);
  }
  if (!registry || !Array.isArray(registry.anchors)) {
    throw new Error("Canonical registry with anchors is required");
  }
  const errors = [];
  const anchors = uniqueMap(data.anchors, "id", "anchor", errors);
  const sources = uniqueMap(data.sources, "id", "source", errors);
  const eips = uniqueMap(data.eips, "number", "EIP", errors);
  const forks = uniqueMap(data.forks, "name", "fork", errors);
  const canonical = new Map(registry.anchors.map((entry) => [entry.id, entry]));
  const checkRefs = (refs, label) => {
    for (const ref of refs) if (!sources.has(ref)) errors.push(`${label}: missing source ${ref}`);
  };

  if (data.registry.version !== registry.version || data.registry.last_updated !== registry.last_updated) {
    errors.push("registry version or last_updated differs from canonical registry");
  }
  if (data.reviewed_at < data.registry.last_updated) {
    errors.push("source review predates its referenced registry");
  }
  if (anchors.size !== canonical.size || [...canonical.keys()].some((id) => !anchors.has(id))) {
    errors.push("context must cover every canonical anchor exactly once");
  }
  const paths = [data.review_path, ...data.anchors.flatMap((anchor) => [anchor.anchor_path, anchor.sources_path])];
  for (const path of paths) {
    if (path.split("/").some((part) => part === "." || part === "..")) {
      errors.push(`unsafe local path: ${path}`);
    }
  }
  for (const source of data.sources) {
    const url = new URL(source.url);
    if (url.protocol !== "https:" || (!primaryHosts.has(url.hostname) && !pinnedPrimaryUrls.has(source.url))
        || url.username || url.password || url.port || /[\\\s]/u.test(source.url)) {
      errors.push(`source ${source.id}: URL is not an allowed HTTPS primary source`);
    }
  }
  for (const anchor of data.anchors) {
    const original = canonical.get(anchor.id);
    if (!original || anchor.ens !== original.ens || anchor.anchor_path !== original.anchor_doc
        || anchor.sources_path !== original.schema.replace(/schema\.json$/, "sources.md")) {
      errors.push(`${anchor.id}: anchor identity or document paths differ from canonical registry`);
    }
    checkRefs(anchor.source_refs, anchor.id);
    for (const number of anchor.eip_refs) {
      if (!eips.has(number)) errors.push(`${anchor.id}: missing EIP-${number}`);
    }
  }
  for (const eip of data.eips) {
    const source = sources.get(eip.source_ref);
    if (source?.url !== `https://eips.ethereum.org/EIPS/eip-${eip.number}`) {
      errors.push(`EIP-${eip.number}: document source must identify that exact EIP`);
    }
    if (eip.fork) {
      const fork = forks.get(eip.fork.name);
      if (!fork) errors.push(`EIP-${eip.number}: missing fork ${eip.fork.name}`);
      else if (!fork.source_refs.includes(eip.fork.source_ref)) {
        errors.push(`EIP-${eip.number}: assignment source is not among the fork sources`);
      }
      checkRefs([eip.fork.source_ref], `EIP-${eip.number} fork assignment`);
    }
  }
  for (const fork of data.forks) {
    checkRefs(fork.source_refs, fork.name);
    uniqueMap(fork.activations, "network", `${fork.name} network`, errors);
    for (const activation of fork.activations) {
      if (activation.activation_at) {
        const day = activation.activation_at.slice(0, 10);
        if (activation.status === "scheduled" && day < data.reviewed_at) {
          errors.push(`${fork.name}/${activation.network}: scheduled date predates review; recheck source`);
        }
        if (activation.status === "active" && day > data.reviewed_at) {
          errors.push(`${fork.name}/${activation.network}: future activation cannot be active at review`);
        }
      }
      if (activation.epoch !== null && activation.slot !== null && activation.slot !== activation.epoch * 32) {
        errors.push(`${fork.name}/${activation.network}: epoch and slot are inconsistent`);
      }
    }
  }
  if (errors.length) throw new Error(`Protocol context integrity:\n${errors.join("\n")}`);
  return data;
}

/** Read and validate only committed local JSON. No HTTP, RPC, ENS or cloud calls. */
export async function readProtocolContext() {
  const [data, registry] = await Promise.all([
    readJson("docs/protocol-context.json"), readJson("registry.json")
  ]);
  return assertProtocolContext(data, registry);
}

/** Join related records without promoting an EIP's state to the anchor itself. */
export function getAnchorContext(data, id) {
  const anchor = data.anchors.find((entry) => entry.id === id || entry.ens === id);
  if (!anchor) throw new Error(`Unknown context anchor: ${id}`);
  const eips = data.eips.filter((entry) => anchor.eip_refs.includes(entry.number));
  const forkNames = new Set(eips.flatMap((entry) => entry.fork ? [entry.fork.name] : []));
  const forks = data.forks.filter((entry) => forkNames.has(entry.name));
  const sourceIds = new Set([
    ...anchor.source_refs,
    ...eips.flatMap((entry) => [entry.source_ref, ...(entry.fork ? [entry.fork.source_ref] : [])]),
    ...forks.flatMap((entry) => entry.source_refs)
  ]);
  return structuredClone({
    reviewed_at: data.reviewed_at,
    registry: data.registry,
    anchor,
    related_eips: eips,
    related_forks: forks,
    sources: data.sources.filter((entry) => sourceIds.has(entry.id))
  });
}
