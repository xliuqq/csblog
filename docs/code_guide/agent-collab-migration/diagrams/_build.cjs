// One-shot build: assemble candidates for the target directory from the
// deepseek-harness .archify sources, injecting the annotated explanations
// from the overview candidate into the dev-workflow candidate by node id.
const fs = require("fs");
const path = require("path");

const SRC = "D:/liuzhiqiang/repos/deepseek-harness/.archify/2026-12-20";
const TOOLS = path.join(SRC, "dsh-dev-tools");
const OUT = __dirname;

const read = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const write = (name, obj) =>
  fs.writeFileSync(path.join(OUT, name), JSON.stringify(obj, null, 2) + "\n");

const overview = read(path.join(TOOLS, "candidate-overview.json"));
const d1 = read(path.join(TOOLS, "candidate-d1.json"));
const d2 = read(path.join(TOOLS, "candidate-d2.json"));
const d3 = read(path.join(TOOLS, "candidate-d3.json"));
const d4 = read(path.join(TOOLS, "candidate-d4.json"));
const d5 = read(path.join(TOOLS, "candidate-d5.json"));
const workflow = read(path.join(SRC, "dsh-dev-workflow", "candidate.json"));
const migration = read(path.join(SRC, "migration-map", "candidate.json"));

// overview carries the annotated 【目标/工具/迁移】 texts; the standalone
// dev-workflow diagram shares the same node ids, so adopt them verbatim.
const annotated = new Map(overview.nodes.map((n) => [n.id, n.explanation]));
for (const node of workflow.nodes) {
  const text = annotated.get(node.id);
  if (text) node.explanation = text;
}

// The overview is the top of the drill-down chain; it has no parent.
delete overview.meta.parentHref;

write("tools-overview.json", overview);
write("detail-1-context.json", d1);
write("detail-2-implement.json", d2);
write("detail-3-verify-gates.json", d3);
write("detail-4-record.json", d4);
write("detail-5-review.json", d5);
write("dev-workflow.json", workflow);
write("migration-map.json", migration);

console.log("candidates written:", fs.readdirSync(OUT).filter((f) => f.endsWith(".json")).join(", "));
