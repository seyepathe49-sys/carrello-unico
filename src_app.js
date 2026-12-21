(function() {
  "use strict";
  const r = { bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>', list: '<svg viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r=".6"/><circle cx="4" cy="12" r=".6"/><circle cx="4" cy="18" r=".6"/></svg>', grid: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>', gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>', plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>', minus: '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>', dots: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/></svg>', edit: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>', trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>', image: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>', camera: '<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/></svg>', link: '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>', download: '<svg viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>', upload: '<svg viewBox="0 0 24 24"><path d="M12 16V5M7 9l5-5 5 5M5 20h14"/></svg>', share: '<svg viewBox="0 0 24 24"><path d="M12 15V4M8 8l4-4 4 4"/><path d="M6 12H5a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-1"/></svg>', pen: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/></svg>', home: '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-8z"/></svg>', x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>', grip: '<svg viewBox="0 0 24 24"><path d="M5 9h14M5 15h14"/></svg>', up: '<svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>', down: '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>', lists: '<svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6l1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/></svg>', check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>', globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>' }, c = (t, e) => (e || document).querySelector(t), u = (t) => String(t ?? "").replace(/[&<>"']/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[e]), j = () => crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10), Y = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }), y = (t) => Y.format((t || 0) / 100);
  function N(t) {
    let e = String(t || "").replace(/[^\d.,]/g, "");
    if (!/\d/.test(e)) return null;
    const a = e.lastIndexOf(","), l = e.lastIndexOf(".");
    let s = -1;
    if (a >= 0 && l >= 0) s = Math.max(a, l);
    else {
      const p = a >= 0 ? "," : l >= 0 ? "." : null;
      if (p) {
        const b = e.split(p).length - 1, w = e.length - e.lastIndexOf(p) - 1;
        b === 1 && w !== 3 && (s = e.lastIndexOf(p));
      }
    }
    let i = s >= 0 ? e.slice(0, s) : e, o = s >= 0 ? e.slice(s + 1) : "";
    i = i.replace(/[.,]/g, ""), o = o.replace(/[.,]/g, "").slice(0, 2).padEnd(2, "0");
    const d = parseInt(i || "0", 10) * 100 + parseInt(o || "0", 10);
    return Number.isFinite(d) ? d : null;
  }
  const Z = (t) => t == null ? "" : (t / 100).toFixed(2).replace(".", ",");
  function T(t) {
    let e = String(t || "").trim();
    if (!e) return null;
    /^[a-z][a-z0-9+.-]*:\/\//i.test(e) || (e = "https://" + e);
    try {
      const a = new URL(e);
      return !/^https?:$/.test(a.protocol) || !a.hostname.includes(".") ? null : a.href;
    } catch {
      return null;
    }
  }
  const A = (t) => {
    try {
      return new URL(t).hostname.replace(/^www\./i, "").replace(/^m\./i, "");
    } catch {
      return "";
    }
  };
  function v(t) {
    const e = c("#toast");
    e.textContent = t, e.classList.add("show"), clearTimeout(v._t), v._t = setTimeout(() => e.classList.remove("show"), 2600);
  }
  let D = null;
  function tt() {
    return new Promise((t, e) => {
      if (!window.indexedDB) return e(new Error("IndexedDB non disponibile"));
      const a = indexedDB.open("carrello-unico", 1);
      a.onupgradeneeded = () => {
        const l = a.result;
        l.createObjectStore("lists", { keyPath: "id" }), l.createObjectStore("items", { keyPath: "id" }).createIndex("listId", "listId"), l.createObjectStore("meta", { keyPath: "key" });
      }, a.onsuccess = () => t(a.result), a.onerror = () => e(a.error);
    });
  }
  function E(t, e, a) {
    return new Promise((l, s) => {
      const i = D.transaction(t, e);
      let o;
      i.oncomplete = () => l(o), i.onerror = () => s(i.error), i.onabort = () => s(i.error || new Error("Operazione annullata")), o = a(i);
    });
  }
  const et = (t) => new Promise((e, a) => {
    t.onsuccess = () => e(t.result), t.onerror = () => a(t.error);
  }), B = (t) => E([t], "readonly", (e) => et(e.objectStore(t).getAll())).then(async (e) => e), I = (t, e) => E([t], "readwrite", (a) => {
    a.objectStore(t).put(e);
  }), at = (t, e) => E([t], "readwrite", (a) => {
    a.objectStore(t).delete(e);
  }), S = (t, e) => I("meta", { key: t, value: e }), n = { lists: [], items: [], current: null, group: false, tab: "list", installHidden: false, ready: false, persisted: null, reorder: false };
  let $ = null;
  async function F() {
    n.lists = (await B("lists")).sort((e, a) => e.createdAt - a.createdAt), n.items = await B("items"), await ro_fix();
    const t = {};
    if ((await B("meta")).forEach((e) => t[e.key] = e.value), n.group = !!t.group, n.installHidden = !!t.installHidden, !n.lists.length) {
      const e = { id: j(), name: "La mia lista", createdAt: Date.now() };
      await I("lists", e), n.lists = [e];
    }
    n.current = n.lists.some((e) => e.id === t.current) ? t.current : n.lists[0].id;
  }

  const num_ok = (t) => typeof t === "number" && Number.isFinite(t);
  const ml_ids = (t) => t && t.inLists && typeof t.inLists === "object" ? Object.keys(t.inLists) : [];
  const ml_in = (t, e) => ml_ids(t).includes(e);
  const ml_ord = (t, e) => t.inLists ? t.inLists[e] : void 0;
  function ml_migrate(t) {
    const e = new Set(n.lists.map((l) => l.id)), a = n.lists[0] && n.lists[0].id, l = [];
    for (const s of t) {
      let i = false;
      if (!s.inLists || typeof s.inLists !== "object" || Array.isArray(s.inLists)) {
        const d = {};
        if (Array.isArray(s.listIds) && s.listIds.length) {
          s.listIds.forEach((p) => {
            d[String(p)] = num_ok(s.order) ? s.order : null;
          });
        } else if (s.listId != null && s.listId !== "") d[String(s.listId)] = num_ok(s.order) ? s.order : null;
        s.inLists = d, i = true;
      }
      for (const d of Object.keys(s.inLists)) e.has(d) || (delete s.inLists[d], i = true);
      if (!Object.keys(s.inLists).length && a) s.inLists[a] = null, i = true;
      if ("listId" in s || "order" in s) delete s.listId, delete s.order, i = true;
      i && l.push(s);
    }
    return l;
  }
  function ro_fixPlan() {
    const t = new Set();
    for (const e of n.lists) {
      const a = n.items.filter((s) => ml_in(s, e.id)).map((s, i) => [s, i]);
      a.sort((s, i) => {
        const o = num_ok(ml_ord(s[0], e.id)), d = num_ok(ml_ord(i[0], e.id));
        if (o && d && ml_ord(s[0], e.id) !== ml_ord(i[0], e.id)) return ml_ord(s[0], e.id) - ml_ord(i[0], e.id);
        if (o !== d) return o ? -1 : 1;
        return i[0].createdAt - s[0].createdAt || s[1] - i[1];
      }), a.forEach((s, i) => {
        s[0].inLists[e.id] !== i && (s[0].inLists[e.id] = i, t.add(s[0]));
      });
    }
    return [...t];
  }
  async function ro_fix() {
    const t = new Set(ml_migrate(n.items));
    ro_fixPlan().forEach((e) => t.add(e));
    t.size && await E(["items"], "readwrite", (e) => {
      t.forEach((a) => e.objectStore("items").put(a));
    });
  }
  async function ro_apply(t, e) {
    const a = k(t), l = e.map((o) => a.find((d) => d.id === o)).filter(Boolean);
    if (l.length !== a.length) return;
    const s = [];
    l.forEach((o, d) => {
      o.inLists[t] !== d && (o.inLists[t] = d, s.push(o));
    }), s.length && await E(["items"], "readwrite", (o) => {
      s.forEach((d) => o.objectStore("items").put(d));
    });
  }
  function ro_move(t, e) {
    const a = k(n.current).map((l) => l.id), l = a.indexOf(t), s = l + e;
    if (l < 0 || s < 0 || s >= a.length) return Promise.resolve();
    return a.splice(l, 1), a.splice(s, 0, t), ro_apply(n.current, a);
  }
  function ml_top(t) {
    return k(t).reduce((e, a) => Math.min(e, num_ok(ml_ord(a, t)) ? ml_ord(a, t) : 0), 0) - 1;
  }
  async function ml_setLists(t, e) {
    const a = new Set(e), l = ml_ids(t);
    for (const s of l) a.has(s) || delete t.inLists[s];
    for (const s of e) l.includes(s) || (t.inLists[s] = ml_top(s));
    await I("items", t);
  }
  const V = () => n.lists.find((t) => t.id === n.current) || n.lists[0], k = (t) => n.items.filter((e) => ml_in(e, t)).sort((e, a) => ml_ord(e, t) - ml_ord(a, t)), P = (t) => (t.priceCents || 0) * (t.qty || 1), M = (t) => t.reduce((e, a) => e + P(a), 0), O = (t) => t.reduce((e, a) => e + (a.qty || 1), 0), x = (t, e, a) => t === 1 ? e : a;
  async function _() {
    try {
      navigator.storage && navigator.storage.persist && (n.persisted = await navigator.storage.persisted() || await navigator.storage.persist());
    } catch {
    }
  }
  let H = [];
  function it(t) {
    const e = URL.createObjectURL(t);
    return H.push(e), e;
  }
  function st() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  }
  function Q() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }
  function m() {
    H.forEach((a) => URL.revokeObjectURL(a)), H = [];
    const t = c("#app");
    if (!n.ready) return;
    let e = "";
    n.tab === "list" ? e = ot() : n.tab === "overview" ? e = rt() : e = ct(), e += n.reorder && n.tab === "list" ? "" : nt(), t.innerHTML = e, dt(t), ro_bindDrag();
  }
  function nt() {
    const t = (e, a, l) => `<button class="tab ${n.tab === e ? "active" : ""}" data-go="${e}" aria-label="${l}">${a}<span>${l}</span></button>`;
    return `<nav class="nav"><div class="bar">${t("list", r.bag, "Lista")}${t("overview", r.grid, "Panoramica")}
    <button class="plus" data-act="add-item" aria-label="Aggiungi articolo">${r.plus}</button>
    ${t("settings", r.gear, "Impostazioni")}</div></nav>`;
  }
  function lt() {
    return n.installHidden || Q() ? "" : st() ? `<div class="install-card">${r.home}<div><b>Aggiungi alla Home</b><p>In Safari tocca il tasto Condividi (il quadrato con la freccia), poi \u201CAggiungi alla schermata Home\u201D.</p></div><button class="x" data-act="hide-install" aria-label="Chiudi">${r.x}</button></div>` : $ ? `<div class="install-card">${r.home}<div><b>Installa l'app</b><p>Aggiungila alla Home per aprirla come una vera app.</p><button class="btn small auto secondary" style="margin-top:10px" data-act="install">Installa</button></div><button class="x" data-act="hide-install" aria-label="Chiudi">${r.x}</button></div>` : "";
  }
  function W(t) {
    const e = A(t.url), a = t.photo ? `<img src="${it(t.photo)}" alt="" loading="lazy">` : `<div class="ph">${r.image}</div>`, l = t.name || e || "Articolo", s = t.qty > 1 ? `<span class="qty">\xD7${t.qty}</span>` : "", i = `<span class="photo">${a}${s}</span>`, o = (d) => t.url ? `<a href="${u(t.url)}" target="_blank" rel="noopener noreferrer">${d}</a>` : d;
    return `<article class="card" data-id="${t.id}">
    <div style="position:relative">
      ${o(i)}
      <div class="tools">
        <button class="round sm" data-act="edit-item" data-id="${t.id}" aria-label="Modifica">${r.edit}</button>
        <button class="round sm" data-act="del-item" data-id="${t.id}" aria-label="Elimina">${r.trash}</button>
        ${n.lists.length > 1 ? `<button class="round sm" data-act="item-lists" data-id="${t.id}" aria-label="Aggiungi ad altre liste">${r.lists}</button>` : ""}
      </div>
      ${ml_ids(t).length > 1 ? `<span class="lbadge">in ${ml_ids(t).length} liste</span>` : ""}
    </div>
    ${o(`<span class="info">
      <span class="name">${u(l)}</span>
      <span class="site">${r.globe}<span>${u(e)}</span></span>
      <span class="price">${y(t.priceCents)}${t.qty > 1 ? `<small>${y(P(t))} tot.</small>` : ""}</span>
    </span>`)}
  </article>`;
  }
  function ro_card(t, e, a) {
    const l = A(t.url), s = t.photo ? `<img src="${it(t.photo)}" alt="">` : `<div class="ph">${r.image}</div>`, i = t.name || l || "Articolo";
    return `<div class="rcard" data-id="${t.id}">
      <button type="button" class="rhandle" aria-label="Trascina per spostare ${u(i)}">${r.grip}</button>
      <span class="rthumb">${s}</span>
      <span class="rinfo"><span class="rname">${u(i)}</span><span class="rsite">${u(l)}${l ? " \xB7 " : ""}${y(t.priceCents)}</span></span>
      <span class="rmoves">
        <button type="button" class="rmove" data-act="move-up" data-id="${t.id}" aria-label="Sposta su" ${e === 0 ? "disabled" : ""}>${r.up}</button>
        <button type="button" class="rmove" data-act="move-down" data-id="${t.id}" aria-label="Sposta gi\xF9" ${e === a - 1 ? "disabled" : ""}>${r.down}</button>
      </span>
    </div>`;
  }
  function ro_view() {
    const t = V(), e = k(t.id);
    return `<header class="topbar"><div class="brand"><img class="brand-logo" src="/icons/logo.png" alt="Carrello Unico" width="46" height="46"><div><div class="hello">Riordina</div><h1>${u(t.name)}</h1></div></div>
      <button class="btn auto small rdone" data-act="reorder-done">${r.check} Fine</button></header>
    <p class="rhint">Tieni premuto il tasto con le due linee <b>${r.grip}</b> e trascina l’articolo, oppure usa le frecce. L’ordine viene salvato subito.</p>
    <div class="rlist" id="rlist">${e.map((a, l) => ro_card(a, l, e.length)).join("")}</div>`;
  }
  function ot() {
    const t = V(), e = k(t.id), a = n.lists.map((o) => `<button class="chip ${o.id === t.id ? "active" : ""}" data-act="pick-list" data-id="${o.id}">${u(o.name)}<span class="count">${k(o.id).length}</span></button>`).join("") + `<button class="chip add" data-act="add-list" aria-label="Nuova lista">${r.plus} Nuova</button>`, l = M(e), s = O(e);
    let i;
    if (n.reorder && e.length > 1) return ro_view();
    if (!e.length) i = `<div class="empty"><div class="big">${r.bag}</div><h2>Lista vuota</h2><p>Aggiungi il primo articolo: incolla il link, scrivi il prezzo e fai una foto.</p><button class="btn auto" data-act="add-item">${r.plus} Aggiungi articolo</button></div>`;
    else if (n.group) {
      const o = {};
      e.forEach((d) => {
        const p = A(d.url) || "Senza sito";
        (o[p] = o[p] || []).push(d);
      }), i = Object.keys(o).sort((d, p) => M(o[p]) - M(o[d])).map((d) => `<div class="group-head"><b>${r.globe} ${u(d)}</b><span>${y(M(o[d]))}</span></div><div class="grid">${o[d].map(W).join("")}</div>`).join("");
    } else i = `<div class="grid">${e.map(W).join("")}</div>`;
    return `<header class="topbar"><div class="brand"><img class="brand-logo" src="/icons/logo.png" alt="Carrello Unico" width="46" height="46"><div><div class="hello">Ciao Pathe</div><h1>${u(t.name)}</h1></div></div>
      <button class="round" data-act="list-menu" aria-label="Opzioni lista">${r.dots}</button></header>
    ${lt()}
    <div class="chips">${a}</div>
    <section class="total-card"><div class="label">Totale della lista</div><div class="amount" id="total">${y(l)}</div>
      <div class="row"><span class="meta">${s} ${x(s, "articolo", "articoli")}</span>
      <span class="toggles">${e.length > 1 ? `<button class="switch rbtn" data-act="reorder">${r.grip} Riordina</button>` : ""}<button class="switch ${n.group ? "on" : ""}" data-act="toggle-group" role="switch" aria-checked="${n.group}">Per sito<i></i></button></span></div></section>
    ${i}`;
  }
  function rt() {
    const t = n.items, e = n.lists.map((s) => {
      const i = k(s.id);
      return `<button class="row-item" data-act="open-list" data-id="${s.id}"><div class="grow"><div class="t">${u(s.name)}</div><div class="s">${i.length} ${x(i.length, "articolo", "articoli")}</div></div><div class="val">${y(M(i))}</div></button>`;
    }).join(""), a = {};
    t.forEach((s) => {
      const i = A(s.url) || "Senza sito";
      a[i] = (a[i] || 0) + P(s);
    });
    const l = Object.keys(a).sort((s, i) => a[i] - a[s]).map((s) => `<div class="row-item"><div class="grow"><div class="t">${u(s)}</div></div><div class="val">${y(a[s])}</div></div>`).join("");
    return `<header class="topbar"><div class="brand"><img class="brand-logo" src="/icons/logo.png" alt="Carrello Unico" width="46" height="46"><div><div class="hello">Tutte le liste</div><h1>Panoramica</h1></div></div></header>
    <section class="total-card"><div class="label">Totale di tutte le liste</div><div class="amount" id="total-all">${y(M(t))}</div>
      <div class="row"><span class="meta">${n.lists.length} ${x(n.lists.length, "lista", "liste")} \xB7 ${O(t)} ${x(O(t), "articolo", "articoli")}</span></div></section>
    <div class="section"><h3>Liste</h3>${e}</div>
    ${l ? `<div class="section"><h3>Per sito</h3>${l}</div>` : ""}`;
  }
  function ct() {
    const t = n.persisted === true ? '<span class="pill ok">Attiva</span>' : n.persisted === false ? '<span class="pill warn">Non garantita</span>' : '<span class="pill">Non disponibile</span>', e = n.lists.map((l) => `<div class="row-item"><div class="grow"><div class="t">${u(l.name)}</div><div class="s">${k(l.id).length} ${x(k(l.id).length, "articolo", "articoli")}</div></div>
    <button class="round light" data-act="rename-list" data-id="${l.id}" aria-label="Rinomina">${r.pen}</button>
    <button class="round light" data-act="del-list" data-id="${l.id}" aria-label="Elimina lista">${r.trash}</button></div>`).join(""), a = !!(navigator.canShare && navigator.share);
    return `<header class="topbar"><div class="brand"><img class="brand-logo" src="/icons/logo.png" alt="Carrello Unico" width="46" height="46"><div><div class="hello">Carrello Unico</div><h1>Impostazioni</h1></div></div></header>
    <div class="section"><h3>Le mie liste</h3>${e}
      <div style="padding:8px 0 14px"><button class="btn secondary small" data-act="add-list">${r.plus} Nuova lista</button></div></div>
    <div class="section"><h3>Backup</h3>
      <p class="note">I tuoi dati sono salvati <b>solo su questo telefono</b>. Salva un backup ogni tanto: se cambi telefono o cancelli i dati del browser, potrai ripristinare tutto da questo file (foto comprese).</p>
      <div style="display:flex;flex-direction:column;gap:10px;padding-bottom:16px">
        <button class="btn" data-act="export">${r.download} Salva backup</button>
        ${a ? `<button class="btn secondary" data-act="export-share">${r.share} Condividi backup</button>` : ""}
        <button class="btn secondary" data-act="import">${r.upload} Ripristina da backup</button></div></div>
    <div class="section"><h3>Informazioni</h3>
      <div class="row-item"><div class="grow"><div class="t">Memoria protetta</div><div class="s">Chiede al telefono di non cancellare i dati.</div></div>${t}</div>
      <div class="row-item"><div class="grow"><div class="t">Articoli salvati</div></div><div class="val">${n.items.length}</div></div>
      <p class="note">Nessun account, nessun server: niente viene inviato a nessuno. Questa app non permette di comprare, serve solo a raccogliere le cose che vuoi.<br><br><b>Su iPhone:</b> se non usi l'app per molte settimane Safari potrebbe cancellare i dati dei siti, per questo conviene aggiungerla alla Home e fare un backup ogni tanto.</p></div>
    ${Q() ? "" : '<div class="section"><h3>Aggiungi alla Home</h3><p class="note"><b>iPhone (Safari):</b> tocca Condividi, poi \u201CAggiungi alla schermata Home\u201D.<br><b>Android (Chrome):</b> tocca i tre puntini, poi \u201CInstalla app\u201D o \u201CAggiungi a schermata Home\u201D.</p></div>'}`;
  }

  let ro_drag = null, ro_raf = 0;
  function ro_bindDrag() {
    const t = c("#rlist");
    t && t.querySelectorAll(".rhandle").forEach((e) => {
      e.addEventListener("pointerdown", ro_down), e.addEventListener("contextmenu", (a) => a.preventDefault());
    });
  }
  function ro_down(t) {
    if (ro_drag || t.pointerType === "mouse" && t.button !== 0) return;
    const e = t.currentTarget.closest(".rcard"), a = e.parentElement, l = e.getBoundingClientRect();
    t.preventDefault();
    try {
      t.currentTarget.setPointerCapture(t.pointerId);
    } catch {
    }
    ro_drag = { card: e, list: a, id: t.pointerId, handle: t.currentTarget, startY: t.clientY, y: t.clientY, shift: 0, moved: false };
    e.classList.add("dragging");
    document.addEventListener("pointermove", ro_movePtr, { passive: false });
    document.addEventListener("pointerup", ro_up);
    document.addEventListener("pointercancel", ro_up);
    document.addEventListener("touchmove", ro_blockTouch, { passive: false });
    ro_raf = requestAnimationFrame(ro_tick);
  }
  function ro_blockTouch(t) {
    ro_drag && t.cancelable && t.preventDefault();
  }
  function ro_place() {
    const t = ro_drag;
    if (!t) return;
    t.card.style.transform = `translateY(${t.y - t.startY + t.shift}px) scale(1.02)`;
    const e = [...t.list.querySelectorAll(".rcard")], a = e.indexOf(t.card);
    let l = a;
    for (let s = a - 1; s >= 0; s--) {
      const i = e[s].getBoundingClientRect();
      t.y < i.top + i.height / 2 ? l = s : s = -1;
    }
    if (l === a) for (let s = a + 1; s < e.length; s++) {
      const i = e[s].getBoundingClientRect();
      t.y > i.top + i.height / 2 ? l = s : s = e.length;
    }
    if (l === a) return;
    const o = t.card.getBoundingClientRect().top - (t.y - t.startY + t.shift);
    l < a ? t.list.insertBefore(t.card, e[l]) : t.list.insertBefore(t.card, e[l].nextSibling);
    const d = t.card.getBoundingClientRect().top - (t.y - t.startY + t.shift);
    t.shift += o - d, t.card.style.transform = `translateY(${t.y - t.startY + t.shift}px) scale(1.02)`;
    t.moved = true;
  }
  function ro_tick() {
    const t = ro_drag;
    if (!t) return;
    const e = 90, a = window.innerHeight - 90;
    let l = 0;
    t.y < e ? l = -Math.ceil((e - t.y) / 6) : t.y > a && (l = Math.ceil((t.y - a) / 6));
    if (l) {
      const s = window.scrollY;
      window.scrollBy(0, Math.max(-18, Math.min(18, l)));
      t.shift += window.scrollY - s;
    }
    ro_place(), ro_raf = requestAnimationFrame(ro_tick);
  }
  function ro_movePtr(t) {
    const e = ro_drag;
    !e || t.pointerId !== e.id || (t.cancelable && t.preventDefault(), e.y = t.clientY);
  }
  async function ro_up(t) {
    const e = ro_drag;
    if (!e || t.pointerId !== e.id) return;
    ro_drag = null, cancelAnimationFrame(ro_raf);
    document.removeEventListener("pointermove", ro_movePtr);
    document.removeEventListener("pointerup", ro_up);
    document.removeEventListener("pointercancel", ro_up);
    document.removeEventListener("touchmove", ro_blockTouch);
    try {
      e.handle.releasePointerCapture(e.id);
    } catch {
    }
    e.card.classList.remove("dragging"), e.card.style.transform = "";
    if (!e.moved) return;
    const a = [...e.list.querySelectorAll(".rcard")].map((l) => l.dataset.id);
    try {
      await ro_apply(n.current, a);
    } catch (l) {
      console.error(l), v("Non riesco a salvare l\u2019ordine.");
    }
    m();
  }
  function dt(t) {
    t.querySelectorAll("[data-go]").forEach((e) => e.addEventListener("click", () => {
      n.tab = e.dataset.go, n.reorder = false, m(), window.scrollTo(0, 0);
    })), t.querySelectorAll("[data-act]").forEach((e) => e.addEventListener("click", (a) => {
      a.preventDefault(), a.stopPropagation(), ut(e.dataset.act, e.dataset.id);
    }));
  }
  async function ut(t, e) {
    try {
      switch (t) {
        case "reorder":
          n.reorder = true, m(), window.scrollTo(0, 0);
          break;
        case "reorder-done":
          n.reorder = false, m();
          break;
        case "move-up":
        case "move-down": {
          await ro_move(e, t === "move-up" ? -1 : 1), m();
          const a = c(`.rcard[data-id="${CSS.escape(e)}"] .rmove[data-act="${t}"]`), l = a && !a.disabled ? a : c(`.rcard[data-id="${CSS.escape(e)}"] .rmove:not([disabled])`);
          l && l.focus({ preventScroll: true });
          break;
        }
        case "pick-list":
          n.reorder = false;
          n.current = e, await S("current", e), m();
          break;
        case "open-list":
          n.current = e, await S("current", e), n.tab = "list", m(), window.scrollTo(0, 0);
          break;
        case "toggle-group":
          n.group = !n.group, await S("group", n.group), m();
          break;
        case "add-list":
          U(null);
          break;
        case "rename-list":
          U(n.lists.find((a) => a.id === e));
          break;
        case "del-list":
          J(n.lists.find((a) => a.id === e));
          break;
        case "list-menu":
          pt();
          break;
        case "add-item":
          X(null);
          break;
        case "edit-item":
          X(n.items.find((a) => a.id === e));
          break;
        case "del-item":
          mt(n.items.find((a) => a.id === e));
          break;
        case "item-lists":
          ml_itemLists(n.items.find((a) => a.id === e));
          break;
        case "export":
          G(false);
          break;
        case "export-share":
          G(true);
          break;
        case "import":
          c("#import-file").click();
          break;
        case "hide-install":
          n.installHidden = true, await S("installHidden", true), m();
          break;
        case "install":
          $ && ($.prompt(), await $.userChoice, $ = null, m());
          break;
      }
    } catch (a) {
      console.error(a), v("Qualcosa non ha funzionato. Riprova.");
    }
  }
  function C(t, e, a) {
    const l = c("#sheet-root"), s = document.createElement("div");
    s.className = "overlay", s.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${t}</div>`, l.appendChild(s), document.body.style.overflow = "hidden";
    let i = false;
    const o = () => {
      i || (i = true, s.remove(), l.children.length || (document.body.style.overflow = ""), a && a());
    };
    return s.addEventListener("click", (d) => {
      d.target === s && o();
    }), s.querySelectorAll("[data-close]").forEach((d) => d.addEventListener("click", o)), e && e(s, o), o;
  }
  function z({ title: t, message: e, okLabel: a, danger: l }) {
    return new Promise((s) => {
      let i = false;
      C(`<h2>${u(t)}</h2><p class="msg">${e}</p>
      <div class="actions"><button class="btn ${l ? "danger" : ""}" data-ok>${u(a || "Conferma")}</button><button class="btn secondary" data-close>Annulla</button></div>`, (o, d) => {
        o.querySelector("[data-ok]").addEventListener("click", () => {
          i = true, d();
        });
      }, () => s(i));
    });
  }
  function U(t) {
    C(`<h2>${t ? "Rinomina lista" : "Nuova lista"}</h2>
    <div class="field"><label for="ln">Nome della lista</label><input class="input" id="ln" maxlength="40" placeholder="Per esempio: Casa, Regali" value="${u(t ? t.name : "")}" autocomplete="off"><div class="errmsg" id="ln-e"></div></div>
    <div class="actions"><button class="btn" id="ln-ok">Salva</button><button class="btn secondary" data-close>Annulla</button></div>`, (e, a) => {
      const l = c("#ln", e);
      setTimeout(() => l.focus(), 250);
      const s = async () => {
        const i = l.value.trim();
        if (!i) {
          l.classList.add("err"), c("#ln-e", e).textContent = "Scrivi un nome per la lista.";
          return;
        }
        if (t) t.name = i, await I("lists", t);
        else {
          const o = { id: j(), name: i, createdAt: Date.now() };
          await I("lists", o), n.lists.push(o), n.current = o.id, await S("current", o.id), n.tab = "list";
        }
        a(), m(), v(t ? "Lista rinominata" : "Lista creata");
      };
      c("#ln-ok", e).addEventListener("click", s), l.addEventListener("keydown", (i) => {
        i.key === "Enter" && s();
      });
    });
  }
  function pt() {
    const t = V();
    C(`<h2>${u(t.name)}</h2><div class="actions" style="margin-top:0">
    <button class="btn secondary" data-m="rename">${r.pen} Rinomina lista</button>
    <button class="btn secondary" data-m="new">${r.plus} Nuova lista</button>
    <button class="btn ghost" data-m="del">${r.trash} Elimina lista</button>
    <button class="btn secondary" data-close>Chiudi</button></div>`, (e, a) => {
      e.querySelector("[data-m=rename]").addEventListener("click", () => {
        a(), U(t);
      }), e.querySelector("[data-m=new]").addEventListener("click", () => {
        a(), U(null);
      }), e.querySelector("[data-m=del]").addEventListener("click", () => {
        a(), J(t);
      });
    });
  }
  async function J(t) {
    if (!t) return;
    if (n.lists.length <= 1) {
      v("Non puoi eliminare l\u2019unica lista. Puoi rinominarla.");
      return;
    }
    const e = k(t.id), a = e.filter((o) => ml_ids(o).length === 1), l = e.length - a.length;
    let s = `La lista <b>${u(t.name)}</b> verr\xE0 eliminata. `;
    s += a.length === 0 ? "Nessun articolo verr\xE0 eliminato" : a.length === 1 ? "1 articolo che si trova solo in questa lista verr\xE0 eliminato" : `${a.length} articoli che si trovano solo in questa lista verranno eliminati`;
    l > 0 && (s += l === 1 ? "; 1 articolo che \xE8 anche in altre liste rester\xE0 nelle altre liste" : `; ${l} articoli che sono anche in altre liste resteranno nelle altre liste`);
    if (e.length === 0) s = `La lista <b>${u(t.name)}</b> \xE8 vuota e verr\xE0 eliminata`;
    s += ". Non si pu\xF2 annullare.";
    if (!await z({ title: "Eliminare la lista?", message: s, okLabel: "Elimina lista", danger: true })) return;
    const o2 = e.filter((o) => ml_ids(o).length > 1);
    o2.forEach((o) => delete o.inLists[t.id]);
    await E(["lists", "items"], "readwrite", (o) => {
      o.objectStore("lists").delete(t.id), a.forEach((d) => o.objectStore("items").delete(d.id)), o2.forEach((d) => o.objectStore("items").put(d));
    }), n.lists = n.lists.filter((o) => o.id !== t.id), n.items = n.items.filter((o) => ml_ids(o).length), n.current === t.id && (n.current = n.lists[0].id, await S("current", n.current)), m(), v("Lista eliminata");
  }
  async function vt(t) {
    let a, l, s, i = () => {
    };
    try {
      a = await createImageBitmap(t, { imageOrientation: "from-image" }), l = a.width, s = a.height, i = () => a.close && a.close();
    } catch {
      const g = URL.createObjectURL(t);
      a = await new Promise((f, q) => {
        const L = new Image();
        L.onload = () => f(L), L.onerror = () => q(new Error("img")), L.src = g;
      }), l = a.naturalWidth, s = a.naturalHeight, i = () => URL.revokeObjectURL(g);
    }
    const o = Math.min(1, 1e3 / Math.max(l, s)), d = Math.max(1, Math.round(l * o)), p = Math.max(1, Math.round(s * o)), b = document.createElement("canvas");
    b.width = d, b.height = p;
    const w = b.getContext("2d");
    return w.fillStyle = "#fff", w.fillRect(0, 0, d, p), w.drawImage(a, 0, 0, d, p), i(), new Promise((h, g) => b.toBlob((f) => f ? h(f) : g(new Error("blob")), "image/jpeg", 0.82));
  }
  function ml_picker(t) {
    return `<div class="listpick">${n.lists.map((e) => `<button type="button" class="lp ${t.has(e.id) ? "on" : ""}" data-lp="${u(e.id)}" aria-pressed="${t.has(e.id)}"><span class="box">${r.check}</span><span>${u(e.name)}</span></button>`).join("")}</div>`;
  }
  function ml_bindPicker(t, e) {
    t.querySelectorAll("[data-lp]").forEach((a) => a.addEventListener("click", () => {
      const l = a.dataset.lp;
      e.has(l) ? e.delete(l) : e.add(l), a.classList.toggle("on", e.has(l)), a.setAttribute("aria-pressed", String(e.has(l)));
      const s = c("#e-lists", t);
      s && (s.textContent = "");
    }));
  }
  let ml_sel = /* @__PURE__ */ new Set();
  function X(t) {
    const e = !!t;
    ml_sel = new Set(t ? ml_ids(t) : [n.current]);
    let a = t && t.photo || null, l = t && t.qty || 1, s = null;
    C(`<h2>${e ? "Modifica articolo" : "Nuovo articolo"}</h2>
    <div class="field"><label for="f-url">Link del prodotto</label><input class="input" id="f-url" type="url" inputmode="url" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Incolla il link (es. amazon.it/...)" value="${u(t ? t.url : "")}"><div class="errmsg" id="e-url"></div></div>
    <div class="two"><div class="field"><label for="f-price">Prezzo (\u20AC)</label><input class="input" id="f-price" inputmode="decimal" placeholder="19,99" value="${u(t ? Z(t.priceCents) : "")}" autocomplete="off"><div class="errmsg" id="e-price"></div></div>
      <div class="field"><label>Quantit\xE0</label><div class="stepper"><button type="button" id="q-minus" aria-label="Meno">${r.minus}</button><b id="q-v">${l}</b><button type="button" id="q-plus" aria-label="Pi\xF9">${r.plus}</button></div></div></div>
    <div class="field"><label for="f-name">Nome <em>(facoltativo)</em></label><input class="input" id="f-name" maxlength="120" placeholder="Per esempio: Scarpe da corsa" value="${u(t ? t.name : "")}" autocomplete="off"></div>
    <div class="field"><label for="f-note">Note <em>(facoltative)</em></label><textarea class="input" id="f-note" maxlength="500" placeholder="Taglia, colore, idee\u2026">${u(t ? t.note : "")}</textarea></div>
    <div class="field"><label>Foto</label><div class="photo-box"><div class="photo-prev" id="prev">${r.image}</div>
      <div class="photo-btns"><button type="button" class="btn secondary" id="b-cam">${r.camera} Scatta foto</button><button type="button" class="btn secondary" id="b-gal">${r.image} Dalla galleria</button><button type="button" class="btn ghost" id="b-rm" style="display:none;height:36px">Togli foto</button></div></div>
      <input type="file" id="in-cam" accept="image/*" capture="environment" hidden><input type="file" id="in-gal" accept="image/*" hidden><div class="errmsg" id="e-photo"></div></div>
    ${n.lists.length > 1 ? `<div class="field"><label>In quali liste?</label>${ml_picker(ml_sel)}<div class="errmsg" id="e-lists"></div></div>` : ""}
    <div class="actions"><button class="btn" id="f-save">${e ? "Salva modifiche" : "Aggiungi alla lista"}</button><button class="btn secondary" data-close>Annulla</button></div>`, (i, o) => {
      const d = c("#prev", i), p = c("#b-rm", i), b = () => {
        s && (URL.revokeObjectURL(s), s = null), a ? (s = URL.createObjectURL(a), d.innerHTML = `<img src="${s}" alt="Anteprima">`, p.style.display = "") : (d.innerHTML = r.image, p.style.display = "none");
      };
      b();
      const w = async (h) => {
        const g = h.target.files && h.target.files[0];
        if (h.target.value = "", !!g) {
          c("#e-photo", i).textContent = "", d.innerHTML = "\u2026";
          try {
            a = await vt(g);
          } catch {
            c("#e-photo", i).textContent = "Non riesco a leggere questa foto. Prova con un\u2019altra.";
          }
          b();
        }
      };
      ml_bindPicker(i, ml_sel);
      c("#in-cam", i).addEventListener("change", w), c("#in-gal", i).addEventListener("change", w), c("#b-cam", i).addEventListener("click", () => c("#in-cam", i).click()), c("#b-gal", i).addEventListener("click", () => c("#in-gal", i).click()), p.addEventListener("click", () => {
        a = null, b();
      }), c("#q-minus", i).addEventListener("click", () => {
        l = Math.max(1, l - 1), c("#q-v", i).textContent = l;
      }), c("#q-plus", i).addEventListener("click", () => {
        l = Math.min(99, l + 1), c("#q-v", i).textContent = l;
      }), c("#f-save", i).addEventListener("click", async () => {
        const h = c("#f-url", i), g = c("#f-price", i);
        let f = true;
        [h, g].forEach((K) => K.classList.remove("err")), c("#e-url", i).textContent = "", c("#e-price", i).textContent = "";
        const q = T(h.value);
        q || (f = false, h.classList.add("err"), c("#e-url", i).textContent = "Inserisci un link valido, per esempio amazon.it/\u2026");
        const L = N(g.value);
        if (L === null && (f = false, g.classList.add("err"), c("#e-price", i).textContent = "Scrivi il prezzo, per esempio 19,99"), !ml_sel.size && (f = false, c("#e-lists", i) && (c("#e-lists", i).textContent = "Scegli almeno una lista.")), !f) return;
        const R = t || { id: j(), createdAt: Date.now(), inLists: {} };
        Object.assign(R, { url: q, priceCents: L, qty: l, name: c("#f-name", i).value.trim(), note: c("#f-note", i).value.trim(), photo: a || null });
        try {
          await I("items", R);
        } catch {
          v("Non riesco a salvare: memoria piena?");
          return;
        }
        t || n.items.push(R), await ml_setLists(R, [...ml_sel]), s && URL.revokeObjectURL(s), o(), n.tab = "list", ml_sel.has(n.current) || (n.current = [...ml_sel][0], await S("current", n.current)), m(), v(e ? "Articolo aggiornato" : "Articolo aggiunto"), _();
      }), i.querySelectorAll("[data-close]").forEach((h) => h.addEventListener("click", () => {
        s && URL.revokeObjectURL(s);
      }));
    });
  }
  async function ml_removeFrom(t, e) {
    delete t.inLists[e], await I("items", t);
  }
  async function mt(t) {
    if (!t) return;
    const e = t.name || A(t.url) || "Articolo";
    if (ml_ids(t).length > 1 && ml_in(t, n.current)) {
      const a = await new Promise((l) => {
        let s = null;
        C(`<h2>Togliere l\u2019articolo?</h2><p class="msg"><b>${u(e)}</b> \xE8 in ${ml_ids(t).length} liste.</p>
      <div class="actions"><button class="btn secondary" data-c="one">Togli da questa lista</button><button class="btn danger" data-c="all">Elimina da tutte le liste</button><button class="btn secondary" data-close>Annulla</button></div>`, (o, d) => {
          o.querySelectorAll("[data-c]").forEach((p) => p.addEventListener("click", () => {
            s = p.dataset.c, d();
          }));
        }, () => l(s));
      });
      if (a === "one") await ml_removeFrom(t, n.current), m(), v("Tolto da questa lista");
      else if (a === "all") await at("items", t.id), n.items = n.items.filter((l) => l.id !== t.id), m(), v("Articolo eliminato da tutte le liste");
      return;
    }
    !await z({ title: "Eliminare l\u2019articolo?", message: `<b>${u(e)}</b> verr\xE0 tolto dalla lista.`, okLabel: "Elimina", danger: true }) || (await at("items", t.id), n.items = n.items.filter((a) => a.id !== t.id), m(), v("Articolo eliminato"));
  }
  function ml_itemLists(t) {
    if (!t) return;
    const e = new Set(ml_ids(t)), a = new Set(e);
    C(`<h2>In quali liste?</h2><p class="msg"><b>${u(t.name || A(t.url) || "Articolo")}</b>: scegli le liste in cui vuoi questo articolo.</p>
    ${ml_picker(e)}<div class="errmsg" id="e-lists"></div>
    <div class="actions"><button class="btn" id="lp-ok">Salva</button><button class="btn secondary" data-close>Annulla</button></div>`, (l, s) => {
      ml_bindPicker(l, e);
      c("#lp-ok", l).addEventListener("click", async () => {
        if (!e.size) {
          c("#e-lists", l).textContent = "Scegli almeno una lista.";
          return;
        }
        await ml_setLists(t, [...e]), s(), m();
        const o = [...e].filter((d) => !a.has(d)).length, d = [...a].filter((p) => !e.has(p)).length;
        v(o && !d ? "Aggiunto ad altre liste" : o || d ? "Liste aggiornate" : "Nessuna modifica");
      });
    });
  }
  const ht = (t) => new Promise((e, a) => {
    const l = new FileReader();
    l.onload = () => e(l.result), l.onerror = () => a(l.error), l.readAsDataURL(t);
  }), gt = (t) => {
    const [e, a] = t.split(","), l = (e.match(/:(.*?);/) || [])[1] || "image/jpeg", s = atob(a), i = new Uint8Array(s.length);
    for (let o = 0; o < s.length; o++) i[o] = s.charCodeAt(o);
    return new Blob([i], { type: l });
  };
  function ml_fromBackup(t) {
    const e = {};
    if (t.inLists && typeof t.inLists === "object" && !Array.isArray(t.inLists)) {
      for (const a of Object.keys(t.inLists)) e[a] = num_ok(t.inLists[a]) ? t.inLists[a] : null;
    } else if (Array.isArray(t.listIds) && t.listIds.length) {
      t.listIds.forEach((a) => {
        e[String(a)] = num_ok(t.order) ? t.order : null;
      });
    } else if (t.listId != null && t.listId !== "") e[String(t.listId)] = num_ok(t.order) ? t.order : null;
    return { inLists: e };
  }
  async function bt() {
    const t = [];
    for (const e of n.items) t.push({ id: e.id, inLists: { ...e.inLists }, listId: ml_ids(e)[0], createdAt: e.createdAt, url: e.url, priceCents: e.priceCents, qty: e.qty, name: e.name, note: e.note, photo: e.photo ? await ht(e.photo) : null });
    return { app: "carrello-unico", version: 2, exportedAt: (/* @__PURE__ */ new Date()).toISOString(), current: n.current, lists: n.lists, items: t };
  }
  async function G(t) {
    v("Preparo il backup\u2026");
    const e = await bt(), a = new File([JSON.stringify(e)], `carrello-unico-backup-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, { type: "application/json" });
    if (t && navigator.canShare && navigator.canShare({ files: [a] })) try {
      await navigator.share({ files: [a], title: "Backup Carrello Unico" }), v("Backup condiviso");
      return;
    } catch (i) {
      if (i && i.name === "AbortError") return;
    }
    const l = URL.createObjectURL(a), s = document.createElement("a");
    s.href = l, s.download = a.name, document.body.appendChild(s), s.click(), s.remove(), setTimeout(() => URL.revokeObjectURL(l), 3e4), v("Backup salvato");
  }
  async function ft(t) {
    let e;
    try {
      e = JSON.parse(await t.text());
    } catch {
      return v("Il file non \xE8 valido.");
    }
    if (!e || e.app !== "carrello-unico" || !Array.isArray(e.lists) || !Array.isArray(e.items) || !e.lists.length) return v("Questo non \xE8 un backup di Carrello Unico.");
    if (!await z({ title: "Ripristinare il backup?", message: `Verranno sostituiti tutti i dati attuali con quelli del backup: <b>${e.lists.length}</b> ${x(e.lists.length, "lista", "liste")} e <b>${e.items.length}</b> ${x(e.items.length, "articolo", "articoli")}.`, okLabel: "Ripristina", danger: true })) return;
    const l = e.lists.map((i) => ({ id: String(i.id), name: String(i.name || "Lista"), createdAt: Number(i.createdAt) || Date.now() })), s = e.items.map((i) => ({ id: String(i.id), listId: String(i.listId), createdAt: Number(i.createdAt) || Date.now(), url: String(i.url || ""), priceCents: Number(i.priceCents) || 0, qty: Number(i.qty) || 1, name: String(i.name || ""), note: String(i.note || ""), photo: i.photo ? gt(i.photo) : null, ...ml_fromBackup(i) }));
    await E(["lists", "items", "meta"], "readwrite", (i) => {
      i.objectStore("lists").clear(), i.objectStore("items").clear(), l.forEach((o) => i.objectStore("lists").put(o)), s.forEach((o) => i.objectStore("items").put(o)), i.objectStore("meta").put({ key: "current", value: l.some((o) => o.id === e.current) ? e.current : l[0].id });
    }), await F(), n.tab = "list", m(), v("Backup ripristinato");
  }
  async function wt() {
    c("#import-file").addEventListener("change", (t) => {
      const e = t.target.files[0];
      t.target.value = "", e && ft(e).catch((a) => {
        console.error(a), v("Ripristino non riuscito.");
      });
    }), window.addEventListener("beforeinstallprompt", (t) => {
      t.preventDefault(), $ = t, n.ready && m();
    }), window.addEventListener("appinstalled", () => {
      $ = null, m();
    });
    try {
      D = await tt(), await F(), n.ready = true, m(), _().then(() => {
        n.tab === "settings" && m();
      });
    } catch (t) {
      console.error(t), c("#app").innerHTML = `<div class="empty"><div class="big">${r.bag}</div><h2>Memoria non disponibile</h2><p>Il browser non permette di salvare i dati (forse stai usando la navigazione privata). Apri l'app in una finestra normale.</p></div>`;
    }
    "serviceWorker" in navigator && navigator.serviceWorker.register("/sw.js").catch(() => {
    });
  }
  window.__CU = { parsePrice: N, normalizeUrl: T, domainOf: A }, wt();
})();
