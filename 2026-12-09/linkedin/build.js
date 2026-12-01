#!/usr/bin/env node
/**
 * Renders the LinkedIn graphics for the Amsterdam "Year in Review" meetup.
 *
 *   node build.js
 *
 * Everything visual comes from the Claude Community event kit and is used
 * unchanged: the arched wordmark and the high-five illustration are lifted
 * straight out of Social-Event-Meetup.svg, text is set in the two kit fonts,
 * and only the three kit colors are used.
 *
 * The kit files are not redistributable, so they are not committed. Either
 * set CLAUDE_KIT to the kit folder from the Community Drive (the one holding
 * "01 Social Assets" and "03 Font files"), or copy these into ../../assets:
 *   Social-Event-Meetup.svg
 *   AnthropicSansDisplay-Semibold-Static.otf
 *   AnthropicSerifDisplay-Light-Static.otf
 *
 * Requires Node and Playwright (npm i playwright && npx playwright install chromium).
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const EVENT = {
  city: "Amsterdam",
  title: "Year in Review",
  date: "Wed 9 Dec 2026",
  time: "19:00–21:30",
  program: "Talks · Panel · End-year drinks",
  location: "Within the A10 ring road",
  hosts: "Hosted by Vincent Bruijn & Sohan Maheshwar",
  url: "luma.com/claude-x37l",
};

const BG = "#D97757";
const INK = "#141413";
const CREAM = "#FAF9F5";

const KIT = process.env.CLAUDE_KIT;
const ASSETS = path.join(__dirname, "..", "..", "assets");
const kitFile = (kitDir, name) => {
  const file = KIT ? path.join(KIT, kitDir, name) : path.join(ASSETS, name);
  if (!fs.existsSync(file)) {
    console.error(`Kit file not found: ${file}\nSee the header of build.js.`);
    process.exit(1);
  }
  return file;
};

const fontFace = (family, file) =>
  `@font-face{font-family:"${family}";src:url(data:font/otf;base64,${fs
    .readFileSync(file)
    .toString("base64")}) format("opentype");}`;

const FONT_CSS =
  fontFace("Sans", kitFile("03 Font files", "AnthropicSansDisplay-Semibold-Static.otf")) +
  fontFace("Serif", kitFile("03 Font files", "AnthropicSerifDisplay-Light-Static.otf"));

// Paths 2..6 of the meetup template are the arc and the illustration.
// Path 0 is the sample city, 1 the MEETUP label, 7 the sample date.
function loadEmblem() {
  const svg = fs.readFileSync(kitFile("01 Social Assets", "Social-Event-Meetup.svg"), "utf8");
  const paths = svg.match(/<path\b[^>]*\/>/g) || [];
  if (paths.length !== 8) {
    console.error(`Template changed (${paths.length} paths, expected 8). Re-check the slice.`);
    process.exit(1);
  }
  return paths.slice(2, 7).join("");
}
const EMBLEM = loadEmblem();

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** One line of text. `max` shrinks the line to fit instead of overflowing. */
function text(font, str, size, x, y, fill, opts = {}) {
  const { anchor = "middle", tracking = 0, max } = opts;
  return (
    `<text x="${x}" y="${y}" fill="${fill}" font-family="${font}" font-size="${size}"` +
    ` text-anchor="${anchor}" letter-spacing="${tracking}"` +
    (max ? ` data-max="${max}"` : "") +
    `>${esc(str)}</text>`
  );
}

const caps = (s) => s.toUpperCase();
const when = `${EVENT.date}, ${EVENT.time}`;

// The kit plate: emblem, city in serif, title in caps, date line.
function plate(dy = 0) {
  return (
    `<g transform="translate(0 ${dy})">` +
    EMBLEM +
    text("Serif", EVENT.city, 246, 540, 734, INK, { max: 900 }) +
    text("Sans", caps(EVENT.title), 72, 540, 886, CREAM, { tracking: 1.5, max: 880 }) +
    text("Sans", when, 50, 540, 966, CREAM, { max: 900 }) +
    `</g>`
  );
}

const VARIANTS = [
  {
    // The kit layout as is. Use for a square feed post.
    name: "year-in-review-square-1080x1080",
    w: 1080,
    h: 1080,
    body: plate(0),
  },
  {
    // Tallest feed format, with room for the program and hosts.
    name: "year-in-review-portrait-1080x1350",
    w: 1080,
    h: 1350,
    body:
      plate(34) +
      text("Sans", EVENT.program, 42, 540, 1108, INK, { max: 900 }) +
      text("Sans", EVENT.location, 34, 540, 1162, INK, { max: 900 }) +
      text("Sans", caps(`${EVENT.hosts} · ${EVENT.url}`), 24, 540, 1284, CREAM, {
        tracking: 1.5,
        max: 940,
      }),
  },
  {
    // Landscape, for link previews and the event banner.
    // Left: the plate's emblem and city, scaled as one unit. Right: details.
    name: "year-in-review-landscape-1200x627",
    w: 1200,
    h: 627,
    body:
      `<g transform="translate(-6 56) scale(0.6)">` +
      EMBLEM +
      text("Serif", EVENT.city, 246, 540, 734, INK, { max: 900 }) +
      `</g>` +
      text("Sans", caps(EVENT.title), 58, 668, 182, CREAM, { anchor: "start", tracking: 1.2, max: 480 }) +
      text("Sans", EVENT.date, 40, 668, 258, CREAM, { anchor: "start" }) +
      text("Sans", EVENT.time, 40, 668, 308, CREAM, { anchor: "start" }) +
      text("Sans", EVENT.program, 28, 668, 386, INK, { anchor: "start", max: 480 }) +
      text("Sans", EVENT.location, 28, 668, 426, INK, { anchor: "start", max: 480 }) +
      text("Sans", caps(EVENT.hosts), 17, 668, 498, CREAM, { anchor: "start", tracking: 1, max: 480 }),
  },
];

const page = (v) => `<!doctype html><meta charset="utf-8">
<style>${FONT_CSS} html,body{margin:0;background:${BG}} svg{display:block}
text{font-kerning:normal;font-feature-settings:"kern","liga"}</style>
<svg width="${v.w}" height="${v.h}" viewBox="0 0 ${v.w} ${v.h}" xmlns="http://www.w3.org/2000/svg">
<rect width="${v.w}" height="${v.h}" fill="${BG}"/>${v.body}</svg>`;

(async () => {
  const browser = await chromium.launch();
  for (const v of VARIANTS) {
    const p = await browser.newPage({ viewport: { width: v.w, height: v.h }, deviceScaleFactor: 1 });
    await p.setContent(page(v));
    await p.evaluate(async () => {
      await document.fonts.ready;
      for (const el of document.querySelectorAll("text[data-max]")) {
        const max = +el.dataset.max;
        const width = el.getComputedTextLength();
        if (width > max) {
          el.setAttribute("font-size", (+el.getAttribute("font-size") * max) / width);
        }
      }
    });
    const out = path.join(__dirname, `${v.name}.png`);
    await p.screenshot({ path: out });
    await p.close();
    console.log(path.basename(out));
  }
  await browser.close();
})();
