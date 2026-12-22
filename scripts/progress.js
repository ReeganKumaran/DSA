#!/usr/bin/env node
/**
 * Prints which problems are solved and which are still empty stubs.
 * A problem counts as unsolved when every function body in the file is empty.
 * Usage: npm run progress
 */
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const skip = new Set(["node_modules", "scripts", "tests", ".git"]);

function isSolved(source) {
    const code = source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    const bodies = [...code.matchAll(/function\s*\([^)]*\)\s*\{([\s\S]*?)\};?/g)];
    return bodies.some((m) => m[1].trim() !== "");
}

const topics = fs
    .readdirSync(root, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith(".") && !skip.has(d.name))
    .map((d) => d.name)
    .sort();

let total = 0;
let solved = 0;
for (const topic of topics) {
    const files = fs.readdirSync(path.join(root, topic)).filter((f) => f.endsWith(".js")).sort();
    if (files.length === 0) continue;
    const done = files.filter((f) => isSolved(fs.readFileSync(path.join(root, topic, f), "utf8")));
    total += files.length;
    solved += done.length;
    console.log(`\n${topic} (${done.length}/${files.length})`);
    for (const f of files) {
        console.log(`  [${done.includes(f) ? "x" : " "}] ${f.replace(/\.js$/, "")}`);
    }
}
const pct = total ? Math.round((solved / total) * 100) : 0;
console.log(`\nSolved ${solved} of ${total} problems (${pct}%)`);
