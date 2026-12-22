// ortak.js — canlı veri katmanı (Firebase ya da deneme modu) + ortak yardımcılar
(function () {
  const A = window.AYAR;
  const qs = new URLSearchParams(location.search);
  const OTURUM = (qs.get("o") || A.oturum).replace(/[^a-zA-Z0-9_-]/g, "");
  const DENEME = qs.has("deneme") || /BURAYA/.test(A.firebase.apiKey) || typeof firebase === "undefined";
  const KOK = "oturumlar/" + OTURUM;

  // ---------- Yardımcılar ----------
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const kid = (() => {
    let k = null;
    try { k = localStorage.getItem("lgs_kid"); } catch (e) {}
    if (!k) { k = "k" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); try { localStorage.setItem("lgs_kid", k); } catch (e) {} }
    return k;
  })();
  // Çok kaba bir uygunsuz kelime süzgeci (ekrana düşmeden önce). Kumandadan da gizlenebilir.
  const YASAK = ["amk", "aq", "oç", "orospu", "piç", "sik", "yarak", "göt", "gavat", "pezevenk", "ibne", "salak", "aptal", "gerizekalı", "mal", "şerefsiz", "kahpe", "puşt", "sikik", "amcık", "siktir", "fuck", "shit"];
  const temizKelime = s => {
    let w = String(s || "").toLocaleLowerCase("tr").replace(/[^a-zçğıöşüâî0-9 ]/gi, "").trim().replace(/\s+/g, " ");
    if (!w || w.length > 24) w = w.slice(0, 24);
    const parca = w.split(" ");
    if (parca.some(p => YASAK.includes(p))) return "";
    return w;
  };
  const uygunMu = s => !String(s || "").toLocaleLowerCase("tr").split(/[^a-zçğıöşü0-9]+/i).some(p => YASAK.includes(p));

  // ---------- Deneme modu: localStorage + BroadcastChannel ----------
  function yerelArka() {
    const ANAH = "lgs_db_" + OTURUM;
    let bc = null; try { bc = new BroadcastChannel(ANAH); } catch (e) {}
    const oku = () => { try { return JSON.parse(localStorage.getItem(ANAH) || "{}"); } catch (e) { return {}; } };
    let veri = oku();
    const dinleyiciler = [];
    const al = (yol) => yol.split("/").filter(Boolean).reduce((o, p) => (o && typeof o === "object") ? o[p] : undefined, veri);
    const yay = () => dinleyiciler.forEach(d => d.cb(al(d.yol) ?? null));
    const kaydet = () => { try { localStorage.setItem(ANAH, JSON.stringify(veri)); } catch (e) {} if (bc) bc.postMessage(1); yay(); };
    if (bc) bc.onmessage = () => { veri = oku(); yay(); };
    addEventListener("storage", e => { if (e.key === ANAH) { veri = oku(); yay(); } });
    const koy = (yol, v) => {
      const p = yol.split("/").filter(Boolean); let o = veri;
      for (let i = 0; i < p.length - 1; i++) { if (!o[p[i]] || typeof o[p[i]] !== "object") o[p[i]] = {}; o = o[p[i]]; }
      if (v === null) delete o[p[p.length - 1]]; else o[p[p.length - 1]] = v;
    };
    return {
      set(yol, v) { koy(yol, v); kaydet(); return Promise.resolve(); },
      update(yol, obj) { Object.entries(obj).forEach(([k, v]) => koy(yol + "/" + k, v)); kaydet(); return Promise.resolve(); },
      push(yol, v) { const id = "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); koy(yol + "/" + id, v); kaydet(); return Promise.resolve(id); },
      on(yol, cb) { const d = { yol, cb }; dinleyiciler.push(d); setTimeout(() => cb(al(yol) ?? null), 0); return () => dinleyiciler.splice(dinleyiciler.indexOf(d), 1); },
      girisYap() { return Promise.resolve(true); },
      girisVar(cb) { cb(true); },
      cikis() {}
    };
  }

  // ---------- Firebase ----------
  function firebaseArka() {
    const app = firebase.initializeApp(A.firebase);
    const db = firebase.database();
    return {
      set(yol, v) { return db.ref(yol).set(v); },
      update(yol, obj) { return db.ref(yol).update(obj); },
      push(yol, v) { const r = db.ref(yol).push(); return r.set(v).then(() => r.key); },
      on(yol, cb) { const r = db.ref(yol); const f = s => cb(s.val()); r.on("value", f); return () => r.off("value", f); },
      girisYap(eposta, sifre) { return firebase.auth().signInWithEmailAndPassword(eposta, sifre).then(() => true); },
      girisVar(cb) { firebase.auth().onAuthStateChanged(u => cb(!!u)); },
      cikis() { firebase.auth().signOut(); }
    };
  }

  let arka;
  try { arka = DENEME ? yerelArka() : firebaseArka(); } catch (e) { console.warn("Firebase açılamadı, deneme moduna geçildi", e); arka = yerelArka(); }

  // ---------- Üst düzey işlemler ----------
  const Canli = {
    deneme: DENEME, oturum: OTURUM, kid,
    // Slayt listesi kısalırsa eski oturumda kayıtlı sıra listeyi aşabilir; son slayta sabitle.
    durumDinle: cb => arka.on(KOK + "/durum", v => { const d = v || { i: 0, s: 0 }, son = window.SLAYTLAR.length - 1; cb(+d.i > son ? { ...d, i: son, s: 0 } : d); }),
    durumYaz: d => arka.update(KOK + "/durum", d),
    cevapYaz: (etk, v) => arka.set(KOK + "/cevaplar/" + etk + "/" + kid, v),
    cevaplarDinle: (etk, cb) => arka.on(KOK + "/cevaplar/" + etk, v => cb(v || {})),
    tumCevaplarDinle: cb => arka.on(KOK + "/cevaplar", v => cb(v || {})),
    panoEkle: (etk, metin) => arka.set(KOK + "/pano/" + etk + "/" + kid, { m: String(metin).slice(0, 120), t: Date.now() }),
    panoDinle: (etk, cb) => arka.on(KOK + "/pano/" + etk, v => cb(v || {})),
    // Onay ve gizleme kayıtları "PIN|1" / "PIN|0" metni olarak cevaplar/_onay_<etk> ve
    // cevaplar/_gizli_<etk> altına yazılır; PIN'i bilen yardımcı öğretmen girişsiz yazabilir.
    onayYaz: (etk, id, v) => arka.set(KOK + "/cevaplar/_onay_" + etk + "/" + id, String(A.ogretmenPin || "") + "|" + (v ? 1 : 0)),
    onayDinle: (etk, cb) => arka.on(KOK + "/cevaplar/_onay_" + etk, v => { const o = {}; Object.entries(v || {}).forEach(([k, x]) => { if (x === String(A.ogretmenPin || "") + "|1") o[k] = true; }); cb(o); }),
    gizleYaz: (etk, kelime, v) => arka.set(KOK + "/cevaplar/_gizli_" + etk + "/" + encodeURIComponent(kelime).replace(/\./g, "%2E"), String(A.ogretmenPin || "") + "|" + (v ? 1 : 0)),
    gizliDinle: (etk, cb) => arka.on(KOK + "/cevaplar/_gizli_" + etk, v => { const o = {}; Object.entries(v || {}).forEach(([k, x]) => { if (x === String(A.ogretmenPin || "") + "|1") o[decodeURIComponent(k)] = true; }); cb(o); }),
    katil: () => arka.set(KOK + "/katilim/" + kid, Date.now()),
    ayril: () => arka.set(KOK + "/katilim/" + kid, null),
    // deneme modunda örnek yanıt üretmek için (yalnızca deneme)
    simCevap: (etk, id, v) => arka.set(KOK + "/cevaplar/" + etk + "/" + id, v),
    simPano: (etk, id, m) => arka.set(KOK + "/pano/" + etk + "/" + id, { m, t: Date.now() }),
    simKatil: id => arka.set(KOK + "/katilim/" + id, Date.now()),
    katilimDinle: cb => arka.on(KOK + "/katilim", v => cb(Object.keys(v || {}).length)),
    sifirla: () => Promise.all(["cevaplar", "pano", "onay", "gizli", "katilim"].map(k => arka.set(KOK + "/" + k, null))).then(() => arka.set(KOK + "/durum", { i: 0, s: 0 })),
    girisYap: (e, s) => arka.girisYap(e, s),
    girisVar: cb => arka.girisVar(cb),
    cikis: () => arka.cikis()
  };

  // ---------- Sonuç hesapları ----------
  const Hesap = {
    sayim(cevaplar) { const say = {}; Object.values(cevaplar).forEach(v => { say[v] = (say[v] || 0) + 1; }); return say; },
    kelimeler(cevaplar, gizli = {}) {
      const say = {};
      Object.values(cevaplar).forEach(v => { const w = temizKelime(v); if (w && !gizli[w]) say[w] = (say[w] || 0) + 1; });
      return Object.entries(say).sort((a, b) => b[1] - a[1]).slice(0, 40);
    },
    olcek(cevaplar, min = 1, max = 10) {
      const dag = {}; for (let i = min; i <= max; i++) dag[i] = 0;
      let top = 0, n = 0;
      Object.values(cevaplar).forEach(v => { v = +v; if (v >= min && v <= max) { dag[v]++; top += v; n++; } });
      return { dag, ort: n ? top / n : 0, n };
    },
    yoklama(cevaplar, soruSay) {
      const r = Array.from({ length: soruSay }, () => [0, 0]);
      Object.values(cevaplar).forEach(v => String(v).split("").forEach((c, i) => { if (i < soruSay && (c === "0" || c === "1")) r[i][+c]++; }));
      return r;
    }
  };

  window.Canli = Canli; window.Hesap = Hesap;
  window.Yardim = { esc, temizKelime, uygunMu };
})();
