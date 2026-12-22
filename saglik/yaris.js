// yaris.js — öğretmen ekranı, kumanda ve telefonun ortak hesabı
(function () {
  const Y = window.YARISMA, N = Y.sorular.length, SON = 2 * N + 1;
  const BAYAT = 2 * 3600 * 1000; // 2 saatten eski oyun bitmiş sayılır
  const anah = (tur, x) => "t" + tur + "_" + x;
  // Adım (s): 0 = katılım · tek sayı = soru açık · çift sayı = cevap · SON = kürsü
  const adim = s => s <= 0 ? { ne: "giris" } : s >= SON ? { ne: "kursu" } : { ne: s % 2 ? "soru" : "cevap", q: Math.ceil(s / 2) - 1 };
  const coz = v => { const m = /^([0-3]):(\d{1,6})$/.exec(String(v ?? "")); return m ? { i: +m[1], ms: Math.min(+m[2], Y.sure * 1000) } : null; };
  const puan = (v, q) => { const r = coz(v); return r && r.i === Y.sorular[q].d ? Math.round(1000 - 500 * r.ms / (Y.sure * 1000)) : 0; };
  // taze = true: kayıt sayfa açıkken değişti, demek ki oyun şu an oynanıyor (telefonun saati yanlış olsa bile).
  // Eski oyun bulunursa herkes kendiliğinden bir sonraki oyunun katılım ekranına geçer.
  const oku = (d, taze) => {
    d = d || {}; const t = +d.t || 0, bayat = !taze && t > 0 && Date.now() - t > BAYAT, tur = Math.max(1, Math.floor(+d.tur || 1));
    return { s: bayat ? 0 : Math.max(0, Math.min(SON, Math.floor(+d.s || 0))), tur: tur + (bayat ? 1 : 0), t, gizli: bayat ? {} : d.gizli || {}, qr: !bayat && !!d.qr, muz: d.muz, bayat };
  };
  // Dinleyici: ilk kayıttan sonra t değişirse kayıt tazedir.
  const okuyucu = () => { let ilkT = null, taze = false; return ham => { const t = +(ham || {}).t || 0; if (ilkT === null) ilkT = t; else if (t !== ilkT) taze = true; return oku(ham, taze); }; };
  const adlar = (tum, D) => { const o = {}; Object.entries(tum[anah(D.tur, "ad")] || {}).forEach(([k, v]) => { const a = String(v).trim().slice(0, 16); if (a && !D.gizli[k] && window.Yardim.uygunMu(a)) o[k] = a; }); return o; };
  const cevaplar = (tum, D, q) => tum[anah(D.tur, "q" + (q + 1))] || {};
  // Sıralama: yalnızca takma adını yazanlar (gizlenenler hariç)
  const sirala = (tum, D, kadar) => {
    const ad = adlar(tum, D), p = {}, dg = {};
    Object.keys(ad).forEach(k => { p[k] = 0; dg[k] = 0; });
    for (let q = 0; q < kadar; q++) Object.entries(cevaplar(tum, D, q)).forEach(([k, v]) => { if (k in p) { const x = puan(v, q); p[k] += x; if (x) dg[k]++; } });
    return Object.keys(p).map(k => ({ k, ad: ad[k], v: p[k], dg: dg[k] })).sort((a, b) => b.v - a.v || a.ad.localeCompare(b.ad, "tr"));
  };
  window.Yaris = { N, SON, anah, adim, coz, puan, oku, okuyucu, adlar, cevaplar, sirala, HARF: ["▲", "◆", "●", "■"] };
})();
