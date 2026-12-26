// Write the hosted site: one HTML file per page, with its text, share card tags and structured data.
//   node tools/prerender.mjs <site folder>      (called by tools/build_site.py; needs only Node)
// The Markdown renderer and the page layout are the ones in search.html, so both always look the same.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { drawAll, mark, ready } from "./og/cards.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.resolve(process.argv[2]);
const ORIGIN = "https://knowledge.gorosuke.net", NAME = "UEFN Knowledge";
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8").replace(/\r\n/g, "\n");
// browsers must not translate code, and a double arrow must not turn into an emoji
const steady = html => html.replace(/(<pre>)?<code>/g, (all, pre) => pre ? '<pre translate="no"><code>' : '<code translate="no">')
  .replace(/>[^<]*\u2194[^<]*</g, text => text.replace(/\u2194(?!\ufe0e)/g, "\u2194\ufe0e"));
const write = (f, text) => { if (f.endsWith(".html")) text = steady(text); const to = path.join(OUT, f); fs.mkdirSync(path.dirname(to), {recursive:true}); fs.writeFileSync(to, text); };
const tag = text => createHash("sha1").update(text).digest("hex").slice(0, 10);

// ---------- take search.html apart
const html = read("search.html");
// the diagrams (```nodes, ```niagara) are drawn here, so only the pages that have one get their style, and the script none of it
const DRAW = /^(?:\/\*|\/\/) nodes:begin.*\n([\s\S]*?)^(?:\/\*|\/\/) nodes:end.*\n/m;
const style = html.match(/<style>\n?([\s\S]*?)<\/style>/)[1], whole = html.match(/<script>\n?([\s\S]*?)<\/script>/)[1];
if (!DRAW.test(style) || !DRAW.test(whole)) throw new Error("search.html: the nodes:begin / nodes:end marks were not found");
const css = style.replace(DRAW, ""), nodesCss = style.match(DRAW)[1], app = whole.replace(DRAW, "");
const icon = html.match(/<link rel="icon"[^>]*>/)[0];
const body = html.slice(html.indexOf("<body>") + 6, html.indexOf('<script src="search-index.js">')).trim();
if (!css || !app || !body) throw new Error("search.html has changed shape");

// ---------- run its functions here. Anything that touches the browser goes to a stand-in that does nothing
const nothing = new Proxy(function(){}, {get:(_, k) => k === Symbol.toPrimitive ? () => "" : nothing, apply:() => nothing, set:() => true});
const cut = whole.indexOf("// ---------- start");
if (cut < 0) throw new Error("search.html: the start section was not found");
const kit = new Function("window", "document", "location", "history", "localStorage", "navigator", "matchMedia", "addEventListener",
  whole.slice(0, cut) + "\nreturn {addPages, PAGES, BY_PATH, BOOKS, UI, bookOf, chapters, docHtml, homeHtml, todayList, todayOf, url, bare, esc, otherLangPath, use(l){ lang = l; }};")(
  {SITE:"/", figureError:message => { throw new Error("diagram: " + message); }}, nothing, nothing, nothing, nothing, {language:"ja"}, () => nothing, () => {});
const {PAGES, BY_PATH, BOOKS, UI, bookOf, chapters, docHtml, homeHtml, todayList, todayOf, url, bare, esc, otherLangPath, use} = kit;
for (const [file, name] of [["search-index.js", "SEARCH_INDEX"], ["search-index-api.js", "SEARCH_INDEX_API"]]){
  const window = {}; new Function("window", read(file))(window); kit.addPages(window[name].pages);
}
// finished code on library.gorosuke.net that belongs to a page. The table is written by that site's tool (atlas refs)
const LIBRARY = JSON.parse(read("tools/library-links.json"));
for (const p of PAGES){
  const works = LIBRARY[p.path.slice(3, -3)];
  if (works) p.library = works.map(w => p.lang === "en" ? {title:w.titleEn, url:w.urlEn} : {title:w.title, url:w.url});
}
// what the browser gets: titles for the contents tree at once, texts for searching when the search box is used; one language only
const files = {};
for (const lang of ["ja", "en"]){
  const own = PAGES.filter(p => p.lang === lang), clean = ({md, library, ...p}) => p;
  const nav = own.map(p => ({path:p.path, lang, title:p.title, ...(p.index ? {index:true, lines:p.lines} : {}), ...(p.library ? {library:p.library} : {})}));
  files[lang] = {nav:"window.NAV=" + JSON.stringify(nav) + ";\n", search:"window.SEARCH_INDEX=" + JSON.stringify({pages:own.map(clean)}) + ";\n"};
  for (const k of ["nav", "search"]){ write(`${k}-${lang}.js`, files[lang][k]); files[lang][k] = `/${k}-${lang}.js?v=${tag(files[lang][k])}`; }
}

// extra/: pages that are published but not listed. Reached by their address, by links between them, and by web search
const HIDDEN = [];
for (const lang of ["ja", "en"]){
  const base = path.join(ROOT, "knowledge", lang, "extra");
  if (fs.existsSync(base)) for (const f of fs.readdirSync(base, {recursive:true})) if (String(f).endsWith(".md")){
    const p = `${lang}/extra/${String(f).replace(/\\/g, "/")}`, md = read("knowledge/" + p);
    HIDDEN.push({path:p, lang, title:(md.match(/^# (.+)$/m) || [, p])[1], summary:(md.match(/^> (?:要約|Summary): (.+)$/m) || [, ""])[1], headings:[], lines:md.split("\n")});
  }
}
kit.addPages(HIDDEN);

// ---------- one HTML page
const script = 'window.SITE="/";\n' + app;
write("app.css", css); write("app.js", script); write("nodes.css", nodesCss);
const v = {css:tag(css), app:tag(script), nodes:tag(nodesCss)};
const CSP = `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'none'">`;
const json = x => JSON.stringify(x).replace(/</g, "\\u003c");
const clip = (s, n) => [...s].length > n ? [...s].slice(0, n - 1).join("") + "…" : s;
const plain = s => bare(s).replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
const card = (lang, b) => { const f = `assets/og/${lang}-${b ? b.id.replace(/\//g, "-") : "home"}.png`; return fs.existsSync(path.join(ROOT, f)) ? "/" + f : `/assets/og/${lang}-home.png`; };
// every page has its own share picture, drawn at the end. Without the drawing package (npm ci in tools/og) the picture of the category stands in
const DRAWS = ready(), ICON = decodeURIComponent(icon.match(/svg\+xml,([^"]*)/)[1]).replace(/^<svg[^>]*>|<\/svg>$/g, ""), pictures = [];
if (!DRAWS){ if (process.env.CI) throw new Error("tools/og: run npm ci first"); console.warn("tools/og is not installed: share pictures are the ones of the categories"); }
function picture(p, b, address, summary){
  if (!DRAWS) return card(p.lang, b);
  const title = plain(p.title), note = summary === title ? "" : summary;
  const c = {file:"og" + (address.endsWith("/") ? address + "index" : address) + ".png", label:b && b[p.lang][0] !== title ? b[p.lang][0] : "", title, note, color:b ? b.cover : "#2f8a66", icon:ICON};
  pictures.push(c);
  return `/${c.file}?v=${mark(c).slice(0, 8)}`;
}

// what an API page is, from the first sentence of its summary: the title says it after the name, so a search for the purpose finds the page
const wide = s => [...s].reduce((n, c) => n + (c < "\u2000" ? 1 : 2), 0);
function cutWide(s, max){           // cut at a comma when there is one in the second half, else after a Japanese particle or an English word
  if (wide(s) <= max) return s;
  let out = ""; for (const c of s){ if (wide(out + c) > max - 2) break; out += c; }
  const at = Math.max(out.lastIndexOf("、"), out.lastIndexOf(", "));
  const ja = /[\u3040-\u30ff]/.test(out), word = ja ? Math.max(...[..."をにでとがはの"].map(c => out.lastIndexOf(c))) + 1 : out.lastIndexOf(" ");
  return (at > out.length / 2 ? out.slice(0, at) : word > out.length / 2 ? out.slice(0, word).replace(/( (an?|the|or|and|of|in|to|for|over|with|by|that|is))+$/, "") : out).replace(/[\s、,・「（(]+$/, "") + "…";
}
function gist(p, name){
  const all = plain(p.summary || ""), list = all.split(p.lang === "ja" ? /(?<=。)/ : /(?<=[.;]) (?=[A-Z])/).map(s => s.trim()).filter(Boolean);
  const first = list.find(s => !/^(非推奨|代わりに|Deprecated|Use .* instead)/.test(s)) ?? list[0] ?? "";
  const text = p.lang === "ja" ? first.replace(/。$/, "").replace(/です$/, "") : first.replace(/[.;]$/, "");
  return text === plain(p.title) ? "" : cutWide(text, Math.max(48, 66 - wide(name)));
}
// pages under this one that its text has no link to: without a link in the HTML, search engines only find them in the sitemap
const UNDER = new Map();
for (const p of PAGES) if (p.path.includes("/verse-api/")){
  const home = p.path.endsWith("/README.md") ? p.path.replace(/[^/]+\/README\.md$/, "") : p.path.replace(/[^/]+$/, "");
  UNDER.set(home, [...(UNDER.get(home) ?? []), p]);
}
function underneath(p, html){
  const rest = p.path.endsWith("/README.md") ? (UNDER.get(p.path.slice(0, -"README.md".length)) ?? []).filter(x => !html.includes(`href="${url(x.path)}"`) && !html.includes(`href="${url(x.path)}#`)) : [];
  return rest.length ? html.replace('<p class="source">', () => `<nav class="library" aria-labelledby="under"><h2 id="under">${p.lang === "ja" ? "この中のページ" : "Pages under this one"}</h2><ul>${rest.map(x => `<li><a href="${url(x.path)}">${esc(plain(x.title))}</a></li>`).join("")}</ul></nav>\n    <p class="source">`) : html;
}
// width and height of a picture, so that the text does not jump when it arrives (PNG and WebP)
function sized(html){
  return html.replace(/<img (?![^>]*width=)([^>]*src="\/(assets\/[^"]+\.(?:png|webp))")/g, (all, rest, file) => {
    const f = path.join(ROOT, decodeURI(file)); if (!fs.existsSync(f)) return all;
    const b = fs.readFileSync(f), kind = b.toString("latin1", 12, 16);
    const [w, h] = kind === "IHDR" ? [b.readUInt32BE(16), b.readUInt32BE(20)] : kind === "VP8X" ? [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1]
      : kind === "VP8 " ? [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff] : kind === "VP8L" ? [(b.readUInt32LE(21) & 0x3fff) + 1, (b.readUInt32LE(21) >> 14 & 0x3fff) + 1] : [];
    return w ? `<img width="${w}" height="${h}" ${rest}` : all;
  });
}
// the day a page last changed, from git: for the sitemap and the structured data. A shallow clone has no such days, so then nothing is written
const CHANGED = new Map();
try {
  const git = (...a) => execFileSync("git", a, {cwd:ROOT, encoding:"utf8", maxBuffer:1 << 28, stdio:["ignore", "pipe", "ignore"]});
  if (git("rev-parse", "--is-shallow-repository").trim() === "false"){
    let day = "";
    for (const l of git("-c", "core.quotepath=off", "log", "--format=@%cs", "--name-only", "--relative", "--", "knowledge").split("\n")){
      if (l[0] === "@") day = l.slice(1); else if (l && !CHANGED.has(l)) CHANGED.set(l, day);
    }
  }
} catch { console.warn("no git history: the sitemap has no lastmod"); }

function page({lang, title, suffix = NAME, desc, address, pair, image, index = true, unlisted, start, alone, main, view, graph}){
  const full = title === NAME ? NAME : `${title} | ${suffix}`, abs = ORIGIN + address;
  const links = pair ? Object.entries(pair).map(([l, to]) => `<link rel="alternate" hreflang="${l}" href="${ORIGIN + to}">`).join("\n") : "";
  return `<!DOCTYPE html>
<html lang="${lang}"${view === "doc" ? ' class="docs"' : ""} data-search="${files[lang].search}"${start ? ` data-start="${esc(start)}"` : ""}${alone ? " data-alone" : ""}>
<head>
<meta charset="utf-8">
${CSP}
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#111722" media="(prefers-color-scheme: dark)">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${unlisted ? "noindex, nofollow, noarchive" : index ? "max-image-preview:large" : "noindex, follow"}">
${unlisted ? '<meta name="referrer" content="no-referrer">' : ""}
${view === "home" ? '<meta name="google-site-verification" content="7R2FEpv5yNzRc0IIbfvH947LdbipNp-SriAedGlkjeM">' : ""}
${address ? `<link rel="canonical" href="${abs}">` : ""}
${links}
<meta property="og:type" content="${view === "doc" ? "article" : "website"}">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs}">
<meta property="og:locale" content="${lang === "ja" ? "ja_JP" : "en_US"}">
<meta property="og:image" content="${ORIGIN + image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
${icon}
<link rel="stylesheet" href="/app.css?v=${v.css}">${/<figure class="ng"/.test(main) ? `\n<link rel="stylesheet" href="/nodes.css?v=${v.nodes}">` : ""}
${graph ? `<script type="application/ld+json">${json({"@context":"https://schema.org", "@graph":graph})}</script>` : ""}
<script defer src="${files[lang].nav}"></script>
${unlisted ? `<script defer src="/unlisted.js?v=${unlisted}"></script>` : ""}
<script defer src="/app.js?v=${v.app}"></script>
</head>
<body>
${body.replace('<div class="shell--wide" id="shell">', `<div class="shell--${view === "doc" ? "docs" : "wide"}" id="shell">`)
      .replace('<main id="main" tabindex="-1"></main>', () => `<main id="main" tabindex="-1">${main}</main>`)
      .replace('id="brand" href="#"', `id="brand" href="${lang === "en" ? "/en/" : "/"}"`)}
</body>
</html>
`.replace(/^[\s\S]*?<\/head>/, head => head.replace(/\n{2,}/g, "\n"));   // only the head: blank lines inside code stay
}

// ---------- know-how, language and API pages
const rows = [], lists = new Map();
const publisher = {"@type":"Person", name:"Gorosuke", url:"https://learn.gorosuke.net/"};
let count = 0;
for (const p of PAGES){
  use(p.lang);
  const b = bookOf(p), api = p.path.includes("/verse-api/"), other = otherLangPath(p.path);
  p.md ??= read("knowledge/" + p.path);
  const key = p.lang + (b ? b.id : "");
  if (!lists.has(key)) lists.set(key, b ? chapters(b) : []);
  const address = url(p.path), name = plain(p.title), what = api && !p.index && !/Verse API/.test(name) ? gist(p, name) : "";
  const title = what ? name + (p.lang === "ja" ? "：" : ": ") + what : name, ja = p.lang === "ja";
  const suffix = api && !/Verse API/.test(name) ? "UEFN Verse API" : p.path.includes("/verse-language/") && !/Verse/.test(name) ? (ja ? "Verse の文法 - " : "Verse language - ") + NAME
    : p.path.includes("/ue6/") && !/UE6/.test(name) ? "UE6 - " + NAME : NAME;
  const summary = plain(p.summary || ""), desc = clip(summary && summary !== plain(p.title) ? summary : `${plain(p.title)}: ${b ? b[p.lang][1] : UI[p.lang].lead}`, p.lang === "ja" ? 120 : 170);
  // function pages that only repeat the declaration stay out of search engines; type pages and observed ones go in
  const index = !(api && !p.path.endsWith("/README.md") && !/^## (?!宣言|性質|Declaration|Properties)/m.test(p.md)) && !/_Variance(_Inherited)?\.md$/.test(p.path)   // nor the functions only the compiler uses
    && !/^(ja|en)\/README\.md$/.test(p.path);   // nor the list of the repository: the top page has the same one
  const pair = BY_PATH.has(other) ? {[p.lang]:address, [p.lang === "ja" ? "en" : "ja"]:url(other), "x-default":p.lang === "en" ? address : url(other)} : null;
  const day = CHANGED.get("knowledge/" + p.path), image = picture(p, b, address, summary);
  const crumbs = [[NAME, p.lang === "en" ? "/en/" : "/"], ...(b && p.path !== `${p.lang}/${b.id}/${b.home}` ? [[b[p.lang][0], url(`${p.lang}/${b.id}/${b.home}`)]] : []), [plain(p.title), address]];
  const graph = index && [{"@type":"TechArticle", headline:clip(plain(p.title), 110), description:desc, inLanguage:p.lang, url:ORIGIN + address, image:ORIGIN + image, author:publisher, publisher, ...(day ? {dateModified:day} : {})},
    {"@type":"BreadcrumbList", itemListElement:crumbs.map(([name, to], i) => ({"@type":"ListItem", position:i + 1, name, item:ORIGIN + to}))}];
  const file = address.slice(1) + (address.endsWith("/") ? "index.html" : ".html");
  write(file, page({lang:p.lang, title, suffix, desc, address, pair, index, start:p.path, alone:!pair, image, main:sized(underneath(p, docHtml(p, lists.get(key)))), view:"doc", graph}));
  if (index) rows.push([address, pair, day]);
  if (api) p.md = null;
  count++;
}

// ---------- top pages, address not found, sitemap
const home = {ja:"/", en:"/en/"};
for (const lang of ["ja", "en"]){
  use(lang);
  const desc = lang === "ja" ? "UEFN・Verse・Scene Graph・UE6 の「何が起きるか・なぜか・どう直すか」を、エラー番号・API・症状から引けるノート。Verse の文法と API のリファレンス付き。"
    : "Notes on what happens in UEFN, Verse, Scene Graph and UE6, why it happens and how to fix it. Search by error number, API or symptom. With Verse language and API references.";
  const pair = {...home, "x-default":home.en}, graph = [{"@type":"WebSite", name:NAME, url:ORIGIN + home[lang], description:desc, inLanguage:lang, publisher}];
  const text = page({lang, title:NAME, desc, address:home[lang], pair, image:card(lang), main:homeHtml(), view:"home", graph});
  write(home[lang].slice(1) + "index.html", text);
  if (lang === "ja") write("search.html", text);          // old address
  rows.unshift([home[lang], pair]);
  // /today and /en/today go to the page the top page shows as the tip of the day. The date is the reader's, so the browser picks it
  const today = JSON.stringify(todayList().map(p => url(p.path))).replace(/</g, "\\u003c");
  const to = (lang === "ja" ? "" : "/en") + "/today", name = UI[lang].today, about = lang === "ja" ? "UEFN・Verseのノウハウと文法から、毎日1ページを選んで紹介します。" : "A different page every day from the UEFN and Verse notes.";
  let image = card(lang);
  if (DRAWS){ const c = {file:`og${to}.png`, label:lang === "ja" ? "毎日更新" : "Updated daily", title:name, note:about, color:"#e0a030", icon:ICON}; pictures.push(c); image = `/${c.file}?v=${mark(c).slice(0, 8)}`; }
  const share = [["og:type", "website"], ["og:site_name", NAME], ["og:title", name], ["og:description", about], ["og:url", ORIGIN + to], ["og:image", ORIGIN + image], ["og:image:width", 1200], ["og:image:height", 630], ["og:image:alt", name]];
  write(to.slice(1) + ".html", `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${name} | ${NAME}</title><meta name="description" content="${esc(about)}"><meta name="robots" content="noindex">${share.map(([k, x]) => `<meta property="${k}" content="${esc(String(x))}">`).join("")}<meta name="twitter:card" content="summary_large_image"><noscript><meta http-equiv="refresh" content="0; url=${home[lang]}"></noscript><script>${todayOf}\nlocation.replace(todayOf(${today}) || "${home[lang]}");</script><a href="${home[lang]}">${NAME}</a></html>\n`);
}
use("ja");
// Unlisted pages: unlisted/<id>.txt is encrypted, and the key is only in the link (/ja/unlisted#<id>.<key>), so nothing here can read it
const viewer = read("tools/unlisted-view.js");
write("unlisted.js", viewer);
for (const l of ["ja", "en"]) write(`${l}/unlisted.html`, page({lang:l, title:NAME, desc:l === "ja" ? "限定公開のページ" : "Unlisted page", address:`/${l}/unlisted`, unlisted:tag(viewer), start:`${l}/unlisted.md`, image:card(l), main:"", view:"doc"}));
if (fs.existsSync(path.join(ROOT, "unlisted"))) for (const f of fs.readdirSync(path.join(ROOT, "unlisted"))) if (/^[0-9a-f]{16}\.txt$/.test(f)) write(`unlisted/${f}`, read(`unlisted/${f}`));
write("ja/index.html", `<!doctype html><html lang="ja"><meta charset="utf-8"><title>${NAME}</title><link rel="canonical" href="${ORIGIN}/"><meta http-equiv="refresh" content="0; url=/"><a href="/">${NAME}</a></html>\n`);
write("404.html", page({lang:"ja", title:"ページが見つかりません", desc:"Page not found", address:"", image:card("ja"), index:false, main:`<p class="empty">${UI.ja.noPage} / ${UI.en.noPage}</p>`, view:"search"}));
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${rows.map(([to, pair, day]) =>
  `<url><loc>${esc(ORIGIN + to)}</loc>${day ? `<lastmod>${day}</lastmod>` : ""}${Object.entries(pair || {}).map(([l, x]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${esc(ORIGIN + x)}"/>`).join("")}</url>`).join("\n")}\n</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /knowledge/\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
await drawAll(pictures, OUT);
console.log(`${count} pages, ${rows.length} in the sitemap, ${pictures.length} share pictures`);
