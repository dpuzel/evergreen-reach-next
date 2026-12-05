#!/usr/bin/env node
/**
 * Pre-publish porch JSON check (Mailman / Build).
 * Usage: node scripts/porch-check.mjs [slug ...] [--keep-out "Name"]
 * No args: scan every src/content/porch/*.json
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "src/content/porch");

const args = process.argv.slice(2);
const keepOut = [];
const slugs = [];
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === "--keep-out" && args[i + 1]) {
    keepOut.push(args[i + 1]);
    i += 1;
    continue;
  }
  slugs.push(args[i]);
}

const files = slugs.length
  ? slugs.map((slug) => `${slug.replace(/\.json$/, "")}.json`)
  : fs.readdirSync(dir).filter((name) => name.endsWith(".json"));

function warningsFor(report) {
  const warnings = [];
  const authored = report.plainWords;
  if (
    !authored?.wrong?.trim() ||
    !authored?.cost?.trim() ||
    !authored?.fix?.trim()
  ) {
    warnings.push("missing plainWords (wrong, cost, fix)");
  }
  const blob = JSON.stringify(report);
  if (blob.includes("\u2014")) warnings.push("em dash in copy");
  if (/google business profile/i.test(blob)) {
    warnings.push('phrase "Google Business Profile" (say "Google listing")');
  }
  for (const name of keepOut) {
    const needle = name.trim();
    if (!needle) continue;
    if (blob.toLowerCase().includes(needle.toLowerCase())) {
      warnings.push(`keep-out name: ${needle}`);
    }
  }
  return warnings;
}

let flagged = 0;
for (const name of files.sort()) {
  const file = path.join(dir, name);
  if (!fs.existsSync(file)) {
    console.error(`missing ${name}`);
    flagged += 1;
    continue;
  }
  const report = JSON.parse(fs.readFileSync(file, "utf8"));
  const warnings = warningsFor(report);
  if (!warnings.length) continue;
  flagged += 1;
  console.log(`${report.slug || name}:`);
  for (const warning of warnings) console.log(`  - ${warning}`);
}

if (!flagged) {
  console.log(`ok: ${files.length} porch file(s), no warnings`);
  process.exit(0);
}
console.log(`\n${flagged} of ${files.length} file(s) with warnings`);
process.exit(1);
