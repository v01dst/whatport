<div align="center">

<img src="assets/banner.svg" width="100%" alt="whatport banner">

# whatport

**Offline port → service lookup. What runs on 5432? Instant answers.**

[![npm version](https://img.shields.io/npm/v/whatport)](https://www.npmjs.com/package/whatport)
[![CI](https://github.com/v01dst/whatport/actions/workflows/ci.yml/badge.svg)](https://github.com/v01dst/whatport/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
![node >=18](https://img.shields.io/badge/node-%3E%3D18-blue)
![zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)

</div>

## ✨ Why whatport?

You just found an open port on a server. Searching IANA's website for it is slow, needs the network, and buries the answer in RFC text. whatport answers from a **curated, battle-tested database of 120+ ports** — inside your terminal, in microseconds, with zero network.

- ⚡ **Instant & offline** — no web lookups, works on airgapped boxes
- 🔍 **Search** — by service name, description, or category (`search sql`)
- 🗂️ **Categories** — database, web, remote, mail, containers, monitoring…
- 🤖 **`--json`** — pipe straight into `jq`
- 🪶 **Zero dependencies** — one tiny file plus the database

## 🖼️ Showcase

```bash
whatport 5432
```

<img src="assets/screenshot-lookup.svg" alt="whatport lookup" width="60%">

```bash
whatport search mail
```

<img src="assets/screenshot-search.svg" alt="whatport search" width="70%">

## 📦 Install

```bash
npm install -g whatport
# one-shot
npx whatport 22
```

## 🚀 Usage

```bash
whatport 443                  # direct lookup
whatport search sql           # fuzzy search: names, descriptions, categories
whatport category database    # everything in one category
whatport list                 # the full table
whatport 3306 --json          # structured output
```

## 🧩 Library API

```js
import { lookup, search, category, CATEGORIES } from "whatport";

lookup(443);      // { port: 443, proto: "tcp", name: "https", description: …, category: "web" }
search("redis");  // all Redis-ish entries
```

## ⚙️ Options

| Flag       | Description                              |
| ---------- | ---------------------------------------- |
| `--json`   | machine-readable output                  |
| `--color M`| `always \| auto \| never`                |
| `-V`       | version                                  |

Env: `FORCE_COLOR=1`, `NO_COLOR`. Exit codes: `0` found · `1` not found · `2` usage error.

## 🛠️ Development

```bash
npm test    # 13 tests: lookups, search, JSON e2e, database integrity
```

## 🗺️ Roadmap

- [ ] `--local` flag: cross-check listening sockets (`ss -tlnp`)
- [ ] port-range queries (`whatport 5900-5910`)
- [ ] optional IANA-complete dataset download
- [ ] process-name hints per platform

## 🤝 Contributing

PRs welcome — new entries need name, proto, description, category.

## 📄 License

[MIT](LICENSE) © 2026 v01dst
