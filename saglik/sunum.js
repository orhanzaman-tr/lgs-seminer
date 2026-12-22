// sunum.js — yarışmanın öğretmen ekranı (projeksiyon)
(function () {
  const A = window.AYAR, Y = window.YARISMA, R = window.Yaris, { esc } = window.Yardim, M = window.Muzik;
  const { N, SON, HARF } = R, $ = id => document.getElementById(id), sahne = $("sahne"), gv = $("gv"), qs = new URLSearchParams(location.search);
  const sinif = (window.SINIFLAR.find(x => x[0] === Canli.oturum) || [0, Canli.oturum])[1];

  const olcekle = () => sahne.style.setProperty("--k", Math.min(innerWidth / 1600, innerHeight / 900));
  addEventListener("resize", olcekle); olcekle();
  $("altB").textContent = A.baslik + " · " + sinif;
  $("altS").textContent = A.okul;

  // ---------- karekod ----------
  const adres = (sayfa, o) => { const u = new URL(sayfa, location.href); if (o && o !== A.oturum) u.searchParams.set("o", o); if (qs.has("deneme")) u.searchParams.set("deneme", ""); return u.href; };
  const katUrl = adres("index.html", Canli.oturum).replace("/index.html", "/");
  const kisa = katUrl.replace(/^https?:\/\//, "");
  const qrYap = (el, b) => { el.innerHTML = ""; if (typeof QRCode === "undefined") return; new QRCode(el, { text: katUrl, width: b, height: b, colorDark: "#0E2551", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.M }); };
  qrYap($("bqrK"), 560); $("bqrU").textContent = kisa;

  let D = { s: 0, tur: 1, gizli: {}, t: 0 }, tum = {}, cizilen = null, saat = null, yazabilir = Canli.deneme, bayat = false;
  const bildir = m => { const b = $("bild"); b.textContent = m; b.classList.add("on"); clearTimeout(bildir.z); bildir.z = setTimeout(() => b.classList.remove("on"), 1900); };

  // ---------- gezinme ----------
  const yaz = o => { if (yazabilir) return Canli.durumYaz(o).catch(e => bildir("Telefonlara gönderilemedi: " + (e.code || e.message))); };
  // Eski bir oyunun üstüne yazarken gizlenen adlar da temizlenir.
  const kayit = () => { const o = { i: 0, s: D.s, tur: D.tur, t: D.t }; if (bayat) { o.gizli = null; o.qr = false; } bayat = false; return o; };
  function git(s) { s = Math.max(0, Math.min(SON, s)); if (s === D.s) return; D.s = s; D.t = Date.now(); ciz(); if (yazabilir) yaz(kayit()); }
  function yeniOyun() { D = { ...D, s: 0, tur: D.tur + 1, gizli: {}, t: Date.now() }; bayat = false; ciz(); yaz({ i: 0, s: 0, tur: D.tur, t: D.t, gizli: null, qr: false }); bildir("Yeni oyun: puanlar sıfırdan"); }
  const ileri = () => git(D.s + 1), geri = () => git(D.s - 1);

  // ---------- çizim ----------
  const ustYaz = a => {
    if (a.q === undefined) { $("ust").innerHTML = ""; return; }
    const k = Y.sorular[a.q].k;
    $("ust").innerHTML = `<span class="cip ${k === "Genel kültür" ? "gk" : k === "Trafik" ? "tr" : ""}">${esc(k)}</span><div class="iz"><i style="width:${(a.q + (a.ne === "cevap" ? 1 : 0)) / N * 100}%"></i></div><span class="no">${a.q + 1} / ${N}</span>`;
  };
  function ciz(sessiz) {
    const a = R.adim(D.s); clearInterval(saat); cizilen = D.tur + ":" + D.s; gv.classList.toggle("sessiz", !!sessiz);
    if (!sessiz) { if (a.ne === "giris") M.dur(); else if (a.ne === "kursu") M.kursu(); else if (a.ne === "soru") M.soru(); else M.cevap(); }
    ustYaz(a);
    if (a.ne === "giris") girisCiz(); else if (a.ne === "soru") soruCiz(a.q); else if (a.ne === "cevap") cevapCiz(a.q); else kursuCiz();
    canli();
  }
  function girisCiz() {
    gv.innerHTML = `<div class="gir"><div><h1>Sağlık Bilgisi <em>Yarışması</em></h1><p class="p">${N} soru, soru başına ${Y.sure} saniye. Karekodu okut, takma adını yaz. Doğru şekle ne kadar hızlı dokunursan o kadar çok puan!</p>
      <div class="sinif"><span>Sınıf:</span>${window.SINIFLAR.map(([o, ad]) => `<a href="${esc(adres("sunum.html", o))}" class="${o === Canli.oturum ? "su" : ""}">${esc(ad)}</a>`).join("")}</div>
      <div class="adB"><span id="kac">0</span> yarışmacı hazır</div><div class="adlar" id="adlar"></div><div class="uyr" id="uyr" hidden>Öğretmen girişi yapılmadı, telefonlar ekranla ilerlemez. Giriş için G tuşuna bas.</div></div>
      <div><div class="qr"><div class="k" id="qrK"></div><b>${Canli.deneme ? "Önizleme" : "Karekodu okut"}</b><span>${Canli.deneme ? "Bu karekod önizlemede telefon bağlamaz." : esc(kisa)}</span></div><div style="text-align:center;margin-top:18px"><button class="dug" id="basla">Başlat ▶</button></div></div></div>`;
    qrYap($("qrK"), 704); $("basla").onclick = ileri;
  }
  const secHtml = (q, say) => { const S = Y.sorular[q], top = say ? Math.max(1, say.reduce((a, b) => a + b, 0)) : 1; return `<div class="sec">${S.o.map((o, j) => `<div class="k${j} ${say && j === S.d ? "d" : ""}"><b>${HARF[j]}</b>${esc(o)}${say ? `<em>${say[j]}</em><i style="width:${say[j] / top * 100}%"></i>` : ""}</div>`).join("")}</div>`; };
  function soruCiz(q) {
    const S = Y.sorular[q];
    gv.innerHTML = `<div class="bas"><div class="sim">${S.e}</div><div class="soru">${esc(S.s)}</div><div class="sure" id="sure">${Y.sure}</div></div>${secHtml(q)}<div class="altS"><span id="cevapSay"></span><span>Telefonunda doğru şekle dokun</span></div>`;
    const t0 = Date.now(); let son = Y.sure;
    saat = setInterval(() => {
      const ms = Y.sure * 1000 - (Date.now() - t0), k = Math.max(0, Math.ceil(ms / 1000)), e = $("sure"); if (!e) return clearInterval(saat);
      e.style.setProperty("--y", Math.max(0, ms / (Y.sure * 1000))); e.textContent = k; e.classList.toggle("az", k <= 5);
      if (k !== son) { son = k; if (k > 0 && k <= 5) M.tik(false); }
      if (ms <= 0) { clearInterval(saat); M.sureBitti(); }
    }, 100);
  }
  function cevapCiz(q) {
    const S = Y.sorular[q], say = [0, 0, 0, 0]; Object.values(R.cevaplar(tum, D, q)).forEach(v => { const r = R.coz(v); if (r) say[r.i]++; });
    const L = R.sirala(tum, D, q + 1).filter(x => x.v).slice(0, 5); // puansızlar listelenmez, kimse sonuncu görünmez
    gv.innerHTML = `<div class="soruK"><span>${S.e}</span>${esc(S.s)}</div><div class="cev"><div>${secHtml(q, say)}<div class="ned"><small>Neden?</small>${esc(S.n)}</div></div><div><div class="ilk">İlk 5</div><div class="lid">${L.map((x, j) => `<div style="animation-delay:${j * .1}s"><b>${j + 1}</b><span>${esc(x.ad)}</span><span>${x.v}</span></div>`).join("") || "<p style='font-size:22px;color:var(--mut)'>Henüz puan alan yok.</p>"}</div></div></div>`;
  }
  function kursuCiz() {
    const L = R.sirala(tum, D, N).filter(x => x.v), h = [330, 410, 260], renk = ["#7F93B2", "#D08A1E", "#B87445"], kalan = L.slice(3, 10);
    gv.innerHTML = `<div class="kurs ${kalan.length ? "" : "tek"}"><div><h2 class="h1b" style="text-align:center">🏆 Kürsü</h2>${L.length ? `<div class="kur">${[1, 0, 2].map((r, j) => { const x = L[r]; return x ? `<div>${esc(x.ad)}<small>${x.v} puan · ${x.dg} doğru</small><i style="height:${h[j]}px;background:${renk[j]};animation-delay:${[.6, 1.4, 0][j]}s">${r + 1}</i></div>` : ""; }).join("")}</div>` : "<p style='font-size:28px;color:var(--mut);text-align:center'>Yarışma bitti. Katıldığınız için teşekkürler!</p>"}</div>
      ${kalan.length ? `<div><div class="ilk" style="margin-top:16px">Sıradakiler</div><div class="lid">${kalan.map((x, j) => `<div style="background:var(--bg);padding:11px 16px;font-size:21px"><b>${j + 4}</b><span>${esc(x.ad)}</span><span>${x.v}</span></div>`).join("")}</div></div>` : ""}</div><button class="dug iki" id="yeni" style="position:absolute;right:0;top:-56px">Yeni oyun</button>`;
    $("yeni").onclick = yeniOyun;
  }
  let sonSay = "";
  function canli() {
    const a = R.adim(D.s), ad = R.adlar(tum, D), kac = Object.keys(ad).length;
    if (a.ne === "giris" && $("adlar")) {
      $("kac").textContent = kac; $("uyr").hidden = yazabilir;
      const im = JSON.stringify(ad); if ($("adlar")._im !== im) { $("adlar")._im = im; $("adlar").innerHTML = Object.entries(ad).slice(-48).map(([k, v]) => `<button data-k="${esc(k)}" title="Ekrandan kaldır">${esc(v)}</button>`).join(""); }
    } else if (a.ne === "soru" && $("cevapSay")) $("cevapSay").innerHTML = `<b>${Object.keys(R.cevaplar(tum, D, a.q)).length}</b> cevap · ${kac} yarışmacı`;
    else if (a.ne === "cevap") { const im = cizilen + JSON.stringify(R.cevaplar(tum, D, a.q)); if (sonSay.startsWith(cizilen + "{") && sonSay !== im) { sonSay = im; ciz(true); } sonSay = im; }
  }

  // ---------- tuşlar ----------
  const sesAc = v => bildir(M.sesAc(v) ? "🔊 Müzik açık" : "🔇 Müzik kapalı");
  addEventListener("pointerdown", () => M.kilitAc());
  addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT" || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key; M.kilitAc();
    if ((k === "Enter" || k === " ") && ["BUTTON", "A"].includes(e.target.tagName)) return;
    if (["ArrowRight", "PageDown", " ", "Enter", "ArrowDown"].includes(k)) { e.preventDefault(); if (!e.repeat) ileri(); }
    else if (["ArrowLeft", "PageUp", "ArrowUp", "Backspace"].includes(k)) { e.preventDefault(); if (!e.repeat) geri(); }
    else if (/^q$/i.test(k)) $("bqr").classList.toggle("on");
    else if (/^f$/i.test(k)) { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); else document.exitFullscreen(); }
    else if (/^m$/i.test(k)) sesAc();
    else if (/^g$/i.test(k) && !Canli.deneme) $("giris").classList.toggle("on");
    else if (/^h$/i.test(k)) $("durumYazi").hidden = !$("durumYazi").hidden;
    else if (/^b$/i.test(k)) document.body.classList.toggle("karart");
    else if (/^d$/i.test(k) && Canli.deneme) ornek(8);
  });
  sahne.addEventListener("click", e => {
    const ad = e.target.closest("#adlar button");
    if (ad) { if (!yazabilir) return bildir("Ad kaldırmak için önce giriş yap (G)"); D.gizli = { ...D.gizli, [ad.dataset.k]: true }; canli(); yaz({ gizli: D.gizli }); return; }
    if (e.target.closest("#bqr")) return $("bqr").classList.remove("on");
    if (e.target.closest("button,a,.qr")) return;
    const r = sahne.getBoundingClientRect(); (e.clientX - r.left) < r.width * .2 ? geri() : ileri();
  });

  // ---------- canlı veri ----------
  Canli.tumCevaplarDinle(v => { tum = v; canli(); ornekCevap(); });
  let ilk = true, uzakT = -1; const oku = R.okuyucu();
  Canli.durumDinle(ham => {
    const d = oku(ham); if (ilk) bayat = d.bayat; else if (!d.bayat) bayat = false;
    // Girişsiz gösterimde yerel ilerleme korunur; uzak kayıt yalnızca açılışta ya da değişince uygulanır.
    if (!ilk && d.t === uzakT && !Canli.deneme) { D.gizli = d.gizli; }
    else D = { s: d.s, tur: d.tur, gizli: d.gizli, t: d.t };
    uzakT = d.t; ilk = false;
    if (cizilen !== D.tur + ":" + D.s) ciz(); else canli();
    if (ham && "qr" in ham) $("bqr").classList.toggle("on", d.qr);
    if (d.muz !== undefined && M.acik !== !!d.muz) sesAc(!!d.muz);
    if (bayat && yazabilir) { D.t = Date.now(); yaz(kayit()); }
  });
  setTimeout(() => { if (cizilen === null) ciz(); }, 1200);

  // ---------- giriş ----------
  if (!Canli.deneme) {
    let once = false; try { once = !!sessionStorage.getItem("saglik_sadece"); } catch (e) {}
    Canli.girisVar(v => {
      yazabilir = v; $("giris").classList.toggle("on", !v && !once); canli();
      if (v && !ilk && (bayat || D.t !== uzakT)) { if (bayat) D.t = Date.now(); yaz(kayit()); }
    });
    $("gE").value = A.egitmenEposta || "";
    const gir = () => { $("gHata").textContent = ""; Canli.girisYap($("gE").value.trim(), $("gS").value).then(() => { $("gS").value = ""; $("giris").classList.remove("on"); }).catch(e => $("gHata").textContent = "Giriş olmadı: " + (e.code || e.message)); };
    $("gBtn").onclick = gir; $("gS").onkeydown = e => { if (e.key === "Enter") gir(); };
    $("gKapat").onclick = () => { once = true; try { sessionStorage.setItem("saglik_sadece", 1); } catch (e) {} $("giris").classList.remove("on"); };
  }
  $("durumYazi").innerHTML = (Canli.deneme ? "Önizleme · D: örnek yarışmacı · " : "") + "→ ileri · ← geri · Q: karekod<br>F: tam ekran · M: müzik" + (Canli.deneme ? "" : " · G: giriş") + " · H: gizle";

  // ---------- önizleme: örnek yarışmacılar (yalnızca ?deneme) ----------
  const TAKMA = ["Kartal", "Zeytin", "Yıldız", "Menderes", "Turbo", "Nar", "Pusula", "İncir", "Bulut", "Roket", "Kestane", "Zıpzıp"], ORN = [];
  function ornek(n) { for (let i = 0; i < n && ORN.length < TAKMA.length; i++) { const id = "ornek" + ORN.length; ORN.push(id); Canli.simCevap(R.anah(D.tur, "ad"), id, TAKMA[ORN.length - 1]); } ornekCevap(); }
  let ornekS = "";
  function ornekCevap() {
    if (!Canli.deneme || !ORN.length) return; const a = R.adim(D.s), an = D.tur + ":" + D.s; if (a.ne !== "soru" || ornekS === an) return; ornekS = an;
    ORN.forEach((id, j) => setTimeout(() => { if (D.tur + ":" + D.s !== an) return; const dogru = Math.random() < .45 + .04 * j, i = dogru ? Y.sorular[a.q].d : Math.floor(Math.random() * 4), ms = 1500 + Math.floor(Math.random() * 6000); Canli.simCevap(R.anah(D.tur, "q" + (a.q + 1)), id, i + ":" + ms); }, 600 + j * 350));
  }
  setInterval(ornekCevap, 400);
})();
