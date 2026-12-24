// Generates public/og.png (1200x630) and the favicon bitmaps from the brand colour,
// the font, the logo and real app screens. Run with: npm run og
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import opentype from "opentype.js";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const W = 1200;
const H = 630;

const colors = { bg: "#FFC929", text: "#1C1600" };
const tagline = ["Small apps,", "handmade", "in Riudoms."];
const screens = ["rallyhud-1", "sadtrombone-1"].map((name) => `${root}src/assets/screens/${name}.png`);

// Fonts are converted to outlines because the SVG renderer cannot load web fonts.
const loadFont = (path) => {
  const buf = readFileSync(path);
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};
const heavy = loadFont(`${root}node_modules/@fontsource/gabarito/files/gabarito-latin-800-normal.woff`);
const medium = loadFont(`${root}node_modules/@fontsource/gabarito/files/gabarito-latin-500-normal.woff`);

// opentype.js cannot apply these fonts' contextual substitutions, so glyphs are laid out
// one by one (advance widths only, no ligatures), which is enough for a short headline.
// opentype.js' own serialiser can emit exponent notation (e.g. 1e-7), which breaks the
// renderer, so path commands are written out with fixed decimals.
const pathData = (path) =>
  path.commands
    .map((c) => {
      const n = (v) => Number(v.toFixed(2));
      switch (c.type) {
        case "M":
        case "L":
          return `${c.type}${n(c.x)} ${n(c.y)}`;
        case "Q":
          return `Q${n(c.x1)} ${n(c.y1)} ${n(c.x)} ${n(c.y)}`;
        case "C":
          return `C${n(c.x1)} ${n(c.y1)} ${n(c.x2)} ${n(c.y2)} ${n(c.x)} ${n(c.y)}`;
        default:
          return "Z";
      }
    })
    .join("");

const textPath = (font, text, x, y, size, fill) => {
  const scale = size / font.unitsPerEm;
  let cursor = x;
  let paths = "";
  for (const char of text) {
    const glyph = font.charToGlyph(char);
    paths += `<path d="${pathData(glyph.getPath(cursor, y, size))}"/>`;
    cursor += glyph.advanceWidth * scale;
  }
  return `<g fill="${fill}">${paths}</g>`;
};

const left = 72;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${colors.bg}"/>
  ${textPath(medium, "yapplic.com", left, 118, 40, colors.text)}
  ${tagline.map((line, i) => textPath(heavy, line, left, 330 + i * 92, 92, colors.text)).join("")}
</svg>`;

// Phones run off the bottom edge, as in the strip on the home page.
const screenW = 240;
const frame = 9;
const phoneW = screenW + frame * 2;
const phones = await Promise.all(
  screens.map(async (file, i) => {
    const phoneH = H - (190 - i * 60);
    const shape = (w, h, r, fill) =>
      Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h + 80}" rx="${r}" fill="${fill}"/></svg>`);
    const screenH = Math.min(phoneH - frame, Math.floor(screenW * 2.08));
    const screen = await sharp(file)
      .resize({ width: screenW })
      .extract({ left: 0, top: 0, width: screenW, height: screenH })
      .ensureAlpha()
      .png()
      .toBuffer();
    const clipped = await sharp(screen)
      .composite([{ input: shape(screenW, screenH, 34, "#000"), blend: "dest-in" }])
      .png()
      .toBuffer();
    const input = await sharp(shape(phoneW, phoneH, 43, "#0B0B0C"))
      .composite([{ input: clipped, left: frame, top: frame }])
      .png()
      .toBuffer();
    return { input, left: W - 48 - (2 - i) * phoneW - (1 - i) * 24, top: H - phoneH };
  }),
);

const png = await sharp(Buffer.from(svg)).composite(phones).png({ compressionLevel: 9 }).toBuffer();
writeFileSync(`${root}public/og.png`, png);

// Favicon bitmaps. The ICO wraps PNGs, which every current browser reads.
const favicon = readFileSync(`${root}public/favicon.svg`, "utf8");
const icon = (size, source = favicon) => sharp(Buffer.from(source), { density: 144 }).resize(size, size).png().toBuffer();
writeFileSync(`${root}public/favicon.png`, await icon(256));
// iOS rounds the corners itself, so this one is a full square.
writeFileSync(`${root}public/apple-touch-icon.png`, await icon(180, favicon.replace(/ rx="\d+"/, "")));
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((size) => icon(size)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
images.forEach((image, i) => {
  const at = 6 + 16 * i;
  header.writeUInt8(sizes[i], at);
  header.writeUInt8(sizes[i], at + 1);
  header.writeUInt16LE(1, at + 4);
  header.writeUInt16LE(32, at + 6);
  header.writeUInt32LE(image.length, at + 8);
  header.writeUInt32LE(offset, at + 12);
  offset += image.length;
});
writeFileSync(`${root}public/favicon.ico`, Buffer.concat([header, ...images]));
console.log(`public/og.png (${(png.length / 1024).toFixed(0)} KB) and favicons written`);
