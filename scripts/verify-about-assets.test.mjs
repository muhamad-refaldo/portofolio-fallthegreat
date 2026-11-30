import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const images = path.join(root, "public/images");
const logos = path.join(images, "logos");
const outputs = [
  path.join(images, "about-portrait.webp"),
  path.join(images, "about-naruto.webp"),
  ...["unpam", "arridho", "lazada", "shopee", "pos"].map((name) => path.join(logos, `${name}.webp`)),
];

for (const file of outputs) {
  assert.ok(fs.existsSync(file), `missing processed asset: ${path.relative(root, file)}`);
  const head = fs.readFileSync(file).subarray(0, 12).toString("ascii");
  assert.ok(head.startsWith("RIFF") && head.includes("WEBP"), `not WebP: ${path.relative(root, file)}`);
}
for (const raw of ["about-portrait.jpg", "about-portrait-raw.jpg", "about-naruto-raw.jpg"]) {
  assert.ok(!fs.existsSync(path.join(images, raw)), `raw asset remains: ${raw}`);
}
const script = fs.readFileSync(path.join(root, "scripts/process-about-assets.py"), "utf8");
assert.ok(script.includes("CANVAS_W, CANVAS_H = 900, 1200"), "shared 3:4 transparent canvas missing");
assert.ok(script.includes("decontaminate_edges"), "edge color decontamination missing");
assert.ok(script.includes("NARUTO_OFFSET"), "deterministic Naruto alignment missing");
assert.ok(script.includes("PORTRAIT_EYE") && script.includes("NARUTO_SOURCE_EYE") && script.includes("NARUTO_SCALE") && script.includes("NARUTO_ALIGNMENT"), "eye alignment landmarks missing");
assert.ok(script.includes("MinFilter(") && script.includes("GaussianBlur("), "edge refinement missing");
assert.ok(script.includes("verify_alignment") && script.includes("debug.unlink"), "visual alignment debug-and-cleanup missing");
assert.ok(!/urllib|requests|http|socket|boto3|fetch\(/.test(script), "script must be local-only");

const [portrait, naruto] = outputs.slice(0, 2).map((file) => {
  const bytes = fs.readFileSync(file);
  assert.ok(bytes.includes(Buffer.from("VP8X")) || bytes.includes(Buffer.from("VP8 ")) || bytes.includes(Buffer.from("VP8L")), `WebP payload missing: ${file}`);
  return bytes.length;
});
assert.ok(portrait > 0 && naruto > 0, "processed portrait layers must be non-empty");

console.log("about asset checks passed");
