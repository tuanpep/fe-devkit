#!/usr/bin/env node
// Kit quality gate. No dependencies.
//   node scripts/check.mjs         check only (CI)
//   node scripts/check.mjs --fix   rewrite generated facts (skill count, skill lists), then check
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PLUGIN = path.join(ROOT, "plugins/fe-devkit");
const SKILLS = path.join(PLUGIN, "skills");
const FIX = process.argv.includes("--fix");
const HUB = "fe-kit";

const errors = [];
const fail = (file, msg) => errors.push(`${path.relative(ROOT, file)}: ${msg}`);
const read = (f) => fs.readFileSync(f, "utf8");
const readJson = (f) => JSON.parse(read(f));

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".git") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// Minimal YAML front matter: scalar keys, `>-` / `|` blocks, and `- item` lists.
function frontMatter(file) {
  const m = read(file).match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  const data = {};
  const lines = m[1].split("\n");
  for (let i = 0; i < lines.length; i++) {
    const kv = lines[i].match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    const [, key, raw] = kv;
    if (/^[>|]-?$/.test(raw) || raw === "") {
      const block = [];
      while (i + 1 < lines.length && /^\s+/.test(lines[i + 1])) block.push(lines[++i].trim());
      data[key] = block.every((l) => l.startsWith("- "))
        ? block.map((l) => l.slice(2).replace(/^"|"$/g, ""))
        : block.join(raw.startsWith("|") ? "\n" : " ");
    } else data[key] = raw.replace(/^"|"$/g, "");
  }
  return { data, body: read(file).slice(m[0].length) };
}

// --- Consumer binding mode ---------------------------------------------------
//   node scripts/check.mjs --binding <path/to/project-binding.md>
const bindingArg = process.argv[process.argv.indexOf("--binding") + 1];
if (process.argv.includes("--binding")) {
  if (!bindingArg || !fs.existsSync(bindingArg)) {
    console.error("usage: node scripts/check.mjs --binding <path/to/project-binding.md>");
    process.exit(2);
  }
  const skills = new Set(fs.readdirSync(SKILLS).filter((n) => fs.existsSync(path.join(SKILLS, n, "SKILL.md"))));
  const kitVersion = readJson(path.join(PLUGIN, "plugin.json")).version;
  const text = read(bindingArg);
  const problems = [];
  const unknown = [...new Set([...text.matchAll(/(?<![\w/.-])@?(fe-[a-z]+(?:-[a-z]+)*)\b/g)].map((m) => m[1]))]
    .filter((n) => !skills.has(n) && !/^fe-devkit/.test(n));
  for (const n of unknown) problems.push(`refers to skill "${n}", which this kit does not have (see CHANGELOG Migration)`);
  const pinned = text.match(/FE DevKit:\s*`?(\d+\.\d+\.\d+)`?/)?.[1];
  if (!pinned) problems.push(`does not record the kit version (add "FE DevKit: \`${kitVersion}\`")`);
  else if (pinned !== kitVersion) problems.push(`written for FE DevKit ${pinned}; installed kit is ${kitVersion} (read CHANGELOG Migration)`);
  if (!/\|\s*Profile\s*\|/.test(text) && !/Profile:\s*`/.test(text)) problems.push("does not state a profile");
  if (problems.length) {
    console.error(problems.map((p) => `✗ ${bindingArg}: ${p}`).join("\n"));
    process.exit(1);
  }
  console.log(`✓ ${bindingArg} matches FE DevKit ${kitVersion}`);
  process.exit(0);
}

// --- Skills ------------------------------------------------------------------
const skillNames = fs
  .readdirSync(SKILLS, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

for (const name of skillNames) {
  const file = path.join(SKILLS, name, "SKILL.md");
  if (!fs.existsSync(file)) { fail(path.join(SKILLS, name), "missing SKILL.md"); continue; }
  const fm = frontMatter(file);
  if (!fm) { fail(file, "missing front matter"); continue; }
  const { name: n, description: d } = fm.data;
  if (n !== name) fail(file, `name "${n}" must match folder "${name}"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(n ?? "") || n.length > 64) fail(file, "name must be kebab-case, ≤ 64 chars");
  if (!d) fail(file, "missing description");
  else if (d.length > 1024) fail(file, `description is ${d.length} chars (max 1024)`);
  const bodyLines = fm.body.split("\n").length;
  if (bodyLines > 500) fail(file, `body is ${bodyLines} lines (max 500)`);
}
const count = skillNames.length;
const satellites = skillNames.filter((n) => n !== HUB);

// Hub must route to every skill; catalog must list every skill.
const hubFile = path.join(SKILLS, HUB, "SKILL.md");
const hub = read(hubFile);
for (const n of satellites) if (!hub.includes(`\`@${n}\``)) fail(hubFile, `routing table has no row for @${n}`);
const catalogFile = path.join(SKILLS, HUB, "references/kit-catalog.md");
const catalog = read(catalogFile);
for (const n of skillNames) if (!catalog.includes(`\`${n}\``)) fail(catalogFile, `does not list ${n}`);

// --- Generated facts ---------------------------------------------------------
// "<N> skills" wherever it appears, plus generated skill lists.
const factFiles = [
  path.join(ROOT, "README.md"),
  path.join(ROOT, "AGENTS.md"),
  path.join(ROOT, ".cursor-plugin/marketplace.json"),
  path.join(PLUGIN, "plugin.json"),
  path.join(PLUGIN, ".cursor-plugin/plugin.json"),
  hubFile,
];
const rest = satellites.filter((n) => n !== "fe-next");
const marketplaceDesc = `${count} skills. Default fe-next for a single Next.js App Router app. Hub ${HUB}. Also ${rest.join(", ")}.`;

for (const f of factFiles) {
  let s = read(f);
  const before = s;
  s = s.replace(/\b\d+ skills\b/g, `${count} skills`);
  if (f.endsWith("marketplace.json")) {
    const j = JSON.parse(s);
    j.plugins.find((p) => p.name === "fe-devkit").description = marketplaceDesc;
    s = JSON.stringify(j, null, 2) + "\n";
  }
  if (f === hubFile) {
    // Description lists every satellite after "through".
    s = s.replace(/(enterprise or other React apps through )([\s\S]*?)(\. Resolves)/, (_, a, _list, c) =>
      a + wrap(rest.join(", "), 2, 80 - 2 - a.length) + c);
  }
  if (s !== before) {
    if (FIX) fs.writeFileSync(f, s);
    else fail(f, "generated facts are stale (skill count or skill list); run `node scripts/check.mjs --fix`");
  }
}

// Fold a comma list into YAML continuation lines with `indent` spaces.
function wrap(text, indent, firstWidth) {
  const words = text.split(" ");
  const out = [];
  let line = "";
  let width = firstWidth;
  for (const w of words) {
    if (line && line.length + 1 + w.length > width) { out.push(line); line = w; width = 78 - indent; }
    else line = line ? `${line} ${w}` : w;
  }
  out.push(line);
  return out.join("\n" + " ".repeat(indent));
}

// --- Versions ----------------------------------------------------------------
const versions = {
  "marketplace.json metadata.version": readJson(path.join(ROOT, ".cursor-plugin/marketplace.json")).metadata.version,
  "plugin.json": readJson(path.join(PLUGIN, "plugin.json")).version,
  ".cursor-plugin/plugin.json": readJson(path.join(PLUGIN, ".cursor-plugin/plugin.json")).version,
  "CHANGELOG.md top entry": read(path.join(ROOT, "CHANGELOG.md")).match(/^## (\d+\.\d+\.\d+)/m)?.[1],
};
if (new Set(Object.values(versions)).size !== 1)
  fail(ROOT, "version mismatch: " + Object.entries(versions).map(([k, v]) => `${k}=${v}`).join(", "));

// --- Rules and commands ------------------------------------------------------
for (const f of walk(path.join(PLUGIN, "rules")).filter((f) => f.endsWith(".mdc"))) {
  const fm = frontMatter(f);
  if (!fm?.data.description) fail(f, "rule needs a description");
  if (fm && fm.data.alwaysApply !== "true" && !fm.data.globs) fail(f, "rule needs globs or alwaysApply: true");
}
for (const f of walk(path.join(PLUGIN, "commands")).filter((f) => f.endsWith(".md"))) {
  const fm = frontMatter(f);
  if (!fm?.data.name || !fm?.data.description) fail(f, "command needs name and description");
}

// --- MCP: pinned packages ----------------------------------------------------
const mcpFile = path.join(PLUGIN, "mcp.json");
if (fs.existsSync(mcpFile)) {
  for (const [id, srv] of Object.entries(readJson(mcpFile).mcpServers ?? {})) {
    if (srv.command !== "npx") continue;
    const pkg = (srv.args ?? []).find((a) => !a.startsWith("-"));
    if (!pkg || !/^(@[^/]+\/)?[^@]+@\d+\.\d+\.\d+$/.test(pkg)) fail(mcpFile, `server "${id}" must pin an exact version (got ${pkg})`);
  }
}

// --- Links and anchors -------------------------------------------------------
const slug = (h) =>
  h.trim().toLowerCase().replace(/<[^>]+>/g, "").replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-");
const anchorCache = new Map();
function anchors(file) {
  if (!anchorCache.has(file)) {
    const seen = new Map();
    const set = new Set();
    let inFence = false;
    for (const line of read(file).split("\n")) {
      if (/^\s*```/.test(line)) inFence = !inFence;
      const m = !inFence && line.match(/^#{1,6}\s+(.*)$/);
      if (!m) continue;
      const base = slug(m[1]);
      const k = seen.get(base) ?? 0;
      set.add(k ? `${base}-${k}` : base);
      seen.set(base, k + 1);
    }
    anchorCache.set(file, set);
  }
  return anchorCache.get(file);
}

const docs = walk(ROOT).filter((f) => /\.(md|mdc)$/.test(f) && !f.includes(`${path.sep}docs${path.sep}`));
let links = 0;
for (const f of docs) {
  const text = read(f).replace(/```[\s\S]*?```/g, "");
  for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = m[1];
    if (/^(https?:|mailto:)/.test(target)) continue;
    links++;
    const [p, hash] = target.split("#");
    const dest = p ? path.resolve(path.dirname(f), decodeURI(p)) : f;
    if (!fs.existsSync(dest)) { fail(f, `broken link ${target}`); continue; }
    if (hash && dest.endsWith(".md") && !anchors(dest).has(hash)) fail(f, `missing anchor ${target}`);
  }
}

// --- Report ------------------------------------------------------------------
if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"));
  console.error(`\n${errors.length} problem(s).`);
  process.exit(1);
}
console.log(`✓ ${count} skills, ${links} links, version ${versions["plugin.json"]}${FIX ? " (fixed)" : ""}`);
