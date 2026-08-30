#!/usr/bin/env node
// whatport — offline port → service lookup.
import { lookup, search, category, CATEGORIES } from "./index.js";

const VERSION = "0.1.0";

const color = (() => {
  if (process.env.NO_COLOR) return false;
  const mode = (() => {
    const i = process.argv.indexOf("--color");
    if (i !== -1) return process.argv[i + 1];
    const eq = process.argv.find((a) => a.startsWith("--color="));
    return eq ? eq.split("=")[1] : "auto";
  })();
  if (mode === "never") return false;
  if (mode === "always" || process.env.FORCE_COLOR === "1") return true;
  return process.stdout.isTTY;
})();

const c = (code, s) => (color ? `\x1b[${code}m${s}\x1b[0m` : s);
const bold = (s) => c("1", s);
const dim = (s) => c("2", s);
const cyan = (s) => c("38;5;75", s);
const green = (s) => c("38;5;114", s);
const yellow = (s) => c("38;5;220", s);

function usage() {
  console.log(`${bold("whatport")} ${VERSION} — offline port → service lookup

${bold("USAGE")}
  whatport <port>            look up a port number (e.g. whatport 5432)
  whatport search <query>    search names, descriptions, categories
  whatport category <name>   list one category (${CATEGORIES.join(", ")})
  whatport list              list everything

${bold("OPTIONS")}
  --json        machine-readable output
  --color M     always | auto | never   (env: FORCE_COLOR, NO_COLOR)
  -V, --help    version / help

${bold("EXAMPLES")}
  whatport 443
  whatport search sql
  whatport category database --json`);
}

function renderEntry(p) {
  console.log(
    `${dim("port")}    ${bold(String(p.port))}/${p.proto}\n` +
      `${dim("service")} ${cyan(p.name)}\n` +
      `${dim("about")}   ${p.description}\n` +
      `${dim("group")}   ${green(p.category)}`
  );
}

function run(argv) {
  const args = [];
  let asJson = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--json") asJson = true;
    else if (argv[i] === "--color") i++;
    else if (argv[i].startsWith("--color=")) continue;
    else args.push(argv[i]);
  }
  const cmd = args[0];

  if (cmd === "-V" || cmd === "--version") {
    console.log(`whatport version ${VERSION}`);
    return 0;
  }
  if (!cmd || cmd === "-h" || cmd === "--help") {
    usage();
    return 0;
  }

  if (/^\d+$/.test(cmd)) {
    const p = lookup(cmd);
    if (!p) {
      if (asJson) console.log(JSON.stringify({ port: Number(cmd), found: false }));
      else console.error(`${yellow("unknown:")} port ${cmd} is not in the database (try 'whatport search')`);
      return 1;
    }
    if (asJson) console.log(JSON.stringify({ found: true, ...p }, null, 2));
    else renderEntry(p);
    return 0;
  }

  if (cmd === "search") {
    const q = args[1];
    if (!q) {
      console.error("search needs a query");
      return 2;
    }
    const hits = search(q);
    if (asJson) console.log(JSON.stringify(hits, null, 2));
    else if (hits.length === 0) {
      console.error(`no matches for ${q}`);
      return 1;
    } else {
      for (const p of hits)
        console.log(`${bold(String(p.port).padStart(5))}/${p.proto}  ${cyan(p.name.padEnd(16))} ${p.description} ${dim(`[${p.category}]`)}`);
      console.log(dim(`\n${hits.length} match(es)`));
    }
    return 0;
  }

  if (cmd === "category") {
    const cat = args[1];
    if (!cat || !CATEGORIES.includes(cat)) {
      console.error(`unknown category ${cat || "(none)"} — pick from: ${CATEGORIES.join(", ")}`);
      return 2;
    }
    const hits = category(cat);
    if (asJson) console.log(JSON.stringify(hits, null, 2));
    else
      for (const p of hits)
        console.log(`${bold(String(p.port).padStart(5))}/${p.proto}  ${cyan(p.name.padEnd(16))} ${p.description}`);
    return 0;
  }

  if (cmd === "list") {
    if (asJson) console.log(JSON.stringify(search(""), null, 2));
    else
      for (const p of [...PORTS].sort((a, b) => a.port - b.port))
        console.log(`${bold(String(p.port).padStart(5))}/${p.proto}  ${cyan(p.name.padEnd(16))} ${p.description}`);
    return 0;
  }

  console.error(`unknown command ${cmd} — try --help`);
  return 2;
}

process.exit(run(process.argv.slice(2)));
