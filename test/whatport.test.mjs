import { strict as assert } from "node:assert";
import test from "node:test";
import { lookup, search, category, CATEGORIES } from "../src/index.js";

test("known ports resolve", () => {
  assert.equal(lookup(443).name, "https");
  assert.equal(lookup(5432).name, "postgresql");
  assert.equal(lookup(22).proto, "tcp");
});

test("unknown port returns null", () => {
  assert.equal(lookup(65534), null);
  assert.equal(lookup(1), null);
});

test("invalid ports rejected", () => {
  assert.equal(lookup(-1), null);
  assert.equal(lookup(65536), null);
  assert.equal(lookup("abc"), null);
  assert.equal(lookup(443.5), null);
});

test("search by name/description/category", () => {
  assert.ok(search("postgres").some((p) => p.name === "postgresql"));
  assert.ok(search("mail").length >= 5);
  assert.ok(search("database").length >= 5);
});

test("category filter is exact", () => {
  assert.ok(category("database").every((p) => p.category === "database"));
  assert.equal(category("nope-nope").length, 0);
});

test("database integrity: unique ports, valid ranges", () => {
  const seen = new Set();
  for (const p of CATEGORIES.flatMap((c) => category(c))) {
    assert.ok(p.port >= 0 && p.port <= 65535, `bad port ${p.port}`);
    assert.ok(["tcp", "udp"].includes(p.proto), `bad proto ${p.proto}`);
    assert.ok(p.name.length > 0 && p.description.length > 0, "empty fields");
    assert.ok(!seen.has(p.port + "/" + p.proto), `duplicate ${p.port}/${p.proto}`);
    seen.add(p.port + "/" + p.proto);
  }
  assert.ok(seen.size >= 100, "database should have 100+ entries");
});
