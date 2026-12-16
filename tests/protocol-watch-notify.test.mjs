import assert from "node:assert/strict";
import test from "node:test";
import { notifyProtocolWatch } from "../scripts/protocol-watch-notify.mjs";
import { formatReport } from "../scripts/protocol-watch.mjs";

const repository = "VortikRegistry/vortik-open-schema";
const title = "Protocol watch alert — upstream change detected";
const issue = (number, login = "github-actions", is_bot = true) => ({ number, title, author: { login, is_bot } });
const bot = { login: "github-actions", __typename: "Bot" };
const report = (ids = ["a", "b"], timestamp = "2026-12-15", previous = "1") => formatReport({
  observedAt: timestamp, baseline: { reviewed_through: "2026-11-19" },
  changes: ids.map(id => ({ id, previous: { fingerprint: previous.repeat(40) },
    current: { id, repository: "ethereum/EIPs", fingerprint: id.repeat(40), source_url: "https://github.com/ethereum/EIPs" } }))
});
const history = (body = report(), nodes = [], hasPreviousPage = false, author = bot) => JSON.stringify({
  data: { repository: { issue: { title, state: "OPEN", body, author, comments: { nodes, pageInfo: { hasPreviousPage } } } } }
});
function existingAlert({ prior = history(), current = report(), comment = `https://github.com/${repository}/issues/144#issuecomment-52` } = {}) {
  const calls = [];
  const runGh = (args) => {
    calls.push(args);
    if (args[1] === "list") return JSON.stringify([issue(144)]);
    if (args[1] === "graphql") return prior;
    if (args[1] === "comment") return comment;
    assert.fail("unexpected write");
  };
  return { calls, deliver: () => notifyProtocolWatch({ repository, runGh, readReport: () => current }) };
}

function fixture(inventory, creation = `https://github.com/${repository}/issues/143\n`) {
  const calls = [];
  const runGh = (args) => {
    calls.push(args);
    if (args[1] === "graphql") {
      const { login, is_bot } = inventory.at(-1).author;
      return history(report(), [], false, { login, __typename: is_bot ? "Bot" : "User" });
    }
    return args[1] === "list" ? JSON.stringify(inventory) : creation;
  };
  return { calls, runGh };
}

test("delivery creates one evidence issue in the canonical repository", () => {
  const f = fixture([]);
  assert.deepEqual(notifyProtocolWatch({ repository, runGh: f.runGh }), {
    delivery: "created", issue_number: 143, issue_url: `https://github.com/${repository}/issues/143`
  });
  assert.deepEqual(f.calls[1], ["issue", "create", "--repo", repository, "--title", title, "--body-file", "protocol-watch/report.md"]);
  assert.equal(f.calls.length, 2);
});

test("a previously delivered bot alert suppresses another creation", () => {
  for (const login of ["github-actions", "github-actions[bot]", "app/github-actions"]) {
    const f = fixture([issue(144, login)]);
    assert.equal(notifyProtocolWatch({ repository, runGh: f.runGh, readReport: report }).delivery, "existing");
    assert.equal(f.calls.length, 2);
  }
});

test("an owner-created evidence alert also suppresses another creation", () => {
  const f = fixture([issue(144, "VortikRegistry", false)]);
  assert.equal(notifyProtocolWatch({ repository, runGh: f.runGh, readReport: report }).issue_number, 144);
  assert.equal(f.calls.length, 2);
});

test("an unrelated author or prefix title cannot suppress a genuine alert", () => {
  const f = fixture([issue(144, "unrelated-user", false), { ...issue(145), title: `${title} forged suffix` }]);
  assert.equal(notifyProtocolWatch({ repository, runGh: f.runGh }).delivery, "created");
});

test("inventory errors or malformed records stop before creating an issue", () => {
  for (const result of ["not-json", "{}", JSON.stringify([{ number: 1, title }]), JSON.stringify([{ number: 0, title, author: null }])]) {
    const calls = [];
    assert.throws(() => notifyProtocolWatch({ repository, runGh: (args) => { calls.push(args); return result; } }), /inventory/);
    assert.equal(calls.length, 1);
  }
  assert.throws(() => notifyProtocolWatch({ repository, runGh: () => { throw new Error("provider error"); } }), /inventory failed/);
});

test("a saturated inventory does not turn an incomplete scan into absence", () => {
  const inventory = Array.from({ length: 1000 }, (_, i) => ({ number: i + 1, title: "unrelated", author: null }));
  const f = fixture(inventory);
  assert.throws(() => notifyProtocolWatch({ repository, runGh: f.runGh }), /reached its limit/);
  assert.equal(f.calls.length, 1);
  inventory[999] = issue(1000);
  assert.equal(notifyProtocolWatch({ repository, runGh: f.runGh, readReport: report }).delivery, "existing");
});

test("a legacy alert or new drift receives one report; the same evidence in a later run is silent", () => {
  for (const prior of [history("November alert"), history(report(["a"])), history(report(["a","b"], "old", "2"))]) {
    const f = existingAlert({ prior });
    assert.equal(f.deliver().delivery, "updated");
    assert.deepEqual(f.calls[2], ["issue", "comment", "144", "--repo", repository, "--body-file", "protocol-watch/report.md"]);
    assert.equal(f.calls.length, 3);
  }
  const retry = existingAlert({ prior: history("legacy", [{ author: bot, body: report() }]), current: report(["b","a"], "2026-12-16") });
  assert.equal(retry.deliver().delivery, "existing");
  assert.equal(retry.calls.length, 2);
});

test("only the latest trusted evidence counts, even on a reversion or a copied marker", () => {
  const outsider = { login: "github-actions", __typename: "User" };
  const f = existingAlert({ prior: history(report(), [
    { author: bot, body: report(["a"]) }, { author: outsider, body: report() }
  ]) });
  assert.equal(f.deliver().delivery, "updated");
});

test("ambiguous history and unverified comment URLs fail closed", () => {
  for (const prior of ["{}", "invalid", history(report(), [], true), history(report(), [], false, null)]) {
    const f = existingAlert({ prior });
    assert.throws(f.deliver, /history/);
    assert.equal(f.calls.length, 2);
  }
  assert.throws(existingAlert({ current: "no fingerprint" }).deliver, /marker/);
  assert.throws(existingAlert({ prior: history("legacy"), comment: `https://github.com/${repository}/issues/145#issuecomment-52` }).deliver, /not verified/);
});

test("a different repository stops before any GitHub operation", () => {
  let calls = 0;
  assert.throws(() => notifyProtocolWatch({ repository: "another/project", runGh: () => { calls++; } }), /canonical repository/);
  assert.equal(calls, 0);
});

test("creation failure does not retry or expose the provider error", () => {
  const calls = [];
  assert.throws(() => notifyProtocolWatch({ repository, runGh: (args) => {
    calls.push(args);
    if (args[1] === "list") return "[]";
    throw new Error("sensitive-provider-detail");
  } }), /^Error: Protocol watch alert creation failed; check existing alerts before retrying$/);
  assert.equal(calls.length, 2);
});

test("an unexpected creation URL cannot be reported as verified delivery", () => {
  for (const url of ["https://example.com/issues/143", "https://github.com/another/project/issues/143", `https://github.com/${repository}/issues/143?redirect=1`]) {
    const f = fixture([], url);
    assert.throws(() => notifyProtocolWatch({ repository, runGh: f.runGh }), /response was not verified/);
    assert.equal(f.calls.length, 2);
  }
});
