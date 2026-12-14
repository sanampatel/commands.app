#!/usr/bin/env node
/**
 * Keeps data/lastmod.json in step with the command data, so the sitemap can
 * give Google an accurate <lastmod> for every page.
 *
 * Each entry stores a hash of the command (or technology) and the date that
 * hash last changed. A run compares the current data with the stored hashes:
 * new or edited entries get today's date (UTC), removed ones are dropped and
 * untouched ones keep their date. Runs as part of `npm run build`, so commit
 * data/lastmod.json together with any data change.
 *
 *   node scripts/update-lastmod.mjs             update from the working tree
 *   node scripts/update-lastmod.mjs --from-git  rebuild every date from git history first
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outFile = join(root, "data", "lastmod.json");
const DATA_PATHS = ["data/commands", "data/technologies.json"];

const hash = (value) => createHash("sha1").update(JSON.stringify(value)).digest("hex").slice(0, 12);

/** Hash every technology and command. Keys: "<tech>" and "<tech>/<command>". */
function snapshot(technologies, commandFiles) {
  const entries = {};
  for (const tech of technologies) entries[tech.id] = hash(tech);
  for (const [techId, commands] of Object.entries(commandFiles)) {
    for (const cmd of commands) entries[`${techId}/${cmd.id}`] = hash(cmd);
  }
  return entries;
}

function apply(store, entries, date) {
  const next = {};
  for (const [key, h] of Object.entries(entries)) {
    next[key] = store[key]?.hash === h ? store[key] : { hash: h, date };
  }
  return next;
}

function workingTreeSnapshot() {
  const technologies = JSON.parse(readFileSync(join(root, "data", "technologies.json"), "utf8"));
  const dir = join(root, "data", "commands");
  const commandFiles = {};
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    commandFiles[basename(file, ".json")] = JSON.parse(readFileSync(join(dir, file), "utf8"));
  }
  return snapshot(technologies, commandFiles);
}

const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });

/** Replay every commit that touched the data, oldest first, dating each change by its commit. */
function storeFromGit() {
  let store = {};
  const commits = git("log", "--reverse", "--format=%H %cs", "--", ...DATA_PATHS).trim().split("\n").filter(Boolean);
  for (const line of commits) {
    const [sha, date] = line.split(" ");
    const files = git("ls-tree", "--name-only", sha, "data/commands/").trim().split("\n").filter((f) => f.endsWith(".json"));
    let technologies = [];
    try {
      technologies = JSON.parse(git("show", `${sha}:data/technologies.json`));
    } catch {
      // technologies.json did not exist yet in this commit.
    }
    const commandFiles = {};
    for (const file of files) commandFiles[basename(file, ".json")] = JSON.parse(git("show", `${sha}:${file}`));
    store = apply(store, snapshot(technologies, commandFiles), date);
  }
  return store;
}

const fromGit = process.argv.includes("--from-git");
const today = new Date().toISOString().slice(0, 10);

const previous = existsSync(outFile) ? JSON.parse(readFileSync(outFile, "utf8")) : {};
const base = fromGit ? storeFromGit() : previous;
const store = apply(base, workingTreeSnapshot(), today);

const sorted = Object.fromEntries(Object.keys(store).sort().map((k) => [k, store[k]]));
const output = `${JSON.stringify(sorted, null, 2)}\n`;
const changed = Object.keys(sorted).filter((k) => previous[k]?.date !== sorted[k].date).length;
const removed = Object.keys(previous).filter((k) => !(k in sorted)).length;

if (existsSync(outFile) && readFileSync(outFile, "utf8") === output) {
  console.log(`lastmod: up to date (${Object.keys(sorted).length} entries)`);
} else {
  writeFileSync(outFile, output);
  console.log(`lastmod: wrote ${Object.keys(sorted).length} entries (${changed} dated, ${removed} removed)`);
}
