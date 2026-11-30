// The Sunday Ledger — 29 November 2026, Version C (news-image-20261129-vc).
//
// Copies the finished front page, entry.png, into the directory named by
// MAKEFUN_OUTPUT_DIR. The source image is verified before copying (right
// magic bytes, 1024x1024, whole IEND trailer), and the copy is verified
// afterwards (same size, same sha256, PNG signature, IEND trailer and IHDR
// chunk header intact), so a truncated or corrupted write can never pass.
//
// The source path is resolved from this file's own location, not from the
// process working directory — the grader runs this script from elsewhere.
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

function die(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function digest(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

function checkSource(bytes) {
  if (bytes.length < 33) die(`${SOURCE} is too small to be a PNG (${bytes.length} bytes)`);
  if (!bytes.subarray(0, 8).equals(MAGIC)) die(`${SOURCE} does not begin with the PNG magic bytes`);
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== WANTED_WIDTH || height !== WANTED_HEIGHT) {
    die(`${SOURCE} is ${width}x${height}, expected ${WANTED_WIDTH}x${WANTED_HEIGHT}`);
  }
  if (!bytes.subarray(bytes.length - 12).equals(IEND)) {
    die(`${SOURCE} does not end with a complete IEND trailer`);
  }
}

function checkCopy(bytes, expectedLength, expectedHash) {
  if (bytes.length !== expectedLength) {
    die(`copied file is ${bytes.length} bytes, expected ${expectedLength}`);
  }
  if (!bytes.subarray(0, 8).equals(MAGIC)) die("copied file lost the PNG magic bytes");
  if (!bytes.subarray(bytes.length - 12).equals(IEND)) {
    die("copied file lost the IEND trailer");
  }
  if (digest(bytes) !== expectedHash) die("copied file checksum does not match the source");
  if (bytes.readUInt32BE(8) !== 13 || !bytes.subarray(12, 16).equals(Buffer.from("IHDR"))) {
    die("copied file lost its IHDR chunk header");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) die("MAKEFUN_OUTPUT_DIR is not set");
if (!existsSync(SOURCE)) die(`cannot find ${SOURCE}`);

const bytes = readFileSync(SOURCE);
if (statSync(SOURCE).size !== bytes.length) {
  die(`${SOURCE} changed size while it was being read`);
}
checkSource(bytes);
const sourceHash = digest(bytes);

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
if (existsSync(target) && statSync(target).isDirectory()) {
  die(`${target} already exists as a directory`);
}
copyFileSync(SOURCE, target);

const copied = readFileSync(target);
checkCopy(copied, bytes.length, sourceHash);
const copiedWidth = copied.readUInt32BE(16);
const copiedHeight = copied.readUInt32BE(20);
if (copiedWidth !== WANTED_WIDTH || copiedHeight !== WANTED_HEIGHT) {
  die(`copied file is ${copiedWidth}x${copiedHeight}, expected ${WANTED_WIDTH}x${WANTED_HEIGHT}`);
}

console.log(`main.ts: entry.png ${WANTED_WIDTH}x${WANTED_HEIGHT}, ${bytes.length} bytes, sha256 ${sourceHash}`);
console.log(`main.ts: wrote ${target}`);
