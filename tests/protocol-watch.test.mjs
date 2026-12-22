import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { compareBaseline, formatReport, parseFrontmatter } from "../scripts/protocol-watch.mjs";

test("parseFrontmatter extracts bounded EIP metadata", () => {
  const parsed = parseFrontmatter("---\neip: 7732\nstatus: Review\ncategory: Core\n---\nbody");
  assert.equal(parsed.eip, "7732");
  assert.equal(parsed.status, "Review");
  assert.equal(parsed.category, "Core");
});

test("compareBaseline detects only fingerprint drift", () => {
  const baseline = { sources: [{ id: "eip-7732", fingerprint: "a".repeat(40) }] };
  assert.deepEqual(compareBaseline(baseline, [{ id: "eip-7732", fingerprint: "a".repeat(40) }]), []);
  assert.equal(compareBaseline(baseline, [{ id: "eip-7732", fingerprint: "b".repeat(40) }]).length, 1);
});

test("formatReport keeps the human gate explicit", () => {
  const report = formatReport({
    observedAt: "2026-09-13T00:00:00.000Z",
    baseline: { reviewed_through: "2026-09-13" },
    changes: [{ id: "eip-7732", previous: { fingerprint: "a".repeat(40) }, current: { id: "eip-7732", repository: "ethereum/EIPs", path: "EIPS/eip-7732.md", fingerprint: "b".repeat(40), relevance: ["epbs.eth"], source_url: "https://github.com/ethereum/EIPs" } }]
  });
  assert.match(report, /This issue is an evidence alert only/);
  assert.match(report, /Any resulting changes belong in a separate reviewed PR/);
  assert.match(report, /Update `protocol-watch\/baseline\.json` only after that review/);
});

test("Mainnet and EIP-8560 can signal drift independently of the fork meta EIP", async () => {
  const [config, baseline] = await Promise.all(["config/protocol-watch.json", "protocol-watch/baseline.json"].map(
    async path => JSON.parse(await readFile(new URL(`../${path}`, import.meta.url), "utf8"))
  ));
  for (const [id, repository, path] of [
    ["mainnet-consensus-config", "ethereum/consensus-specs", "configs/mainnet.yaml"],
    ["eip-8560", "ethereum/EIPs", "EIPS/eip-8560.md"]
  ]) {
    const source = config.sources.find(item => item.id === id);
    assert.equal(source.kind, "github_file");
    assert.equal(source.repository, repository);
    assert.equal(source.path, path);
    const observed = structuredClone(baseline.sources);
    observed.find(item => item.id === id).fingerprint = "0".repeat(40);
    const changes = compareBaseline(baseline, observed);
    assert.deepEqual(changes.map(change => [change.id, change.reason]), [[id, "fingerprint_changed"]]);
  }
});
