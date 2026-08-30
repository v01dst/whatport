import { strict as assert } from "node:assert";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CLI = join(ROOT, "src", "cli.js");

function run(args, env = {}) {
  return spawnSync(process.execPath, [CLI, ...args], {
    encoding: "utf8",
    env: { ...process.env, ...env },
  });
}

test("cli looks up a port", () => {
  const r = run(["5432"]);
  assert.equal(r.status, 0);
  assert.match(r.stdout, /postgresql/);
});

test("cli json output is valid", () => {
  const r = run(["443", "--json"]);
  assert.equal(r.status, 0);
  const o = JSON.parse(r.stdout);
  assert.equal(o.name, "https");
  assert.equal(o.found, true);
});

test("cli unknown port exits 1", () => {
  const r = run(["65535"]);
  assert.equal(r.status, 1);
});

test("cli search", () => {
  const r = run(["search", "sql"]);
  assert.equal(r.status, 0);
  assert.match(r.stdout, /ms-sql|MSSQL|mysql|mariadb/i);
});

test("cli no color with --color=never", () => {
  const r = run(["22", "--color=never"]);
  assert.equal(r.status, 0);
  assert.ok(!/\x1b\[/.test(r.stdout));
});

test("cli FORCE_COLOR=1 adds ansi", () => {
  const r = run(["22"], { FORCE_COLOR: "1" });
  assert.equal(r.status, 0);
  assert.ok(/\x1b\[/.test(r.stdout));
});

test("cli help exits 0", () => {
  const r = run(["--help"]);
  assert.equal(r.status, 0);
  assert.match(r.stdout, /USAGE/);
});
