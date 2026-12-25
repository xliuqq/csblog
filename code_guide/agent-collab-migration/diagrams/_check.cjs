// Verify every finalized artifact: ok + 4 gates green from its finalize receipt.
const fs = require("fs");
const path = require("path");
const pairs = [
  ["dsh-dev-workflow", "workflow"],
  ["dsh-dev-tools-overview", "workflow"],
  ["detail-1-context", "workflow"],
  ["detail-2-implement", "workflow"],
  ["detail-3-verify-gates", "workflow"],
  ["detail-4-record", "workflow"],
  ["detail-5-review", "workflow"],
  ["migration-map-tree", "tree"],
];
let allGreen = true;
for (const [name] of pairs) {
  const html = path.join(__dirname, name + ".html");
  const receipt = path.join(__dirname, name + ".finalize.json");
  if (!fs.existsSync(html)) { console.log("MISSING-HTML", name); allGreen = false; continue; }
  if (!fs.existsSync(receipt)) { console.log("MISSING-RECEIPT", name); allGreen = false; continue; }
  const r = JSON.parse(fs.readFileSync(receipt, "utf8"));
  const g = r.gates || {};
  const bad = Object.entries(g).filter(([, v]) => v !== "pass").map(([k, v]) => k + "=" + v);
  console.log(r.ok && bad.length === 0 ? "PASS" : "FAIL", name, bad.join(",") || "all-4-green");
  if (!(r.ok && bad.length === 0)) allGreen = false;
}
console.log(allGreen ? "ALL-GREEN" : "HAS-FAILURES");
