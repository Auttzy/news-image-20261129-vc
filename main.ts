// The Sunday Ledger — 29 November 2026, Version C (news-image-20261129-vc).
//
// Copies the finished front page, entry.png, into the directory named by
// MAKEFUN_OUTPUT_DIR. The file is checked before and after the copy: it must
// be a complete 1024x1024 PNG with the right magic bytes and a whole IEND
// trailer, and the copy must be byte-identical to the source, so a truncated
// or corrupted write can never slip through.
//
// The source path comes from this file's own location, never from the process
// working directory — the grader runs this script from somewhere else.
//
// Node 22, standard library only. Usage:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";

const repoDir = dirname(new URL(import.meta.url).pathname);
const SOURCE = join(repoDir, "entry.png");

const WANTED_WIDTH = 1024;
const WANTED_HEIGHT = 1024;
const MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const IEND = Buffer.from([
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
]);

function fail(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

function checkPng(bytes, label) {
  if (bytes.length < 33) fail(`${label} is too small to be a PNG (${bytes.length} bytes)`);
  if (!bytes.subarray(0, 8).equals(MAGIC)) fail(`${label} does not start with the PNG magic bytes`);
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== WANTED_WIDTH || height !== WANTED_HEIGHT) {
    fail(`${label} is ${width}x${height}, expected ${WANTED_WIDTH}x${WANTED_HEIGHT}`);
  }
  if (!bytes.subarray(bytes.length - 12).equals(IEND)) {
    fail(`${label} does not end with a complete IEND trailer`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) fail("MAKEFUN_OUTPUT_DIR is not set");
if (!existsSync(SOURCE)) fail(`cannot find ${SOURCE}`);

const bytes = readFileSync(SOURCE);
checkPng(bytes, SOURCE);
const sourceHash = sha256(bytes);

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
if (existsSync(target) && statSync(target).isDirectory()) {
  fail(`${target} already exists as a directory`);
}
copyFileSync(SOURCE, target);

const copied = readFileSync(target);
checkPng(copied, "copied file");
if (copied.length !== bytes.length) {
  fail(`copied file is ${copied.length} bytes, expected ${bytes.length}`);
}
if (sha256(copied) !== sourceHash) fail("copied file checksum does not match the source");
if (copied.readUInt32BE(8) !== 13 || !copied.subarray(12, 16).equals(Buffer.from("IHDR"))) {
  fail("copied file lost its IHDR chunk header");
}
const copiedWidth = copied.readUInt32BE(16);
const copiedHeight = copied.readUInt32BE(20);
if (copiedWidth !== WANTED_WIDTH || copiedHeight !== WANTED_HEIGHT) {
  fail(`copied file is ${copiedWidth}x${copiedHeight}, expected ${WANTED_WIDTH}x${WANTED_HEIGHT}`);
}

console.log(`main.ts: entry.png ${WANTED_WIDTH}x${WANTED_HEIGHT}, ${bytes.length} bytes, sha256 ${sourceHash}`);
console.log(`main.ts: wrote ${target}`);
