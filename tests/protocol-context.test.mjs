import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { assertProtocolContext, getAnchorContext, readProtocolContext } from "../lib/protocol-context.mjs";

const registry = JSON.parse(await readFile(new URL("../registry.json", import.meta.url), "utf8"));
const snapshot = await readProtocolContext();
const mutate = (change) => {
  const data = structuredClone(snapshot);
  change(data);
  return data;
};

test("source review covers the canonical registry without replacing its date or labels", () => {
  assert.deepEqual(snapshot.anchors.map((entry) => entry.id).sort(), registry.anchors.map((entry) => entry.id).sort());
  assert.equal(snapshot.registry.last_updated, registry.last_updated);
  assert.notEqual(snapshot.reviewed_at, snapshot.registry.last_updated);
  assert.equal("classification" in snapshot.anchors[0], false);
});

test("reviewed EIP status and fork assignment retain distinct meanings", () => {
  const records = new Map(snapshot.eips.map((entry) => [entry.number, entry]));
  for (const [number, status, fork, assignment] of [
    [7732, "Last Call", "Glamsterdam", "scheduled"],
    [7805, "Draft", "Hegotá", "declined"],
    [7928, "Last Call", "Glamsterdam", "scheduled"],
    [8025, "Draft", "Hegotá", "declined"],
    [8037, "Last Call", "Glamsterdam", "scheduled"],
    [8038, "Last Call", "Glamsterdam", "scheduled"],
    [8141, "Draft", "Hegotá", "scheduled"],
    [8146, "Draft", "Hegotá", "declined"],
    [8282, "Last Call", "Glamsterdam", "scheduled"]
  ]) {
    assert.equal(records.get(number).document_status, status);
    assert.equal(records.get(number).fork.name, fork);
    assert.equal(records.get(number).fork.assignment, assignment);
  }
});

test("Sepolia and the finalized Gloas block on Hoodi do not imply mainnet activation", () => {
  const fork = snapshot.forks.find((entry) => entry.name === "Glamsterdam");
  assert.deepEqual(fork.activations.find((entry) => entry.network === "Sepolia"), {
    network: "Sepolia", status: "active", activation_at: "2026-10-06T13:53:36Z", epoch: 353024, slot: 11296768
  });
  assert.deepEqual(fork.activations.find((entry) => entry.network === "Hoodi"), {
    network: "Hoodi", status: "active", activation_at: "2026-12-15T19:12:24Z", epoch: 143616, slot: 4595712
  });
  for (const source of ["glamsterdam-meta", "acdc-193", "hoodi-amsterdam-config", "hoodi-gloas-config"]) {
    assert.ok(fork.source_refs.includes(source), `Missing schedule evidence: ${source}`);
  }
  const mainnet = fork.activations.find((entry) => entry.network === "Mainnet");
  assert.deepEqual(mainnet, {
    network: "Mainnet", status: "scheduled", activation_at: "2027-01-26T14:40:23Z", epoch: 505600, slot: 16179200
  });
  assert.equal(mainnet.slot, mainnet.epoch * 32);
  assert.ok(fork.source_refs.includes("gloas-mainnet-config"));
  assert.ok(getAnchorContext(snapshot, "epbs").anchor.source_refs.includes("gloas-mainnet-config"));

  // The corrected Hegotá meta EIP leaves every activation row empty.
  // Declining FOCIL does not change the network schedule.
  const hegota = getAnchorContext(snapshot, "inclusionlist").related_forks.find((entry) => entry.name === "Hegotá");
  for (const network of ["Sepolia", "Hoodi", "Mainnet"]) {
    assert.deepEqual(hegota.activations.find((entry) => entry.network === network), {
      network, status: "not_scheduled", activation_at: null, epoch: null, slot: null
    });
  }
});

test("unreviewed historical fork context stays null instead of becoming not deployed", () => {
  const fee = snapshot.eips.find((entry) => entry.number === 1559);
  assert.equal(fee.document_status, "Final");
  assert.equal(fee.fork, null);
  assert.deepEqual(getAnchorContext(snapshot, "blockspacemarket").related_forks, []);
});

test("Hoodi evidence pins one slot and block root, not the providers' domains", async () => {
  const { anchor, related_forks } = getAnchorContext(snapshot, "epbs");
  const fork = related_forks.find(f => f.name === "Glamsterdam");
  const review = await readFile(new URL("../docs/research/protocol-freshness-2026-12-15.md", import.meta.url), "utf8");
  const root = "0x258342a85880c503bb754909dba5ba5ef4d52776efe9990427646996acdb0cfc";
  const records = [
    ["hoodi-activation-slot", "https://dora.hoodi.ethpandaops.io/slot/4595712"],
    ["hoodi-activation-block", `https://ethereum-hoodi-beacon-api.publicnode.com/eth/v2/beacon/blocks/${root}`]
  ];
  for (const [id, url] of records) {
    assert.ok(fork.source_refs.includes(id) && anchor.source_refs.includes(id));
    assert.equal(snapshot.sources.find(source => source.id === id)?.url, url);
    assert.ok(review.includes(url));
    assert.throws(() => assertProtocolContext(mutate(data => {
      data.sources.find(source => source.id === id).url = url.replace(/.$/, "0");
    }), registry), /allowed HTTPS primary source/);
  }
  for (const observation of ['version="gloas"', "finalized=true", "execution_optimistic=false"]) {
    assert.ok(review.includes(observation), `Missing observation: ${observation}`);
  }
});

test("static Hoodi card cites block evidence and separates Last Call from the activation table", async () => {
  const [home, explorer] = await Promise.all(["index.html", "app.html"].map(
    path => readFile(new URL(`../docs/${path}`, import.meta.url), "utf8")
  ));
  const hoodi = snapshot.forks.find(f => f.name === "Glamsterdam").activations.find(a => a.network === "Hoodi");
  const card = home.match(/<article\b[^>]*\bid="hoodi-schedule"[^>]*>([\s\S]*?)<\/article>/)?.[1];
  assert.ok(card?.includes(`datetime="${hoodi.activation_at}"`));
  assert.ok(card.includes(`Glamsterdam is ${hoodi.status} on Hoodi`));
  assert.ok(card.includes(`https://dora.hoodi.ethpandaops.io/slot/${hoodi.slot}`));
  assert.match(card, /finalized/);
  assert.ok(card.includes("https://eips.ethereum.org/EIPS/eip-7773#activation"));
  assert.ok(card.includes('href="#glamsterdam"'));
  assert.match(card, /EIP-7773<\/a> is in Last Call/);
  assert.ok(card.includes("/docs/research/protocol-freshness-2026-12-15.md"));
  assert.ok(home.includes(`Protocol context · reviewed ${snapshot.reviewed_at}`));
  for (const page of [home, explorer]) assert.ok(page.includes(`/docs/${snapshot.review_path}"`));
  assert.ok(explorer.includes(`id="reviewedDate">${snapshot.reviewed_at}</strong>`));
});

test("static Glamsterdam schedule matches the reviewed Mainnet configuration, not the Hoodi observation", async () => {
  const home = await readFile(new URL("../docs/index.html", import.meta.url), "utf8");
  const card = home.match(/<aside\b[^>]*\bid="glamsterdam"[^>]*>([\s\S]*?)<\/aside>/)?.[1];
  assert.ok(card, "The schedule must be available without JavaScript");
  const fork = snapshot.forks.find(f => f.name === "Glamsterdam");
  const mainnet = fork.activations.find(a => a.network === "Mainnet");
  const config = snapshot.sources.find(s => s.id === "gloas-mainnet-config");
  assert.equal(mainnet.status, "scheduled");
  assert.match(card, /not yet active on Mainnet/);
  assert.ok(card.includes(`href="${config.url}"`));
  assert.ok(card.includes(`datetime="${mainnet.activation_at}"`));
  const utc = new Date(mainnet.activation_at);
  const visible = card.replace(/<[^>]+>/g, "");
  assert.ok(visible.includes(utc.toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "UTC" })));
  assert.ok(visible.includes(utc.toISOString().slice(11, 19) + " UTC"));
  assert.ok(visible.includes(`Epoch ${mainnet.epoch}`) && visible.includes(`Slot ${mainnet.slot}`));
  assert.ok(card.includes(`datetime="${snapshot.reviewed_at}"`));
  assert.ok(card.includes('href="#hoodi-schedule"'));
  const review = await readFile(new URL(`../docs/${snapshot.review_path}`, import.meta.url), "utf8");
  assert.ok(review.includes(config.url) && review.includes("200,000,000") && visible.includes("200,000,000"));
});

test("homepage FOCIL example still reflects the cited review and empty activation table", async () => {
  const home = await readFile(new URL("../docs/index.html", import.meta.url), "utf8");
  const card = home.match(/<aside\b[^>]*\bid="focil-example"[^>]*>([\s\S]*?)<\/aside>/)?.[1];
  assert.ok(card, "FOCIL evidence must be available without JavaScript");
  const { related_eips, related_forks } = getAnchorContext(snapshot, "inclusionlist");
  const proposal = related_eips.find(e => e.number === 7805);
  const source = id => snapshot.sources.find(s => s.id === id).url;
  assert.ok(card.includes(`href="${source(proposal.source_ref)}">EIP-7805 · ${proposal.document_status}</a>`));
  assert.equal(proposal.fork.assignment, "declined");
  assert.ok(card.includes(`href="${source(proposal.fork.source_ref)}#declined-for-inclusion">Declined for inclusion in ${proposal.fork.name}</a>`));
  assert.ok(card.includes(`href="${source(proposal.fork.source_ref)}#activation"`));
  const hegota = related_forks.find(f => f.name === proposal.fork.name);
  assert.ok(hegota.source_refs.includes("acdc-193"));
  const networks = hegota.activations;
  for (const name of ["Sepolia", "Hoodi", "Mainnet"]) {
    const network = networks.find(n => n.network === name);
    assert.equal(network?.status, "not_scheduled", `Revisit the homepage activation claim for ${name}`);
    assert.equal(network.activation_at, null);
  }
  assert.ok(card.includes('datetime="2026-12-15"'), "Retain the separate date of the FOCIL source review");
});

test("research concepts and related EIPs do not acquire an anchor activation state", () => {
  const research = getAnchorContext(snapshot, "fastfinality.eth");
  assert.equal(research.anchor.id, "ssf");
  assert.equal(research.anchor.context_kind, "research");
  assert.deepEqual(research.related_eips, []);
  const proof = getAnchorContext(snapshot, "provingmarket");
  assert.equal(proof.related_eips[0].fork.assignment, "declined");
  assert.equal("status" in proof.anchor, false);
  assert.equal("activation_at" in proof.anchor, false);
});

test("unknown status or a field conflating canonical status with source context is rejected", () => {
  assert.throws(() => assertProtocolContext(mutate((data) => { data.eips[0].document_status = "scheduled"; }), registry), /contract/);
  assert.throws(() => assertProtocolContext(mutate((data) => { data.anchors[0].status = "active"; }), registry), /contract/);
  assert.throws(() => assertProtocolContext(mutate((data) => { data.forks[0].activations[0].status = "ready"; }), registry), /contract/);
});

test("missing references and duplicate identities fail instead of silently reducing coverage", () => {
  assert.throws(() => assertProtocolContext(mutate((data) => { data.anchors.pop(); }), registry), /every canonical anchor/);
  assert.throws(() => assertProtocolContext(mutate((data) => { data.anchors[0].eip_refs.push(999999); }), registry), /missing EIP/);
  assert.throws(() => assertProtocolContext(mutate((data) => { data.sources.push({ ...data.sources[0] }); }), registry), /duplicate source/);
  assert.throws(() => assertProtocolContext(mutate((data) => { data.eips[1].fork.source_ref = "eip-1559"; }), registry), /assignment source/);
});

test("registry identity and separate review dates cannot silently drift", () => {
  assert.throws(() => assertProtocolContext(mutate((data) => { data.anchors[0].ens = "unrelated.eth"; }), registry), /anchor identity/);
  assert.throws(() => assertProtocolContext(mutate((data) => { data.registry.last_updated = data.reviewed_at; }), registry), /differs from canonical/);
  assert.throws(() => assertProtocolContext(mutate((data) => { data.reviewed_at = "2026-01-01"; }), registry), /predates its referenced registry/);
});

test("primary source links reject alternate origins, embedded credentials and local traversal", () => {
  for (const url of [
    "http://eips.ethereum.org/EIPS/eip-1559",
    "https://eips.ethereum.org.attacker.example/EIPS/eip-1559",
    "https://eips.ethereum.org@attacker.example/EIPS/eip-1559",
    "https://user:pass@eips.ethereum.org/EIPS/eip-1559",
    "https://localhost/EIPS/eip-1559"
  ]) {
    assert.throws(() => assertProtocolContext(mutate((data) => { data.sources[0].url = url; }), registry), /Protocol context/);
  }
  assert.throws(() => assertProtocolContext(mutate((data) => { data.review_path = "research/../private.md"; }), registry), /unsafe local path/);
});

test("a genuine primary source for the wrong EIP is insufficient", () => {
  assert.throws(() => assertProtocolContext(mutate((data) => { data.eips[0].source_ref = "eip-7732"; }), registry), /exact EIP/);
});

test("activation requires a date while unknown and unscheduled states require explicit nulls", () => {
  const scheduled = (change) => mutate((data) => {
    data.reviewed_at = "2026-09-30";
    Object.assign(data.forks[0].activations[0], {
      status: "scheduled", activation_at: "2026-10-06T13:53:36Z", epoch: 353024, slot: 11296768
    });
    change(data);
  });
  assert.throws(() => assertProtocolContext(scheduled((data) => { data.forks[0].activations[0].activation_at = null; }), registry), /contract/);
  assert.throws(() => assertProtocolContext(mutate((data) => { data.forks[1].activations[2].activation_at = "2026-10-06T13:53:36Z"; }), registry), /contract/);
  assert.throws(() => assertProtocolContext(mutate((data) => { delete data.forks[1].activations[2].activation_at; }), registry), /contract/);
  assert.throws(() => assertProtocolContext(scheduled((data) => { data.forks[0].activations[0].status = "active"; }), registry), /future activation cannot be active/);
  assert.throws(() => assertProtocolContext(scheduled((data) => { data.reviewed_at = "2026-10-08"; }), registry), /scheduled date predates review/);
  assert.throws(() => assertProtocolContext(scheduled((data) => { data.forks[0].activations[0].slot += 1; }), registry), /epoch and slot/);
  const unknown = mutate((data) => { data.forks[1].activations[2].status = "unverified"; });
  assert.doesNotThrow(() => assertProtocolContext(unknown, registry));
});

test("GitHub evidence accepts only the reviewed immutable primary records", () => {
  for (const source of snapshot.sources.filter(s => new URL(s.url).hostname === "github.com")) {
    const parsed = new URL(source.url);
    for (const url of [source.url.replace(/blob\/[a-f0-9]{40}/, "blob/main"),
      source.url.replace(parsed.pathname.split("/").slice(0, 3).join("/") + "/", "/unrelated/repo/"),
      source.url + "?raw=1"]) {
      assert.throws(() => assertProtocolContext(mutate((data) => {
        data.sources.find((item) => item.id === source.id).url = url;
      }), registry), /allowed HTTPS primary source/);
    }
  }
});

test("local query returns an isolated result and rejects unknown anchors", () => {
  const result = getAnchorContext(snapshot, "epbs.eth");
  assert.equal(result.sources.some((entry) => entry.id === "glamsterdam-activation"), true);
  result.related_eips[0].document_status = "Final";
  assert.equal(snapshot.eips.find((entry) => entry.number === 7732).document_status, "Last Call");
  assert.throws(() => getAnchorContext(snapshot, "unknown"), /Unknown context anchor/);
});

test("the static Gloas note distinguishes the merged rule from assignment and activation", async () => {
  const home = await readFile(new URL("../docs/index.html", import.meta.url), "utf8");
  const card = home.match(/<article\b[^>]*\bid="eip-8560"[^>]*>([\s\S]*?)<\/article>/)?.[1];
  const proposal = snapshot.eips.find(e => e.number === 8560);
  assert.equal(proposal.document_status, "Last Call");
  const catalog = JSON.parse(await readFile(new URL("../docs/ethereum-catalog.json", import.meta.url), "utf8"));
  assert.equal(catalog.proposals.find(p => p.number === 8560).status, proposal.document_status);
  assert.ok(card.includes('datetime="2027-01-06"'));
  assert.match(card, /before waiting for the parent payload/);
  assert.ok(card.includes('datetime="2027-01-07T06:27:35Z"'));
  assert.match(card, /epoch 501248/);
  assert.match(snapshot.scope, /501248/);
  assert.match(snapshot.scope, /505600/);
  assert.deepEqual(proposal.fork, { name: "Glamsterdam", assignment: "scheduled", source_ref: "glamsterdam-meta" });
  assert.match(card, /before Glamsterdam/);
  assert.match(card, /epoch 148672/);
  assert.ok(card.includes('datetime="2027-01-07T06:30:48Z"'));
  assert.ok(card.includes(snapshot.sources.find(s => s.id === "hoodi-attester-config").url));
  assert.match(snapshot.scope, /148672/);
  const fork = snapshot.forks.find(f => f.name === "Glamsterdam");
  for (const id of [proposal.source_ref, "gloas-attester-rules", "fulu-attester-rules", "gloas-mainnet-config"]) {
    assert.ok(fork.source_refs.includes(id));
    assert.ok(card.includes(snapshot.sources.find(s => s.id === id).url));
  }
  assert.ok(card.includes(`EIP-8560 · ${proposal.document_status}`));
  assert.ok(card.includes("https://eips.ethereum.org/EIPS/eip-7773#eips-scheduled-for-inclusion"));
  assert.match(card, /until Izar/);
  assert.match(card, /Proposer slashings remain in force/);
  assert.ok(card.includes(snapshot.review_path));
  assert.throws(() => assertProtocolContext(mutate(data => {
    const source = data.sources.find(s => s.id === "gloas-attester-rules");
    source.url = source.url.replace(/blob\/[a-f0-9]{40}\//, "blob/master/");
  }), registry), /source/);
});

test("ACDC #194 decisions have a pinned source independent of meta-EIPs and network dates", async () => {
  const transcript = snapshot.sources.find(s => s.id === "acdc-194");
  assert.match(transcript.url, /\/blob\/[a-f0-9]{40}\/\.github\/ACDbot\/artifacts\/acdc\/2026-12-22_194\/transcript_corrected\.vtt$/);
  const review = await readFile(new URL(`../docs/${snapshot.review_path}`, import.meta.url), "utf8");
  assert.ok(review.includes(transcript.url));
  assert.ok(review.includes(snapshot.sources.find(s => s.id === "mainnet-config-dec22").url));
  assert.match(review, /originally placed EIP-8560 with Glamsterdam/);
  const rule = snapshot.eips.find(e => e.number === 8560);
  assert.equal(rule.document_status, "Last Call");
  assert.equal(rule.fork.source_ref, "glamsterdam-meta");
  assert.notEqual(rule.fork.source_ref, transcript.id);
  const sendall = snapshot.eips.find(e => e.number === 4758);
  assert.equal(sendall.document_status, "Draft");
  assert.deepEqual(sendall.fork, { name: "Hegotá", assignment: "scheduled", source_ref: transcript.id });
  for (const [name, status] of [["Glamsterdam", "scheduled"], ["Hegotá", "not_scheduled"]]) {
    const fork = snapshot.forks.find(f => f.name === name);
    assert.ok(fork.source_refs.includes(transcript.id));
    assert.equal(fork.activations.find(a => a.network === "Mainnet").status, status);
  }
  assert.throws(() => assertProtocolContext(mutate(data => {
    data.sources.find(s => s.id === transcript.id).url = "https://github.com/ethereum/pm/issues/2346";
  }), registry), /source/);
});

test("the dated gossip review covers both upstream changes without moving Gloas", async () => {
  const home = await readFile(new URL("../docs/index.html", import.meta.url), "utf8");
  const note = home.match(/<article[^>]+id="epbs-gossip"[^>]*>([\s\S]*?)<\/article>/)?.[1];
  assert.match(note, /verified fork choice/);
  assert.match(note, /block that received the vote/);
  const spec = snapshot.sources.find(source => source.id === "gloas-gossip-dec28");
  assert.ok(note.includes(spec.url));
  const review = await readFile(new URL(`../docs/${snapshot.review_path}`, import.meta.url), "utf8");
  for (const ref of [spec.url, "/pull/6103", "/pull/6108"]) assert.ok(review.includes(ref));
  const fork = snapshot.forks.find(f => f.name === "Glamsterdam");
  assert.equal(fork.activations.find(a => a.network === "Mainnet").epoch, 505600);
  assert.equal(fork.activations.find(a => a.network === "Hoodi").epoch, 143616);
});
