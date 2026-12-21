import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const path = file => fileURLToPath(new URL(file, import.meta.url));
const asset = file => path(`assets/${file}`);
await mkdir(asset(""), { recursive: true });
const css = await readFile(path("beet.css"), "utf8");
const mark = await readFile(path("../src/app/icon.svg"), "utf8");
const paths = mark.slice(mark.indexOf("<path"), mark.indexOf("</svg>"));
const colors = block => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[\da-f]{6})/gi)].map(([, k, v]) => [k, v]));
const [dark, light, brand] = css.split("}").map(colors);
assert.deepEqual([...mark.matchAll(/fill="(.*?)"/g)].map(m => m[1]), Object.values(brand), "Check the master SVG and brand palette");

function luminance(hex) {
  const channels = hex.slice(1).match(/../g).map(c => Number.parseInt(c, 16) / 255).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}
for (const theme of [dark, light]) {
  for (const foreground of ["ink", "text", "accent", "success", "error", "focus"]) {
    for (const surface of ["bg", "card"]) {
      const [a, b] = [theme[foreground], theme[surface]].map(luminance).sort((x, y) => y - x);
      assert((a + 0.05) / (b + 0.05) >= (foreground === "focus" ? 3 : 4.5), `${foreground} on ${surface}`);
    }
  }
}
await writeFile(asset("colors.json"), `${JSON.stringify({ brand, dark, light }, null, 2)}\n`);
await writeFile(asset("beet.svg"), mark);
for (const [name, color] of [["black", "#000000"], ["white", "#ffffff"]]) {
  await writeFile(asset(`beet-${name}.svg`), mark.replaceAll(/fill="[^"]*"/g, `fill="${color}"`));
}
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const beet = (x, y, scale) => `<g shape-rendering="crispEdges" transform="translate(${x} ${y}) scale(${scale})">${paths}</g>`;
const text = (x, y, size, color, value, weight = 700) => `<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}">${value}</text>`;
const word = theme => `thebeet<tspan fill="${theme.accent}">.dev</tspan>`;
for (const [name, theme] of [["dark", dark], ["light", light]]) {
  const logo = svg(800, 180, beet(0, 0, 10) + text(205, 125, 100, theme.ink, word(theme)));
  await writeFile(asset(`logo-on-${name}.svg`), logo);
  await sharp(Buffer.from(logo)).png().toFile(asset(`logo-on-${name}.png`));
}
for (const size of [180, 512, 1024]) {
  const scale = Math.round(size / 28);
  const inset = size / 2 - scale * 9;
  const avatar = svg(size, size, `<rect width="100%" height="100%" fill="${dark.bg}"/>${beet(inset, inset, scale)}`);
  await sharp(Buffer.from(avatar)).png().toFile(asset(`avatar-${size}.png`));
}
await sharp(Buffer.from(svg(1152, 1152, beet(0, 0, 64)))).png().toFile(asset("beet.png"));

const landscape = path("../public/rockies.webp");
async function cover(name, width, height, content, fade) {
  const overlay = svg(width, height, `<defs><linearGradient id="night"><stop stop-color="${dark.bg}"/><stop offset="${fade}%" stop-color="${dark.bg}" stop-opacity=".93"/><stop offset="63%" stop-color="${dark.bg}" stop-opacity="0"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#night)"/>${content}`);
  await sharp(landscape).resize(width, height, { position: "right" }).composite([{ input: Buffer.from(overlay) }]).png().toFile(asset(name));
}
await cover("social.png", 1200, 630, beet(76, 116, 5) + text(194, 177, 38, dark.ink, word(dark))
+ text(76, 352, 78, dark.ink, `Serhii Buriak<tspan fill="${dark.accent}">.</tspan>`)
+ text(78, 426, 42, dark.accent, "Full-stack Developer", 400), 48);
await cover("profile.png", 1584, 396, beet(360, 128, 6) + text(498, 208, 72, dark.ink, word(dark)), 56);
