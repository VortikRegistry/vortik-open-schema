import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import vm from "node:vm";
import test from "node:test";

const source = readFileSync(new URL("../docs/assets/site-analytics.js", import.meta.url), "utf8");
const fixtureToken = "a".repeat(32);

function browser({ token, url = "https://vortikregistry.github.io/vortik-open-schema/", navigator = {}, window = {} } = {}) {
  const scripts = [];
  const document = {
    getElementById: (id) => scripts.find((script) => script.id === id),
    createElement: (tag) => {
      assert.equal(tag, "script");
      return { attributes: {}, setAttribute(name, value) { this.attributes[name] = value; } };
    },
    head: { appendChild(script) { scripts.push(script); } }
  };
  const context = vm.createContext({ document, location: new URL(url), navigator, window, URLSearchParams });
  const code = token === undefined ? source : source.replace(/const SITE_TOKEN = "[^"]*";/, () => `const SITE_TOKEN = ${JSON.stringify(token)};`);
  return { scripts, run: () => vm.runInContext(code, context) };
}

test("checked-in website analytics loads the configured public site token once", () => {
  const configuredToken = source.match(/const SITE_TOKEN = "([a-f0-9]{32})";/i)?.[1];
  assert.ok(configuredToken, "a valid public site token must be configured");
  const instance = browser();
  instance.run();
  instance.run();
  assert.equal(instance.scripts.length, 1);
  assert.deepEqual(JSON.parse(instance.scripts[0].attributes["data-cf-beacon"]), { token: configuredToken, spa: false });
});

test("an empty or invalid token cannot load a provider", () => {
  for (const token of ["", "not-a-token", "a".repeat(31), "a".repeat(33), '<script>bad</script>']) {
    const instance = browser({ token });
    instance.run();
    assert.deepEqual(instance.scripts, []);
  }
});

test("configured production pages install one fixed provider with SPA tracking disabled", () => {
  for (const path of ["", "index.html", "names/", "names/index.html", "names/epbs/", "names/epbs/index.html", "research.html?q=private-marker", "app.html?compare=epbs,inclusionlist#compare"]) {
    const instance = browser({ token: fixtureToken, url: `https://vortikregistry.github.io/vortik-open-schema/${path}` });
    instance.run();
    instance.run();
    assert.equal(instance.scripts.length, 1);
    const script = instance.scripts[0];
    assert.equal(script.type, "module");
    assert.equal(script.src, "https://static.cloudflareinsights.com/beacon.min.js");
    assert.deepEqual(JSON.parse(script.attributes["data-cf-beacon"]), { token: fixtureToken, spa: false });
    assert.equal(JSON.stringify(script).includes("private-marker"), false);
  }
});

test("previews, HTTP, other repositories and unsupported paths cannot load analytics", () => {
  for (const url of ["http://vortikregistry.github.io/vortik-open-schema/", "http://localhost:8080/vortik-open-schema/", "https://example.org/vortik-open-schema/", "https://vortikregistry.github.io/other/", "https://vortikregistry.github.io/vortik-open-schema/market.html"]) {
    const instance = browser({ token: fixtureToken, url });
    instance.run();
    assert.deepEqual(instance.scripts, []);
  }
});

test("browser privacy signals and per-page opt-out prevent provider loading", () => {
  for (const options of [{ navigator: { doNotTrack: "1" } }, { navigator: { globalPrivacyControl: true } }, { window: { doNotTrack: "1" } }, { url: "https://vortikregistry.github.io/vortik-open-schema/research.html?q=ENS&analytics=off" }]) {
    const instance = browser({ token: fixtureToken, ...options });
    instance.run();
    assert.deepEqual(instance.scripts, []);
  }
});

test("search and explorer URL updates preserve opt-out through reload without retaining unrelated parameters", () => {
  for (const [asset, page] of [["ethereum-search.js", "research.html"], ["registry-explorer.js", "app.html"]]) {
    const uiSource = readFileSync(new URL(`../docs/assets/${asset}`, import.meta.url), "utf8");
    const writeUrl = uiSource.match(/  function writeUrl\([^]*?\n  }\n/)?.[0];
    assert.ok(writeUrl, `${asset} must expose its URL update function to this regression fixture`);
    for (const preference of ["off", "on", null]) {
      const url = new URL(`https://vortikregistry.github.io/vortik-open-schema/${page}?unrelated=discard-me`);
      if (preference !== null) url.searchParams.set("analytics", preference);
      const context = vm.createContext({
        URL, location: url,
        readFilters: () => ({ q: "EIP-8247", query: "epbs", kind: "all", classification: "all" }),
        pair: new Set([7732, 8560]), fields: {}, state: { page: 1, selected: new Set() }, $: () => ({ hidden: false })
      });
      const update = (_state, _title, target) => { context.location = new URL(target); };
      context.history = { pushState: update, replaceState: update };
      vm.runInContext(writeUrl, context);
      for (const mode of ["replace", "push"]) {
        vm.runInContext(`writeUrl(${JSON.stringify(mode)})`, context);
        assert.equal(context.location.searchParams.get("analytics"), preference === "off" ? "off" : null, asset);
        assert.equal(context.location.searchParams.has("unrelated"), false);
        assert.equal(context.location.searchParams.get("q"), page === "research.html" ? "EIP-8247" : "epbs");
        assert.equal(context.location.searchParams.get("pair"), page === "research.html" ? "7732,8560" : null);
        const reloaded = browser({ url: context.location.href });
        reloaded.run();
        assert.equal(reloaded.scripts.length, preference === "off" ? 0 : 1, asset);
      }
    }
  }
});

test("all three user entry pages load the analytics adapter once and explain measurement", () => {
  for (const page of ["index.html", "research.html", "app.html"]) {
    const html = readFileSync(new URL(`../docs/${page}`, import.meta.url), "utf8");
    const scripts = [...html.matchAll(/<script\s+src="(\.\/assets\/[^"?]+\.js)(?:\?v=([^"&]+))?"/g)];
    assert.equal(scripts.filter(([, asset]) => asset === "./assets/site-analytics.js").length, 1);
    for (const [, asset, version] of scripts) {
      const bytes = readFileSync(new URL(`../docs/${asset}`, import.meta.url));
      const expected = createHash("sha256").update(bytes).digest("hex").slice(0, 12);
      assert.equal(version, expected, `${page}: ${asset} must use its current content version`);
    }
    assert.match(html, /traffic-measurement\.md/);
    assert.match(html, /href="https:\/\/x\.com\/VortikRegistry"/);
    assert.equal(html.includes("static.cloudflareinsights.com"), false);
  }
});

test("the portfolio is reachable from each header and from the radar, with private views supported", () => {
  const read = path => readFileSync(new URL("../docs/" + path, import.meta.url), "utf8");
  for (const path of ["index.html", "research.html", "app.html"]) {
    assert.match(read(path).split("</header>")[0], /href="\.\/names\/" class="names-link">ENS Names/);
  }
  const home = read("index.html");
  assert.match(home, /id="signals"[^]*?id="portfolio-title"[^]*?id="map"/);
  const names = read("names/index.html");
  for (const [, id] of home.matchAll(/href="\.\/names\/#([a-z]+)"/g)) assert.ok(names.includes('id="' + id + '"'));
  const version = createHash("sha256").update(source).digest("hex").slice(0, 12);
  assert.ok(names.includes("../assets/site-analytics.js?v=" + version));
  assert.ok(names.includes("connect-src https://cloudflareinsights.com;"));
  for (const path of ["names/?analytics=off", "names/index.html?analytics=off", "names/epbs/?analytics=off", "names/epbs/index.html?analytics=off", "names/epbs/unknown", "names/unknown"]) {
    const instance = browser({url: "https://vortikregistry.github.io/vortik-open-schema/" + path});
    instance.run();
    assert.deepEqual(instance.scripts, []);
  }
});

test("epbs.eth has one discoverable profile, with independent registration and marketplace links", () => {
  const read = path => readFileSync(new URL("../docs/" + path, import.meta.url), "utf8");
  const root = "https://vortikregistry.github.io/vortik-open-schema/";
  const url = root + "names/epbs/";
  for (const page of ["index.html", "app.html"]) assert.ok(read(page).includes('href="./names/epbs/"'));
  const names = read("names/index.html");
  assert.match(names, /id="epbs"[^]*?href="\.\/epbs\/"/);
  for (const path of ["names/", "names/epbs/"]) {
    assert.equal(read("sitemap.xml").split("<loc>" + root + path + "</loc>").length, 2);
  }
  const html = read("names/epbs/index.html");
  assert.ok(html.includes('rel="canonical" href="' + url + '"'));
  assert.ok(html.includes('property="og:url" content="' + url + '"'));
  assert.ok(html.includes('property="og:image" content="' + url + 'preview.png"'));
  const image = readFileSync(new URL("../docs/names/epbs/preview.png", import.meta.url));
  assert.deepEqual([image.readUInt32BE(16), image.readUInt32BE(20)], [1200, 630]);
  for (const destination of ["opensea.io/ens/epbs.eth", "grails.app/epbs.eth", "app.ens.domains/epbs.eth"]) {
    assert.ok(html.includes('href="https://' + destination + '" rel="noreferrer"'));
  }
  assert.match(html, /financial interest in epbs\.eth/);
  const version = createHash("sha256").update(source).digest("hex").slice(0, 12);
  assert.ok(html.includes("../../assets/site-analytics.js?v=" + version));
  assert.equal(html.match(/<script\b/g)?.length, 1);
  assert.doesNotMatch(html, /<form\b|window\.ethereum/);
});

test("Vortik Names separates ENS profiles from protocol sources and avoids solicitation", () => {
  const read = path => readFileSync(new URL("../docs/" + path, import.meta.url), "utf8");
  const panel = read("index.html").match(/<aside\b[^>]*aria-labelledby="portfolio-title"[^]*?<\/aside>/)?.[0];
  const names = read("names/index.html");
  const profile = read("names/epbs/index.html");
  assert.ok(panel?.includes('href="./names/epbs/"'));
  for (const html of [panel, names, profile]) {
    assert.doesNotMatch(html, /\b(?:mak(?:e|ing)|submit|place)\s+an?\s+offer\b|\b(?:current|external)\s+(?:price|listings?)\b|\bbuy now\b/i);
  }
  assert.match(names, /financial interest[^]*?href="https:\/\/grails\.app\/epbs\.eth"/);
  assert.match(profile, /financial interest in epbs\.eth[^]*?app\.ens\.domains\/epbs\.eth/);
  const verification = profile.indexOf("https://app.ens.domains/epbs.eth");
  for (const url of ["https://opensea.io/ens/epbs.eth", "https://grails.app/epbs.eth"]) {
    assert.ok(verification >= 0 && verification < profile.indexOf(url));
  }
  assert.match(profile, /href="https:\/\/eips\.ethereum\.org\/EIPS\/eip-7732#abstract"/);
  assert.match(profile, /no authority over Ethereum or EIP-7732/);
});
