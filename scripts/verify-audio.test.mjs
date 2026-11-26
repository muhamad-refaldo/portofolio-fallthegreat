import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const audio = fs.readFileSync(path.join(process.cwd(), "src/lib/audio.ts"), "utf8");
assert.ok(audio.includes('type SoundType = "tap" | "page" | "stamp"'), "sound types missing");
assert.ok(audio.includes("masterGain"), "master gain missing");
assert.ok(audio.includes("0.18"), "page gain not increased");
assert.ok(audio.includes("0.15"), "tap gain not increased");
assert.ok(audio.includes("0.26"), "stamp gain not increased");
assert.ok(audio.includes("0.16"), "longer decay missing");

console.log("audio checks passed");
