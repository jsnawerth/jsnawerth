import { readFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import ts from "typescript";

const root = process.cwd();
const source = await readFile(join(root, "src/data/seo.ts"), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const exported = {};
new Function("exports", compiled)(exported);
const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://jsnvportfolio.netlify.app";
const rows = [];
const escape = (value) => value.replaceAll("|", "\\|").replaceAll("\n", " ");

for (const locale of ["en", "it", "es"]) {
  const copy = exported.seoCopy[locale];
  const messages = JSON.parse(await readFile(join(root, `src/messages/${locale}.json`), "utf8"));
  const pages = [
    ["", copy.homeTitle, copy.homeDescription, "default.jpg"],
    ["about", copy.aboutTitle, copy.aboutDescription, "about.jpg"],
    ["projects", copy.projectsTitle, copy.projectsDescription, "default.jpg"],
    ["contact", copy.contactTitle, copy.contactDescription, "default.jpg"],
  ];
  for (const [slug, title] of Object.entries(copy.projectTitles)) {
    pages.push([`projects/${slug}`, `${title} | JSNV`, slug === "ritmo-academy" ? copy.ritmoDescription : messages.projects.items[slug].summary, `${slug}.jpg`]);
  }
  for (const [path, title, description, image] of pages) {
    const route = `/${locale}${path ? `/${path}` : ""}`;
    rows.push(`| ${route} | ${escape(title)} | ${escape(description)} | ${image} |`);
  }
}

const output = join(root, "artifacts/seo-cv-review");
await mkdir(output, { recursive: true });
await writeFile(
  join(output, "metadata-inventory.md"),
  `# Localized Metadata Inventory\n\nCanonical origin: ${origin}. Each route is self-canonical and links to the equivalent English, Italian, Spanish and x-default routes. Social images are under /resources/img/social/.\n\n| Route | Title | Description | Social image |\n| --- | --- | --- | --- |\n${rows.join("\n")}\n`,
  "utf8",
);
console.log(`Generated ${rows.length} localized metadata entries.`);
