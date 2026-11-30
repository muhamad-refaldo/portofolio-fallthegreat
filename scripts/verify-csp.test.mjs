import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const config = fs.readFileSync(path.join(root, "next.config.ts"), "utf8");
const layout = fs.readFileSync(path.join(root, "src/app/layout.tsx"), "utf8");
const page = fs.readFileSync(path.join(root, "src/app/page.tsx"), "utf8");

assert.equal((config.match(/key: "Content-Security-Policy"/g) ?? []).length, 1, "exactly one CSP header must exist");
assert.ok(config.includes('process.env.NODE_ENV !== "production"'), "CSP must branch on NODE_ENV");
assert.ok(config.includes('isDev ? " \'unsafe-eval\'" : ""'), "unsafe-eval must be dev-only");
assert.ok(config.includes("script-src 'self' 'unsafe-inline'"), "base script-src must remain");
for (const token of [
  "default-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
  "form-action 'self' mailto: https://wa.me",
]) {
  assert.ok(config.includes(token), `CSP directive missing: ${token}`);
}
assert.ok(!layout.includes("Content-Security-Policy"), "layout must not duplicate CSP");
assert.ok(!page.includes("Content-Security-Policy"), "page must not duplicate CSP");
for (const file of ["middleware.ts", "middleware.js", "proxy.ts", "proxy.js", "src/middleware.ts", "src/middleware.js", "src/proxy.ts", "src/proxy.js"]) {
  assert.ok(!fs.existsSync(path.join(root, file)), `unexpected CSP-capable file: ${file}`);
}

console.log("csp checks passed");
