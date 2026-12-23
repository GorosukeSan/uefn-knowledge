// Unlisted pages (/ja/unlisted#<id>.<key>). unlisted/<id>.txt holds the page encrypted with AES-256-GCM.
// The key is the part after "#", which browsers do not send to the server, and it is not stored in this repository.
// Loaded before app.js on those two pages only; uses its functions (docHtml, setView, ...) when called.
"use strict";
const UNLISTED = {
  ja: {name:"限定公開", loading:"読み込み中…", bad:"このリンクでは開けません。リンクが途中で切れているか、公開が終わっています。"},
  en: {name:"Unlisted", loading:"Loading…", bad:"This link does not open a page. It may be cut off, or the page is no longer shared."},
};
async function openUnlisted(id, key){
  const bytes = (s, base) => base === 16 ? Uint8Array.from(s.match(/../g), x => parseInt(x, 16)) : Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
  const r = await fetch(SITE + "unlisted/" + id + ".txt", {cache:"no-cache"});
  if (!r.ok) throw new Error("not found");
  const data = bytes((await r.text()).trim(), 16), secret = await crypto.subtle.importKey("raw", bytes(key), "AES-GCM", false, ["decrypt"]);
  const text = await crypto.subtle.decrypt({name:"AES-GCM", iv:data.slice(0, 12), additionalData:new TextEncoder().encode(id)}, secret, data.slice(12));
  return JSON.parse(new TextDecoder().decode(text));      // padded with spaces, which JSON allows
}
async function showUnlisted(path){
  const t = UNLISTED[lang], hash = location.hash, [, id, key] = hash.match(/^#([0-9a-f]{16})\.([\w-]{43})$/) || [];
  const message = s => { $("#main").innerHTML = `<p class="empty">${s}</p>`; };
  current = path; routed = null; first = false; $("#q").value = "";
  setView("doc"); renderTree(null, path); document.title = `${t.name} | UEFN Knowledge`;
  message(id ? t.loading : t.bad); if (!id) return;
  let page; try { page = await openUnlisted(id, key); } catch (e) { if (location.hash === hash && current === path) message(t.bad); return; }
  if (location.hash !== hash || current !== path) return;    // another page was opened meanwhile
  const text = page[lang] || page[lang === "ja" ? "en" : "ja"], base = `${lang}/unlisted/page.md`;
  const box = document.createElement("template");            // nothing in here loads until it is put on the page
  box.innerHTML = docHtml({path:base, lang, title:"", md:text}, []);
  const dom = box.content;
  dom.querySelector(".source").remove(); dom.querySelector(".crumbs").innerHTML = `<span>${t.name}</span>`;
  for (const img of dom.querySelectorAll("img")){            // pictures are inside the encrypted file
    const name = img.getAttribute("src").split(`knowledge/${lang}/unlisted/`)[1];
    if (page.images[name]) img.src = page.images[name];
    if (name) img.parentElement.replaceWith(img);
  }
  for (const a of dom.querySelectorAll(".toc a")){           // the address must keep the key, so headings do not go into it
    a.href = hash; a.addEventListener("click", e => { e.preventDefault(); document.getElementById(a.dataset.id).scrollIntoView(); });
  }
  $("#main").replaceChildren(dom);
  document.title = `${($("#main h1") || {}).textContent || t.name} | UEFN Knowledge`;
  scrollTo(0, 0); markToc();
}
