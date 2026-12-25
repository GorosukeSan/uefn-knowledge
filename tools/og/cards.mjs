// The picture shown when a page is shared (1200x630 PNG): its category, title and summary. Used by tools/prerender.mjs.
// Needs `npm ci --ignore-scripts` in this folder once. The font, Noto Sans JP (SIL Open Font License), comes from the same install
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { openFont } from "./font.mjs";
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";

const HERE = path.dirname(fileURLToPath(import.meta.url)), CACHE = path.join(HERE, "node_modules", ".cache", "cards");
const SITE = "knowledge.gorosuke.net";
// part of every picture's name in the cache: a change to the drawing code makes them all anew
const LOOK = ["cards.mjs", "font.mjs"].map(f => fs.readFileSync(path.join(HERE, f), "utf8").replace(/\r\n/g, "\n")).join("");
export const ready = () => ["@resvg/resvg-js", "@expo-google-fonts/noto-sans-jp"].every(p => fs.existsSync(path.join(HERE, "node_modules", p)));
export const mark = c => crypto.createHash("sha256").update(JSON.stringify([LOOK, c.label, c.title, c.note, c.color, c.icon])).digest("hex").slice(0, 16);

let kept = null;
const font = () => kept ??= openFont(path.join(HERE, "node_modules/@expo-google-fonts/noto-sans-jp/700Bold/NotoSansJP_700Bold.ttf")), width = t => font().width(t);
export const missing = c => [...new Set(c.label + c.title + c.note)].filter(x => x.trim() && !font().glyph(x).has);
// English words stay whole (long names break after _ . / or inside CamelCase), Japanese breaks anywhere but before a closing mark or after an opening one
export function wrap(text, limit){
  const lines = [""], add = w => {
    if (lines.at(-1) && width((lines.at(-1) + w).trimEnd()) > limit) lines.push("");
    if (lines.at(-1) || w.trim()) lines[lines.length - 1] += w;
  };
  for (const w of text.match(/\s+|[（「『【]*(?:[\x21-\x7e]+|[^\x21-\x7e\s])[、。，．・：；！？」』）】ーっゃゅょぁぃぅぇぉッャュョァィゥェォ]*/gu) ?? []){
    if (width(w) <= limit) add(w);
    else for (const part of w.match(/[A-Z]*[^A-Z_./]*[_./]?/g).filter(Boolean)) for (const s of width(part) > limit ? part : [part]) add(s);
  }
  return lines.map(l => l.trim()).filter(Boolean);
}
function cut(lines, max){
  if (lines.length <= max) return lines;
  return [...lines.slice(0, max - 1), lines[max - 1].replace(/.[\s、。,.;:・（(「]*$/u, "") + (/[^\x00-\x7e]/.test(lines.join("")) ? "…" : "...")];
}
export function svg({label, title, note, color, icon}){
  const room = 1016;
  let size = 92; while (size > 52 && wrap(title, room / size).length > (size > 60 ? 2 : 3)) size -= 4;
  const t = cut(wrap(title, room / size), 3), top = t.length * size * 1.28, lines = wrap(note, room / 34);
  const n = cut(lines, Math.min(3, Math.floor((340 - top) / 50))), high = top + (n.length ? 22 + n.length * 50 : 0);
  const text = (x, y, s, fill, v) => font().path(x, y, s, fill, v);
  let y = 128 + (362 - high) / 2 + size * .95, out = "";
  for (const l of t){ out += text(92, y, size, "#fff", l); y += size * 1.28; }
  y += 22 - size * .95 + 34; for (const l of n){ out += text(92, y, 34, "#b9c6da", l); y += 50; }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0d1b30"/><rect width="20" height="630" fill="${color}"/>
    ${label ? text(92, 104, 32, "#7db4ff", label) : ""}${out}
    <g transform="translate(92 522) scale(1.5)">${icon}</g>${text(158, 557, 32, "#fff", "UEFN Knowledge")}${text(1108 - width(SITE) * 28, 557, 28, "#8fa3bf", SITE)}</svg>`;
}

export async function drawAll(cards, out){
  if (!cards.length) return;
  const queue = cards.map((c, i) => ({...c, file:path.join(out, c.file), i})), n = Math.max(1, Math.min(8, os.availableParallelism() - 1, Math.ceil(queue.length / 20)));
  fs.mkdirSync(CACHE, {recursive:true});
  await Promise.all(Array.from({length:n}, (_, k) => new Promise((done, fail) => {
    const w = new Worker(fileURLToPath(import.meta.url), {workerData:queue.filter((_, i) => i % n === k)});
    w.on("error", fail); w.on("exit", code => code ? fail(new Error("share pictures: worker " + code)) : done());
  })));
}
if (!isMainThread){
  const { Resvg } = await import("@resvg/resvg-js");
  for (const c of workerData){
    const saved = path.join(CACHE, mark(c) + ".png");
    fs.mkdirSync(path.dirname(c.file), {recursive:true});
    if (!fs.existsSync(saved)){ const png = new Resvg(svg(c), {font:{loadSystemFonts:false}}).render().asPng(), tmp = `${saved}.${c.i}`; fs.writeFileSync(tmp, png); fs.renameSync(tmp, saved); }
    fs.copyFileSync(saved, c.file);
  }
}
