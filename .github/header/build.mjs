#!/usr/bin/env node
/**
 * Draw the README header from the text in header.json. Needs only Node, no packages.
 *
 *   node .github/header/build.mjs
 *
 * The scenes come from the 3D desert on malikverse.my.id, with its moving stars or sand. This puts
 * the text on top as letter shapes, so it looks the same in every browser. It also leaves out the
 * stars that would touch the text, and keeps the alt text in both READMEs equal to the image.
 *
 * letters.json holds the shapes of Plus Jakarta Sans and Gelasio; their licences are in fonts/.
 */
import { readFile, writeFile } from "node:fs/promises";

const root = new URL("../../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const write = (path, text) => writeFile(new URL(path, root), text);

/** Positions and sizes in image pixels. A tagline with a `height` puts its halves on separate lines. */
const LAYOUTS = {
  "": { x: 88, width: 1504, name: { y: 176, size: 104 }, tagline: { y: 258, size: 54 } },
  "-mobile": { x: 56, width: 788, name: { y: 142, size: 94 }, tagline: { y: 228, size: 58, height: 190 } },
};
const LINE_HEIGHT = 1.2;
/** Text that is too long shrinks, but not below this: about 12 px on a phone. */
const SMALLEST = 34;

/** Each theme highlights its own half of the tagline. */
const THEMES = {
  day: { name: 'fill="#17394C"', plain: 'fill="#17394C"', accent: 'fill="#C44E2E"' },
  night: { name: 'fill="#fff"', plain: 'fill="#fff" fill-opacity=".82"', accent: 'fill="#F0764F"' },
};

/** Letter spacing in em, and the serif accent drawn a little larger because it runs small. */
const STYLES = {
  name: { spacing: -0.02, scale: 1 },
  plain: { spacing: -0.01, scale: 1 },
  accent: { spacing: 0, scale: 1.08 },
};

const letters = JSON.parse(await read(".github/header/letters.json"));

async function readText() {
  let config;
  try {
    config = JSON.parse(await read("header.json"));
  } catch (err) {
    throw new Error(`header.json can't be read: ${err.message}`);
  }
  const text = {};
  for (const key of ["name", "day", "night"]) {
    if (typeof config?.[key] !== "string") throw new Error(`header.json needs a "${key}" text in quotes`);
    text[key] = config[key].normalize().replace(/\s+/g, " ").trim();
  }
  if (!text.name) throw new Error('"name" in header.json is empty');
  return text;
}

/** Lay out one piece of text. Returns its width and a function that draws it at a point. */
function typeset(style, text, size) {
  const { unitsPerEm, kern, glyphs } = letters[style];
  const { spacing, scale } = STYLES[style];
  const k = (size * scale) / unitsPerEm;
  let pen = 0;
  let shapes = "";
  let previous = "";
  for (const letter of text) {
    if (!glyphs[letter]) throw new Error(`the header font has no "${letter}", so "${text}" can't be drawn`);
    const [advance, shape] = glyphs[letter];
    pen += kern[previous + letter] ?? 0;
    if (shape) shapes += `<path transform="translate(${Math.round(pen)})" d="${shape}"/>`;
    pen += advance + spacing * unitsPerEm;
    previous = letter;
  }
  return {
    size: size * scale,
    width: pen * k,
    draw: (x, y, fill) => `<g ${fill} transform="translate(${+x.toFixed(1)} ${+y.toFixed(1)}) scale(${+k.toFixed(5)})">${shapes}</g>`,
  };
}

/** Try smaller and smaller sizes until `layOut` returns lines that fit. */
function fit(text, size, layOut) {
  for (let s = size; s >= SMALLEST; s--) {
    const lines = layOut(s);
    if (lines) return lines;
  }
  throw new Error(`"${text}" is too long for the header, please shorten it`);
}

/** Break text into lines no wider than `max`. */
function wrap(style, text, size, max) {
  const lines = [];
  for (const word of text.split(" ")) {
    const longer = lines.length ? `${lines.at(-1)} ${word}` : word;
    if (lines.length && typeset(style, longer, size).width > max) lines.push(word);
    else lines.splice(-1, 1, longer);
  }
  return lines;
}

function sideBySide(halves, size, { x, width, tagline }) {
  let left = x;
  const lines = halves.map(({ style, text }) => {
    const line = { style, x: left, y: tagline.y, ...typeset(style, text, size) };
    left += line.width + 0.3 * size;
    return line;
  });
  return left - 0.3 * size <= x + width && lines;
}

function stacked(halves, size, { x, width, tagline }) {
  const lines = halves
    .flatMap(({ style, text }) => wrap(style, text, size, width).map((line) => ({ style, ...typeset(style, line, size) })))
    .map((line, i) => ({ ...line, x, y: tagline.y + i * size * LINE_HEIGHT }));
  return lines.length * size * LINE_HEIGHT <= tagline.height && lines.every((l) => l.width <= width) && lines;
}

function layOutText(text, theme, layout) {
  const { x, width, name, tagline } = layout;
  const halves = ["day", "night"].filter((key) => text[key]).map((key) => ({ text: text[key], style: key === theme ? "accent" : "plain" }));
  const lines = fit(text.name, name.size, (size) => {
    const line = { style: "name", x, y: name.y, ...typeset("name", text.name, size) };
    return line.width <= width && [line];
  });
  if (halves.length) {
    const place = tagline.height ? stacked : sideBySide;
    lines.push(...fit(halves.map((h) => h.text).join(" "), tagline.size, (size) => place(halves, size, layout)));
  }
  return lines;
}

/** A dot this close to a line of text would look like a stray accent or full stop. */
function touches({ x, y, width, size }, dotX, dotY) {
  const room = size * 0.25;
  return dotX > x - room && dotX < x + width + room && dotY > y - size * 0.8 - room && dotY < y + size * 0.25 + room;
}

function draw(scene, lines, fill) {
  return scene
    .replace(/<circle cx="([\d.]+)" cy="([\d.]+)"[^>]*>/g, (dot, x, y) => (lines.some((line) => touches(line, +x, +y)) ? "" : dot))
    .replace("<!--text-->", () => lines.map((line) => line.draw(line.x, line.y, fill[line.style])).join("\n"));
}

async function build() {
  const text = await readText();
  const images = [];
  for (const theme of Object.keys(THEMES)) {
    for (const [suffix, layout] of Object.entries(LAYOUTS)) {
      const scene = await read(`.github/header/scenes/${theme}${suffix}.svg`);
      images.push([`assets/header-${theme}${suffix}.svg`, draw(scene, layOutText(text, theme, layout), THEMES[theme])]);
    }
  }
  // nothing is written until all four images could be drawn
  for (const [path, svg] of images) {
    await write(path, svg);
    console.log(`${path}  ${Math.round(svg.length / 1024)} KB`);
  }

  const spoken = [text.name, text.day, text.night].filter(Boolean).map((t) => (/[.!?…]$/.test(t) ? t : `${t}.`)).join(" ");
  const alt = spoken.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  for (const file of ["README.md", "README.id.md"]) {
    const readme = await read(file);
    await write(file, readme.replace(/(<img src="assets\/header-day\.svg"[^>]* alt=")[^"]*/, (_, start) => start + alt));
  }
  console.log(`alt text: ${spoken}`);
}

try {
  await build();
} catch (err) {
  // "::error" makes GitHub show the reason on the workflow run; the old header stays in place
  console.log(`::error file=header.json::${err.message}`);
  process.exit(1);
}
