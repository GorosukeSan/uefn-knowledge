// Reads a TrueType font once and gives letters as SVG paths. resvg reads the whole font again for every piece of text, which takes most of the time
import fs from "node:fs";
export function openFont(file){
  const b = fs.readFileSync(file), at = {};
  for (let i = 0; i < b.readUInt16BE(4); i++){ const o = 12 + i * 16; at[b.toString("latin1", o, o + 4)] = b.readUInt32BE(o + 8); }
  if (!at.glyf) throw new Error(file + ": no TrueType outlines");
  const em = b.readUInt16BE(at.head + 18), long = b.readInt16BE(at.head + 50), widths = b.readUInt16BE(at.hhea + 34);
  const loca = g => at.glyf + (long ? b.readUInt32BE(at.loca + g * 4) : b.readUInt16BE(at.loca + g * 2) * 2);
  const map = new Map();                 // character code -> glyph, from the format 12 table (all planes)
  for (let i = 0; i < b.readUInt16BE(at.cmap + 2); i++){
    const t = at.cmap + b.readUInt32BE(at.cmap + 8 + i * 8);
    if (b.readUInt16BE(t) !== 12) continue;
    for (let k = 0; k < b.readUInt32BE(t + 12); k++){
      const o = t + 16 + k * 12, from = b.readUInt32BE(o), to = b.readUInt32BE(o + 4), g = b.readUInt32BE(o + 8);
      for (let c = from; c <= to; c++) map.set(c, g + c - from);
    }
  }
  if (!map.size) throw new Error(file + ": no format 12 character table");
  function outline(g){                   // -> contours of [x, y, on the curve]
    let o = loca(g); if (o === loca(g + 1)) return [];
    const n = b.readInt16BE(o); o += 10;
    if (n < 0){
      const all = [];
      for (let flags = 32; flags & 32;){
        flags = b.readUInt16BE(o); const part = b.readUInt16BE(o + 2); o += 4;
        const [dx, dy] = flags & 1 ? [b.readInt16BE(o), b.readInt16BE(o + 2)] : [b.readInt8(o), b.readInt8(o + 1)]; o += flags & 1 ? 4 : 2;
        let m = [1, 0, 0, 1]; const f = () => { o += 2; return b.readInt16BE(o - 2) / 16384; };
        if (flags & 8){ const s = f(); m = [s, 0, 0, s]; } else if (flags & 64) m = [f(), 0, 0, f()]; else if (flags & 128) m = [f(), f(), f(), f()];
        if (!(flags & 2)) throw new Error("glyph " + g + ": parts placed by points are not supported");
        for (const c of outline(part)) all.push(c.map(([x, y, on]) => [x * m[0] + y * m[2] + dx, x * m[1] + y * m[3] + dy, on]));
      }
      return all;
    }
    const ends = Array.from({length:n}, (_, i) => b.readUInt16BE(o + i * 2)); o += n * 2; o += 2 + b.readUInt16BE(o);
    const count = ends[n - 1] + 1, flags = [];
    while (flags.length < count){ const f = b[o++]; flags.push(f); if (f & 8) for (let r = b[o++]; r--;) flags.push(f); }
    const axis = (short, same) => { let v = 0; return flags.map(f => { if (f & short) v += f & same ? b[o++] : -b[o++]; else if (!(f & same)){ v += b.readInt16BE(o); o += 2; } return v; }); };
    const x = axis(2, 16), y = axis(4, 32);
    return ends.map((e, i) => { const from = i ? ends[i - 1] + 1 : 0; return Array.from({length:e - from + 1}, (_, k) => [x[from + k], y[from + k], flags[from + k] & 1]); });
  }
  const known = new Map();
  function glyph(c){
    if (known.has(c)) return known.get(c);
    const g = map.get(c.codePointAt(0)) ?? 0, r = v => Math.round(v * 10) / 10; let d = "";
    for (let p of outline(g)){
      if (!p.length) continue;
      const mid = (a, z) => [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2, 1], s = p.findIndex(q => q[2]);
      p = s < 0 ? [mid(p.at(-1), p[0]), ...p] : [...p.slice(s), ...p.slice(0, s)];
      d += `M${r(p[0][0])} ${r(-p[0][1])}`;
      for (let i = 1; i <= p.length; i++){
        const q = p[i % p.length];
        if (q[2]){ if (i < p.length) d += `L${r(q[0])} ${r(-q[1])}`; continue; }
        const next = p[(i + 1) % p.length], to = next[2] ? next : mid(q, next);
        d += `Q${r(q[0])} ${r(-q[1])} ${r(to[0])} ${r(-to[1])}`; if (next[2]) i++;
      }
      d += "Z";
    }
    const made = {d, w:b.readUInt16BE(at.hmtx + Math.min(g, widths - 1) * 4) / em, has:g > 0};
    known.set(c, made); return made;
  }
  const width = text => [...text].reduce((n, c) => n + glyph(c).w, 0);     // in units of the letter size
  return {glyph, width, em, path(x, y, size, fill, text){
    let out = "", k = size / em;
    for (const c of text){ const g = glyph(c); if (g.d) out += `<path transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${k})" d="${g.d}"/>`; x += g.w * size; }
    return `<g fill="${fill}">${out}</g>`;
  }};
}
