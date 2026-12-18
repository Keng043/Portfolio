import { readFileSync, existsSync } from "node:fs";
import { runInNewContext } from "node:vm";
import ts from "typescript";

function loadData(path) {
  const source = readFileSync(path, "utf8");
  const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const exports = {};
  runInNewContext(js, { exports });
  return exports;
}

const { PROJECT_DETAILS } = loadData("src/data/projectDetails.ts");
const { FEATURED_PROJECT_IDS, SHOWCASE_PROJECT_IDS, NODE_POSITIONS, LINKS } = loadData("src/data/nodes.ts");
const errors = [];
const slugs = new Set();
for (const project of PROJECT_DETAILS) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) || slugs.has(project.slug)) {
    errors.push(`Invalid or duplicate slug: ${project.slug}`);
  }
  slugs.add(project.slug);
  for (const field of ["title", "index", "summary", "problem", "solution", "role", "result"]) {
    if (!project[field]?.trim()) errors.push(`${project.slug}: missing ${field}`);
  }
  for (const image of project.images ?? []) {
    if (!image.src.startsWith("/") || !existsSync(`public${image.src}`)) {
      errors.push(`${project.slug}: missing image ${image.src}`);
    }
  }
}
const featured = new Set(FEATURED_PROJECT_IDS);
if (featured.size !== FEATURED_PROJECT_IDS.length) errors.push("Duplicate featured project");
const showcase = new Set(SHOWCASE_PROJECT_IDS);
if (showcase.size !== SHOWCASE_PROJECT_IDS.length) errors.push("Duplicate showcase project");
for (const id of showcase) if (!slugs.has(id)) errors.push(`Unknown showcase project: ${id}`);
for (const id of featured) if (!showcase.has(id)) errors.push(`Featured project missing from showcase: ${id}`);
const nodes = new Set(NODE_POSITIONS.map((node) => node.id));
for (const id of nodes) if (!showcase.has(id)) errors.push(`Node has no showcase project: ${id}`);
for (const link of LINKS) for (const id of link) if (!nodes.has(id)) errors.push(`Unknown node in link: ${id}`);
const recognition = readFileSync("src/components/RecognitionCarousel.tsx", "utf8");
for (const match of recognition.matchAll(/href: "\/projects\/([^"]+)"/g)) {
  if (!slugs.has(match[1])) errors.push(`Unknown recognition project: ${match[1]}`);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Content check passed for ${slugs.size} project pages.`);
}
