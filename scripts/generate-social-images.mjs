import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

const output = join(process.cwd(), "public/resources/img/social");
const imageRoot = join(process.cwd(), "public/resources/img");
const projects = [
  ["ritmo-academy", "ritmo-academy/ritmo-cover.webp", "Ritmo Academy"],
  ["il-glicine", "il-glicine/glicine-cover.webp", "Il Glicine"],
  ["buzzoni", "buzzoni/buzzoni-cover.webp", "Officina Buzzoni"],
  ["ecommerce", "ecommerce/commerce-cover.webp", "Commerce"],
  ["business-site", "business-site/cojones-cover.webp", "Cojones"],
  ["responsive-club", "responsive-club/buddy-cover.webp", "Buddy Golf Club"],
  ["colmar-academy", "colmar-academy/colmar-cover.webp", "Colmar Academy"],
  ["web-style-guide", "website-guide/spectrum-cover.webp", "Spectrum"],
  ["phrase-generator", "phrase-generator/inspire-cover.webp", "Inspire"],
];

const escape = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

await mkdir(output, { recursive: true });

for (const [slug, image, title] of projects) {
  const overlay = Buffer.from(
    `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0c0b" stop-opacity=".35"/><stop offset=".48" stop-color="#0c0c0b" stop-opacity="0"/><stop offset="1" stop-color="#0c0c0b" stop-opacity=".88"/></linearGradient></defs><rect width="1200" height="630" fill="url(#shade)"/><text x="64" y="72" fill="#fff" font-family="Arial,sans-serif" font-size="29" font-weight="700">JSNV.</text><text x="64" y="538" fill="#fff" font-family="Arial,sans-serif" font-size="${title.length > 18 ? 64 : 76}" font-weight="600">${escape(title)}</text><text x="67" y="578" fill="#e2e0d9" font-family="Arial,sans-serif" font-size="20">JERRY NAWERTH  /  PROJECTS</text></svg>`,
  );
  await sharp(join(imageRoot, "projects", image))
    .resize(1200, 630, { fit: "cover" })
    .composite([{ input: overlay }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(join(output, `${slug}.jpg`));
}

const portrait = await sharp(join(imageRoot, "professional-portrait.webp")).resize(470, 630, { fit: "cover", position: "attention" }).toBuffer();
for (const [name, descriptor] of [
  ["default", "FULL-STACK DEVELOPER"],
  ["about", "DEVELOPER  /  IT SUPPORT"],
]) {
  const overlay = Buffer.from(
    `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="730" height="630" fill="#111110"/><path d="M64 120H660M64 550H660" stroke="#565650" stroke-width="1"/><text x="64" y="78" fill="#f2f0e9" font-family="Arial,sans-serif" font-size="29" font-weight="700">JSNV.</text><text x="64" y="312" fill="#f2f0e9" font-family="Arial,sans-serif" font-size="72" font-weight="600">Jerry Nawerth</text><text x="66" y="360" fill="#c4c1b9" font-family="Arial,sans-serif" font-size="24">${descriptor}</text><text x="66" y="590" fill="#a4a29a" font-family="Arial,sans-serif" font-size="18">DEVELOPER BASED IN ITALY</text></svg>`,
  );
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#111110" } })
    .composite([{ input: portrait, left: 730, top: 0 }, { input: overlay }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(join(output, `${name}.jpg`));
}

console.log(`Generated ${projects.length + 2} social images in ${output}`);
