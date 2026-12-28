import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import assert from "node:assert/strict";
const dir = mkdtempSync(tmpdir() + "/cart-");
const read = (file) => readFileSync(dir + "/" + file, "utf8");
try {
  const output = execFileSync(
    process.env.KUJO_BIN || "kujo",
    ["run", "media/siteprobe/demo.kujo", "--", dir],
    { cwd: "../..", encoding: "utf8", timeout: 40000 },
  );
  const [a, b, ...rest] = output.trim().split(/\n+/);
  const summary = (name) => JSON.parse(name).counts;
  const paths = (value) =>
    JSON.parse(
      JSON.stringify(value).replaceAll(/http:\/\/127\.0\.0\.1:\d+/g, ""),
    );
  const finding = JSON.parse(read("before/findings.json")).findings[0];
  const link = JSON.parse(read("before/links.json")).links[0];
  const pages = read("after/pages.jsonl")
    .trim()
    .split("\n")
    .map((row) => JSON.parse(row))
    .map(({ url, status }) => ({ url, status }));
  const proof = paths({
    Before: summary(a),
    Finding: {
      check: finding.check,
      severity: finding.severity,
      target: finding.target,
      evidence: finding.evidence,
    },
    Link: link,
    After: summary(b),
    Pages: pages,
    Compare: JSON.parse(rest.join("\n")).changes,
  });
  assert.equal(proof.Finding.evidence.status, 404);
  assert.equal(proof.Link.target, proof.Finding.target);
  assert.deepEqual(
    proof.Pages.find((p) => p.url === "/checkout"),
    { url: "/checkout", status: 200 },
  );
  assert.equal(proof.After.findings, 0);
  assert.ok(proof.Compare.some((c) => c.type === "LINKS CHANGED"));
  if (process.argv.includes("--record"))
    writeFileSync("proof.json", JSON.stringify(proof, null, 2) + "\n");
  else assert.deepEqual(proof, JSON.parse(readFileSync("proof.json")));
  console.log("Verified both crawl gates, validated runs, link and comparison");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
