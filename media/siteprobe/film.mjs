import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { once } from "node:events";
import { logo } from "./brand.mjs";
const canvas = createCanvas(1920, 1080),
  c = canvas.getContext("2d");
const hero = await loadImage("hero.webp"),
  proof = JSON.parse(readFileSync("proof.json"));
const bad = proof.Link.target,
  good = proof.Pages[1].url;
const ease = (x) => 1 - (1 - Math.max(0, Math.min(x, 1))) ** 4;
const black = "#090909",
  white = "#fff";
function box(x, y, w, h, color) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function type(s, x, y, size, color, align = "left") {
  c.fillStyle = color;
  c.textAlign = align;
  c.font = size + 'px "Departure Mono"';
  c.fillText(s, x, y);
}
function cross(x, y, col) {
  box(x - 16, y - 2, 32, 4, col);
  box(x - 2, y - 16, 4, 32, col);
}
async function draw(t) {
  const n = Math.floor(t / 4),
    u = t % 4,
    dark = [0, 2, 3, 7].includes(n),
    fg = dark ? white : black,
    bg = dark ? black : white;
  box(0, 0, 1920, 1080, bg);
  function line(s, x, y, z, delay = 0, color = fg, align = "left") {
    const p = ease((u - delay) * 1.8);
    c.save();
    c.globalAlpha = p;
    type(s, x, y + (1 - p) * 84, z, color, align);
    c.restore();
  }
  function tag(s, x, y, z = 48) {
    c.font = z + 'px "Departure Mono"';
    box(x, y - z - 16, c.measureText(s).width + 52, z + 40, fg);
    type(s, x + 26, y, z, bg);
  }
  if (n === 0) {
    c.save();
    c.translate(1500, 543);
    c.rotate(-0.76 + 0.08 * Math.sin(2 * u));
    for (const side of [-1, 1]) {
      const gap = 121 + ease((u - 0.7) * 2) * 145;
      c.save();
      c.translate(side * gap, 0);
      c.strokeStyle = white;
      c.lineWidth = 77;
      c.beginPath();
      c.roundRect(-195, -128, 390, 256, 128);
      c.stroke();
      c.restore();
    }
    box(-86, -187, 172, 374, bg);
    for (let j = 0; j < 46; j++) {
      const a = j * 7.24,
        r = (50 + j * 3) * ease((u - 0.72) * 2);
      box(
        r * Math.cos(a),
        r * Math.sin(a),
        (j % 3) * 6 + 4,
        (j % 3) * 6 + 4,
        fg,
      );
    }
    c.restore();
    line("Catch a broken", 95, 362, 110);
    line("checkout link", 95, 525, 120, 0.1);
    if (u > 0.36) tag("before customers do.", 100, 731, 67);
  } else if (n === 1) {
    const w = 2550 - 110 * ease(u / 4);
    c.drawImage(hero, 1920 - w, 0, w, 1080);
    const fade = c.createLinearGradient(750, 0, 990, 0);
    fade.addColorStop(0, white);
    fade.addColorStop(1, "rgba(255,255,255,0)");
    box(0, 0, 990, 1080, fade);
    line("SiteProbe", 78, 463, 134);
    line("Local preview", 89, 578, 68, 0.17);
    tag("Agent task", 90, 740);
  } else if (n === 2) {
    line("Test the cart.", 103, 296, 133);
    const rows = [
      '$ ./siteprobe crawl "$URL"',
      "    --out before --max-pages 3",
      "    --allow-private-network",
      "    --fail-on error --json",
    ];
    rows.forEach((s, i) =>
      line(
        s + (i === 3 ? "" : " " + String.fromCharCode(92)),
        110,
        477 + i * 98,
        66,
        0.13 + i * 0.22,
      ),
    );
    if (u > 1.4) tag("Loopback demo only", 110, 932, 38);
  } else if (n === 3) {
    line("HTTP", 102, 280, 84);
    line(String(proof.Finding.evidence.status), 68, 750, 531, 0.04);
    line("findings.json", 1110, 342, 67, 0.1);
    for (const [i, v] of [
      '"check": "broken-url"',
      '"severity": "error"',
      '"status": 404',
    ].entries())
      line(v, 1110, 480 + i * 91, 55, 0.33 + 0.16 * i);
    if (u > 1.1) tag("Exit 1", 110, 915, 54);
  } else if (n === 4) {
    line("links.json", 106, 265, 91);
    line("TEXT", 109, 474, 47, 0.1);
    line(proof.Link.text, 109, 594, 96, 0.2);
    line("TARGET", 109, 759, 47, 0.3);
    line(bad, 109, 881, 96, 0.4);
    const frame = await loadImage("frames/" + Math.floor(u * 12) + ".png");
    c.drawImage(frame, 100, 80, 730, 265, 744, 166, 1125, 408);
    const move = ease((u - 1.2) / 1.5);
    line("uo", 1167 + 126 * move, 548, 241, 0.25, fg, "center");
    line("Two letters reversed", 1306, 825, 58, 0.7, fg, "center");
  } else if (n === 5) {
    line("Agent edit", 102, 262, 96);
    const q = Math.min(1, Math.max(0, (u - 0.72) / 1.18)),
      a = Math.PI * q * q * (3 - 2 * q);
    for (let i = 0; i < bad.length; i++) {
      const s = i === 6 ? -1 : i === 7 ? 1 : 0;
      const x = s ? 1345 + s * 77 * Math.cos(a) : 344 + i * 154;
      const y = s ? 622 + s * 205 * Math.sin(a) : 622;
      if (s) box(x - 73, y - 219, 146, 262, fg);
      type(bad[i], x, y, 220, s ? bg : fg, "center");
    }
    line(
      '<a href="' + (u < 1.4 ? bad : good) + '">Checkout</a>',
      960,
      935,
      65,
      0.22,
      fg,
      "center",
    );
  } else if (n === 6) {
    line("Same check.", 106, 282, 124);
    line("HTTP " + proof.Pages[1].status, 105, 524, 138, 0.12);
    line(good, 110, 684, 102, 0.27);
    if (u > 0.6) tag("Exit 0", 115, 885);
    line("0", 1430, 693, 589, 0.2, fg, "center");
    line("findings", 1430, 866, 86, 0.45, fg, "center");
  } else if (n === 7) {
    line("$ ./siteprobe compare before after", 105, 277, 73);
    for (const [i, v] of proof.Compare.entries()) {
      line(v.type, 110, 505 + 163 * i, 68, 0.22 + i * 0.24);
      if (u > 0.4 + i * 0.24) tag(v.url, 1083, 505 + 163 * i, 75);
    }
  } else {
    logo(c, 560, 247, 242);
    type("Kujo", 866, 461, 219, black);
    line("SiteProbe", 960, 694, 103, 0.06, black, "center");
    line(
      "kujolang.ai/ecosystem/siteprobe/",
      960,
      824,
      52,
      0.15,
      black,
      "center",
    );
  }
  if (n !== 8) {
    type("KUJO   /   SITEPROBE", 105, 80, 35, fg);
    if (n !== 1)
      type(
        [
          "CART",
          "",
          "LOCAL PREVIEW",
          "BEFORE",
          "LINK REPORT",
          "INDEX.HTML",
          "AFTER",
          "SAVED RUNS",
        ][n],
        1813,
        80,
        35,
        fg,
        "right",
      );
  }
  if (n && u < 0.27) {
    for (let i = 0; i < 24; i++)
      for (let j = 0; j < 14; j++) {
        const k = (i * 71 + j * 23) % 97;
        if (k > u * 370) box(i * 80, j * 80, 81, 81, (i + j) % 2 ? bg : fg);
      }
  }
}
if (process.argv.includes("preview")) {
  for (let i = 0; i < 9; i++) {
    await draw(i * 4 + 2.7);
    writeFileSync("shot" + i + ".png", canvas.toBuffer("image/png"));
  }
} else
  for (let i = 0; i < 864; i++) {
    await draw(i / 24);
    if (!process.stdout.write(canvas.data()))
      await once(process.stdout, "drain");
  }
