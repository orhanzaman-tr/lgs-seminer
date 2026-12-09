// sunum.js — eğitmen ekranı (projeksiyon)
(function () {
  const A = window.AYAR, S = window.SLAYTLAR, E = window.ETK, { esc, temizKelime } = window.Yardim;
  const $ = id => document.getElementById(id);
  const sahne = $("sahne");
  const bolumler = [...sahne.querySelectorAll(":scope > section.s")];
  const sec = {}; bolumler.forEach(b => sec[b.dataset.id] = b);
  S.forEach(x => { if (!sec[x.id]) console.warn("Slayt bulunamadı:", x.id); });
  const N = S.length;
  const qs = new URLSearchParams(location.search);
  const OTO = qs.get("demo") === "oto" || !!A.onizleme;

  // ---------- ölçek ----------
  const olcekle = () => sahne.style.setProperty("--k", Math.min(innerWidth / 1600, innerHeight / 900));
  addEventListener("resize", olcekle); olcekle();

  // ---------- sabit metinler ----------
  $("kOkul").textContent = A.okul;
  $("kTarih").textContent = A.tarih + " · " + A.sunan;
  $("seritSol").innerHTML = "<b>" + esc(A.baslik) + "</b><br>" + esc(A.okulKisa) + " · " + esc(A.tarih.split(" · ")[0]);
  $("sunanYazi").textContent = A.sunan + " · " + A.okulKisa;
  $("cizgi").innerHTML = window.ASAMALAR.map((a, i) => `<div class="d" data-k="${i}"><i></i><span>${i ? i + ". " : ""}${esc(a)}</span></div>`).join("");

  // ---------- karekod ----------
  const katUrl = (() => { const u = new URL(A.katilimciSayfa || "index.html", location.href); if (qs.get("o")) u.searchParams.set("o", qs.get("o")); if (qs.has("deneme")) u.searchParams.set("deneme", ""); return u.href; })();
  const qrYap = (el, boyut) => {
    if (!el) return;
    el.innerHTML = "";
    if (typeof QRCode === "undefined") { el.innerHTML = '<div style="font-size:12px;word-break:break-all">' + esc(katUrl) + "</div>"; return; }
    new QRCode(el, { text: katUrl, width: boyut, height: boyut, colorDark: "#0E2551", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.M });
  };
  qrYap($("qrKapak"), 600); qrYap($("qrBuyuk"), 800);
  document.querySelectorAll(".mini .qr").forEach(el => qrYap(el, 300));
  $("urlKapak").textContent = katUrl.replace(/^https?:\/\//, "");
  $("urlBuyuk").textContent = katUrl.replace(/^https?:\/\//, "");

  // ---------- aşama kapakları ----------
  document.querySelectorAll(".asamaK").forEach(b => {
    const n = +b.dataset.asama;
    const yol = [1, 2, 3, 4, 5].map(k => `<div class="${k < n ? "bitti" : k === n ? "simdi" : ""}"><b>${k < n ? "✓" : k}</b>${esc(window.ASAMALAR[k])}</div>`).join("");
    b.innerHTML = `<div class="kapakA" style="padding-top:20px"><div><div class="no">${n}</div><div class="sb"><div class="et">Aşama ${n} / 5</div></div><h3>${esc(window.ASAMALAR[n])}</h3><p>${esc(b.dataset.alt)}</p><span class="ank">${esc(b.dataset.ank)}</span></div><div class="yol">${yol}</div></div>`;
  });

  // ---------- anket (sabit veri: 52 form) ----------
  const satir = (ad, n, top) => `<div class="r"><span>${esc(ad)}</span><div class="tr"><div class="f" style="--w:${(n / top * 100).toFixed(1)}%"></div></div><span class="v">%${Math.round(n / 52 * 100)}</span></div>`;
  const q1 = [["Sınav kaygısı / stres", 32], ["Zamanı planlamak", 20], ["Konuları yetiştirmek", 20], ["Sonuçlarım", 15], ["Motivasyonu korumak", 12], ["Aile/çevre beklentisi", 11]];
  const q4 = [["Kaygıyla baş etme", 25], ["Verimli çalışma", 24], ["Lise türleri, tercih", 20], ["Sınav günü ve anı", 19], ["Zaman yönetimi", 16], ["Sonuç analizi", 10]];
  $("an1").innerHTML = q1.map(x => satir(x[0], x[1], 32)).join("");
  $("an3").innerHTML = q4.map(x => satir(x[0], x[1], 32)).join("");
  $("an2").innerHTML = [2, 3, 15, 11, 21].map(v => `<div>${v}<i style="--h:${v / 21 * 100}%"></i></div>`).join("");

  // ---------- ygn net örneği ----------
  const netler = [["Türkçe", 17, 20], ["Matematik", 15, 20], ["Fen Bilimleri", 17, 20], ["İnkılap Tarihi", 9, 10], ["Din Kültürü", 10, 10], ["İngilizce", 8, 10]];
  $("netler").innerHTML = '<div style="font:700 20px Montserrat;color:var(--mut)">Örnek hedef · toplam 76 / 90 net</div>' + netler.map(n => `<div class="r"><span>${n[0]}</span><div class="tr"><div class="f" style="--w:${n[1] / n[2] * 100}%"></div></div><span class="v">${n[1]} / ${n[2]}</span></div>`).join("");

  // ---------- hafta planı ----------
  const RENK = { "Matematik": "#E5534B", "Türkçe": "#13A09F", "Fen": "#0E2551", "İnkılap": "#4A7FB0", "Din": "#7A5DA8", "İngilizce": "#D9912A", "Tekrar": "#8794A6", "Kazanım Değ.": "#2E9E5B", "Yanlış analizi": "#5DB37E", "Dinlen": "#B8C2CF" };
  const GUN = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
  const PLAN = [["Matematik", "Türkçe", "İngilizce"], ["Matematik", "Fen", "Din"], ["Matematik", "Türkçe", "İnkılap"], ["Fen", "Matematik", "İngilizce"], ["Matematik", "Türkçe", "Fen"], ["Matematik", "İnkılap", "Tekrar"], ["Kazanım Değ.", "Yanlış analizi", "Dinlen"]];
  let hh = GUN.map(g => `<div class="gun">${g}</div>`).join("");
  for (let r = 0; r < 3; r++) for (let d = 0; d < 7; d++) { const x = PLAN[d][r]; hh += `<div class="blk" style="background:${RENK[x]};transition-delay:${(d * 3 + r) * 70}ms">${esc(x)}</div>`; }
  $("haftaIz").innerHTML = hh;
  $("lej").innerHTML = '<span><i style="background:#E5534B"></i>Boulder dersi: 6 blok</span><span>Her gün kısa tekrar · Pazar: Kazanım Değerlendirme + yanlış analizi</span>';

  // ---------- rota ----------
  const ROTA = [
    { ad: "Freeblast plakaları", n: 90, ac: "Kaygan granit; onu en çok korkutan bölüm", f: .1 },
    { ad: "Monster Offwidth", n: 10, ac: "Vücudunu çatlağa sıkıştırarak", f: .42 },
    { ad: "Boulder Problemi", n: 60, ac: "Teknik olarak en zor bölüm: “karate tekmesi”", f: .68, zor: 1 },
    { ad: "Enduro Köşesi", n: 40, ac: "En yüksekte, en yorgunken", f: .9 }
  ];
  {
    const yol = $("rotaYol"), L = yol.getTotalLength();
    $("rnoklar").innerHTML = ROTA.map((r, i) => { const p = yol.getPointAtLength(L * r.f); return `<g class="rnok" data-k="${i + 1}"><circle class="${r.zor ? "nb" : ""}" cx="${p.x}" cy="${p.y}" r="16" fill="${r.zor ? "#E5534B" : "#0E2551"}" stroke="#fff" stroke-width="4"/><text x="${p.x}" y="${p.y + 6}" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="16" fill="#fff">${i + 1}</text></g>`; }).join("");
    $("rkartlar").innerHTML = ROTA.map((r, i) => ({ r, i })).reverse().map(({ r, i }, j) => `<div class="rkart ${r.zor ? "zor" : ""}" data-a="${i + 1}" style="top:${j * 98}px"><div class="sy" data-hedef="${r.n}">0</div><div><b>${i + 1}. ${esc(r.ad)}</b><span>${esc(r.ac)} · ipli prova</span></div></div>`).join("");
  }

  // ---------- plato ----------
  const PV = [38, 52, 52, 60, 56, 74], PX = PV.map((v, i) => 170 + i * 226), PY = PV.map(v => 460 - (v - 30) * 8);
  $("pEks").innerHTML = PV.map((v, i) => `<text x="${PX[i]}" y="495" text-anchor="middle" font-family="Inter" font-size="20" fill="#5B6B82">${i + 1}. KD</text>`).join("");
  const pc = $("pCizgi"); pc.setAttribute("points", PV.map((v, i) => PX[i] + "," + PY[i]).join(" "));
  $("pNok").innerHTML = PV.map((v, i) => `<g class="pn" data-i="${i}" style="opacity:0;transition:opacity .6s"><circle cx="${PX[i]}" cy="${PY[i]}" r="12" fill="#fff" stroke="#0E2551" stroke-width="5"/><text x="${PX[i]}" y="${PY[i] - 24}" text-anchor="middle" font-family="Montserrat" font-weight="700" font-size="22" fill="#0E2551">${v}</text></g>`).join("");
  const pUz = []; { let t = 0; pUz.push(0); for (let i = 1; i < PV.length; i++) { t += Math.hypot(PX[i] - PX[i - 1], PY[i] - PY[i - 1]); pUz.push(t); } }
  const pTop = pUz[pUz.length - 1];
  pc.style.strokeDasharray = pTop; pc.style.strokeDashoffset = pTop;
  const petk = [...document.querySelectorAll(".petk")];
  petk[0].setAttribute("x", (PX[1] + PX[2]) / 2); petk[0].setAttribute("y", PY[1] - 50);
  petk[1].setAttribute("x", PX[4]); petk[1].setAttribute("y", PY[4] + 70);
  petk[2].setAttribute("x", PX[5] - 20); petk[2].setAttribute("y", PY[5] - 50);

  // ---------- sınav ızgarası ----------
  $("izgara").innerHTML = Array.from({ length: 20 }, (_, i) => `<div data-i="${i}"><small>${i + 1}</small></div>`).join("");
  const SORU_ISARET = [3, 7, 11, 14, 18], IKINCI_OK = [3, 11, 18];

  // ---------- ters U ----------
  const egri = $("egri"), eL = egri.getTotalLength();
  const egriNokta = x => { let en = null, fark = 1e9; for (let l = 0; l <= eL; l += 4) { const p = egri.getPointAtLength(l); const f = Math.abs(p.x - x); if (f < fark) { fark = f; en = p; } } return en; };
  const TOP_X = [100, 275, 680, 1135].map(egriNokta);
  egri.style.strokeDasharray = eL;

  // ================= SAHNE KANCALARI =================
  let zamanlar = [];
  const zaman = (f, ms) => zamanlar.push(setTimeout(f, ms));
  const zamanTemizle = () => { zamanlar.forEach(clearTimeout); zamanlar = []; };
  const say = (el, hedef, sure = 1400, on = "") => { const t0 = performance.now(); const adim = t => { const k = Math.min(1, (t - t0) / sure); el.textContent = on + Math.round(hedef * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(adim); }; requestAnimationFrame(adim); };

  const K = {
    sise(b, s) {
      b.classList.toggle("sor", s === 3); b.classList.toggle("ac", s === 4); b.classList.toggle("ic", s === 4); b.classList.toggle("okya", s >= 6);
      const lgs = s >= 5;
      $("b1").textContent = lgs ? "Çalışacağım…" : "Senden su içeceğim.";
      $("b2").textContent = lgs ? "Yarın başlayacağım…" : "Gerçekten çok içeceğim!";
      $("b3").textContent = lgs ? "Bu hafta çok soru çözeceğim…" : "Yarın da içeceğim!";
      $("b1").classList.toggle("on", [1, 2, 3, 5, 6].includes(s));
      $("b2").classList.toggle("on", [2, 3, 5, 6].includes(s));
      $("b3").classList.toggle("on", [2, 3, 5, 6].includes(s));
      const f = $("susF");
      if (s < 4) { $("susLb").textContent = "Susuzluk"; f.style.width = "100%"; f.style.background = "var(--bad)"; $("susYz").textContent = "%100"; $("susNt").textContent = s >= 1 ? "Hâlâ %100. Söylemek yetmedi." : ""; }
      else if (s === 4) { $("susLb").textContent = "Susuzluk"; f.style.width = "0%"; f.style.background = "var(--ok)"; $("susYz").textContent = "%0"; $("susNt").textContent = "İçince geçti ✓"; }
      else { $("susLb").textContent = "Netlerim"; f.style.width = "34%"; f.style.background = "var(--amb)"; $("susYz").textContent = "değişmedi"; $("susNt").textContent = "“Çalışacağım” demek netleri artırmaz."; }
    },
    tersu(b, s, girdi) {
      if (girdi) { egri.style.transition = "none"; egri.style.strokeDashoffset = eL; egri.getBoundingClientRect(); egri.style.transition = "stroke-dashoffset 2.2s ease"; egri.style.strokeDashoffset = 0; }
      const p = TOP_X[s]; $("top").style.transform = `translate(${p.x}px,${p.y}px)`;
    },
    kedi(b, s) { b.classList.toggle("don", s >= 1); const y = b.querySelector(".yok"); if (y) y.classList.toggle("goster", s >= 2); },
    heyecan(b, s) { $("sakin").classList.toggle("on", s >= 1); },
    nefes(b, s, girdi) { if (s >= 1 && !nefesCalisiyor) nefesBaslat(); if (s === 0) nefesDur(); },
    chadwick(b, s, girdi, once) {
      const y = $("yuzucu");
      const konum = (x, sure) => { y.style.transition = sure ? `transform ${sure}s linear` : "none"; y.style.transform = `translate(${x}px,290px)`; };
      b.classList.toggle("sisli", s >= 1); b.classList.toggle("zihin", s >= 4);
      $("saat").style.opacity = (s >= 1 && s < 4) ? 1 : 0;
      $("alinti").classList.toggle("on", s === 3);
      $("kalan").classList.toggle("on", s === 2 || s === 3);
      if (s === 0) konum(270, 0);
      else if (s === 1) { if (once === 0) { konum(270, 0); y.getBoundingClientRect(); konum(1135, 6); } else konum(1135, 0); }
      else if (s < 4) konum(1135, 0);
      else { konum(270, 0); y.getBoundingClientRect(); zaman(() => konum(1262, 6), 80); }
    },
    honnold(b, s) { b.classList.toggle("tirman", s >= 1); },
    rota(b, s, girdi, once) {
      b.querySelectorAll(".rnok").forEach(g => g.classList.toggle("on", +g.dataset.k <= s));
      b.querySelectorAll(".rkart").forEach(k => { const a = +k.dataset.a; const sy = k.querySelector(".sy"); if (a === s && once < s) say(sy, +sy.dataset.hedef, 1300, ">"); else if (a <= s) sy.textContent = ">" + sy.dataset.hedef; else sy.textContent = "0"; });
    },
    odak(b, s) {
      b.classList.toggle("cik", s >= 2);
      $("odakNot").textContent = s === 0 ? "Masanda kitabın ve telefonun var." : s === 1 ? "Telefon masada (ekranı ters olsa bile)" : "Telefon başka odada";
      $("dktF").style.height = s === 0 ? "0%" : s === 1 ? "55%" : "100%";
      $("dktY").textContent = s === 0 ? "–" : s === 1 ? "daha az" : "daha fazla";
    },
    hafta(b, s) { $("haftaIz").classList.toggle("on", s >= 1); },
    ygn(b, s) { $("netler").classList.toggle("on", s >= 1); },
    gayret(b, s, girdi) {
      const k = $("karinca");
      if (girdi) {
        k.querySelectorAll(".karinca").forEach(x => x.remove());
        for (let i = 0; i < 8; i++) { const a = document.createElement("div"); a.className = "karinca"; a.textContent = "🐜"; a.style.left = (20 + (i % 4) * 36) + "px"; a.style.bottom = (252 + Math.floor(i / 4) * 34) + "px"; k.appendChild(a); }
        const ks = [...k.querySelectorAll(".karinca")];
        ks.forEach((a, i) => zaman(() => { a.style.left = (196 + i * 38) + "px"; a.style.bottom = "212px"; }, 500 + i * 420));
      }
      const o = $("ordek");
      if (girdi) o.querySelectorAll(".ordek").forEach(x => x.remove());
      if (s >= 1 && !o.querySelector(".ordek")) {
        for (let i = 0; i < 4; i++) { const d = document.createElement("div"); d.className = "ordek"; d.textContent = "🐥"; d.style.left = (30 + i * 70) + "px"; d.style.bottom = "0px"; o.appendChild(d); }
        [...o.querySelectorAll(".ordek")].reverse().forEach((d, i) => zaman(() => { d.style.left = (390 + (3 - i) * 66) + "px"; d.style.bottom = "170px"; }, 700 + i * 800));
      }
      if (s === 0) o.querySelectorAll(".ordek").forEach(x => x.remove());
    },
    plato(b, s) {
      const k = [1, 2, 4, 5][s];
      pc.style.strokeDashoffset = pTop - pUz[k];
      b.querySelectorAll(".pn").forEach(g => g.style.opacity = +g.dataset.i <= k ? 1 : 0);
      petk.forEach(t => t.classList.toggle("on", +t.dataset.k <= s));
    },
    sinav(b, s, girdi, once) {
      const hucre = [...$("izgara").children];
      const yaz = (h, d) => { h.className = d === "ok" ? "ok" : d === "?" ? "soru" : d === "–" ? "bosb" : ""; h.innerHTML = `<small>${+h.dataset.i + 1}</small>${d === "ok" ? "✓" : d || ""}`; };
      const tur1 = i => SORU_ISARET.includes(i) ? "?" : "ok";
      const tur2 = i => SORU_ISARET.includes(i) ? (IKINCI_OK.includes(i) ? "ok" : "–") : "ok";
      const ty = $("turYazi");
      if (s === 0) { hucre.forEach(h => yaz(h, "")); ty.innerHTML = "<b>1. tur</b><span>Bildiğini çöz, takıldığını işaretle ve geç.</span>"; }
      if (s === 1) { ty.innerHTML = "<b>1. tur</b><span>Bildiğini çöz, takıldığını işaretle ve geç.</span>"; hucre.forEach((h, i) => { if (once === 0) { yaz(h, ""); zaman(() => yaz(h, tur1(i)), 150 + i * 140); } else yaz(h, tur1(i)); }); }
      if (s === 2) { ty.innerHTML = "<b>2. tur</b><span>İşaretlilere dön. LGS'de 3 yanlış 1 doğruyu götürür; emin değilsen boş bırakmak da bir seçenek.</span>"; hucre.forEach((h, i) => { if (SORU_ISARET.includes(i)) zaman(() => yaz(h, tur2(i)), 300 + SORU_ISARET.indexOf(i) * 450); else yaz(h, "ok"); }); }
    },
    polyglot(b, s, girdi) { if (girdi) b.querySelectorAll(".sy[data-hedef]").forEach((el, i) => zaman(() => say(el, +el.dataset.hedef, 1800), 300 + i * 400)); },
    dongu(b, s) { b.querySelectorAll(".dn,.dok").forEach(g => g.classList.toggle("on", +g.dataset.k <= s)); b.classList.toggle("tam", s >= 4); },
    bulut2(b, s) { const ik = $("ikiBulut"); ik.style.gridTemplateColumns = s >= 1 ? "1fr 1fr" : "1fr"; ik.firstElementChild.style.display = s >= 1 ? "" : "none"; ik.style.gap = s >= 1 ? "30px" : "0"; setTimeout(hepsiniCiz, 80); }
  };

  // nefes döngüsü
  let nefesCalisiyor = false, nefesZ = [];
  const daire = $("daire");
  function nefesDur() { nefesCalisiyor = false; nefesZ.forEach(clearTimeout); nefesZ = []; daire.style.transition = "transform 1s"; daire.style.transform = "scale(1)"; daire.innerHTML = "Hazır mısın?"; $("nefesAlt").textContent = "4 say al · 4 say tut · 6 say ver"; }
  function nefesBaslat() {
    nefesCalisiyor = true; nefesZ.forEach(clearTimeout); nefesZ = [];
    const FAZ = [["Al", 4, 1.55], ["Tut", 4, 1.55], ["Ver", 6, 1]];
    let t = 0;
    for (let tur = 0; tur < 4; tur++) FAZ.forEach(([ad, sn, olc]) => {
      nefesZ.push(setTimeout(() => { daire.style.transition = `transform ${ad === "Tut" ? .2 : sn}s ease-in-out`; daire.style.transform = `scale(${olc})`; $("nefesAlt").textContent = `${tur + 1}. tur / 4`; }, t * 1000));
      for (let k = 0; k < sn; k++) nefesZ.push(setTimeout(() => { daire.innerHTML = `${ad}<small>${sn - k}</small>`; }, (t + k) * 1000));
      t += sn;
    });
    nefesZ.push(setTimeout(() => { daire.style.transform = "scale(1)"; daire.innerHTML = "Harika"; $("nefesAlt").textContent = "Sınav sabahı ve takıldığın soruda tekrar et."; nefesCalisiyor = false; }, t * 1000));
  }

  // ================= GEZİNME =================
  let cur = { i: -1, s: 0 };
  function uygula(i, s) {
    i = Math.max(0, Math.min(N - 1, i)); const m = S[i]; s = Math.max(0, Math.min(m.adim, s));
    const girdi = i !== cur.i, once = girdi ? -1 : cur.s;
    if (girdi && cur.i >= 0) { const eski = S[cur.i]; if (eski.id === "nefes") nefesDur(); zamanTemizle(); sec[eski.id] && sec[eski.id].classList.remove("akt"); }
    const b = sec[m.id];
    if (b) {
      b.classList.add("akt");
      b.querySelectorAll("[data-a]").forEach(e => e.classList.toggle("on", +e.dataset.a <= s));
      if (K[m.id]) K[m.id](b, s, girdi, girdi ? 0 : once);
    }
    cur = { i, s };
    $("sayfaNo").textContent = (i + 1) + " / " + N;
    document.querySelectorAll("#cizgi .d").forEach(d => { const k = +d.dataset.k; d.className = "d " + (k < m.a ? "gecti" : k === m.a ? "simdi" : ""); });
    otoSim();
  }
  let yazabilir = Canli.deneme;
  function git(i, s) { uygula(i, s); if (yazabilir) Canli.durumYaz({ i: cur.i, s: cur.s, t: Date.now() }); }
  const ileri = () => { const m = S[cur.i]; if (cur.s < m.adim) git(cur.i, cur.s + 1); else if (cur.i < N - 1) git(cur.i + 1, 0); };
  const geri = () => { if (cur.s > 0) git(cur.i, cur.s - 1); else if (cur.i > 0) git(cur.i - 1, S[cur.i - 1].adim); };

  addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT") return;
    const k = e.key;
    if (["ArrowRight", "PageDown", " ", "Enter", "ArrowDown"].includes(k)) { e.preventDefault(); ileri(); }
    else if (["ArrowLeft", "PageUp", "ArrowUp", "Backspace"].includes(k)) { e.preventDefault(); geri(); }
    else if (k === "Home") git(0, 0);
    else if (k === "q" || k === "Q") $("buyukQR").classList.toggle("on");
    else if (k === "f" || k === "F") { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); else document.exitFullscreen(); }
    else if ((k === "d" || k === "D") && Canli.deneme) simule(8);
    else if (k === "g" || k === "G") $("giris").classList.toggle("on");
    else if (k === "h" || k === "H") $("durumYazi").hidden = !$("durumYazi").hidden;
  });
  sahne.addEventListener("click", e => { if (e.target.closest("#giris")) return; const r = sahne.getBoundingClientRect(); (e.clientX - r.left) < r.width * .2 ? geri() : ileri(); });
  $("buyukQR").addEventListener("click", () => $("buyukQR").classList.remove("on"));

  // ================= CANLI SONUÇLAR =================
  let tum = {}, gizli = { bulut1: {}, bulut2: {} }, pano = {}, onay = {};
  const sayYaz = (etk, n) => document.querySelectorAll(`[data-say="${etk}"]`).forEach(el => el.textContent = n);

  function oylamaCiz(el, etk, c) {
    const d = E[etk], say = Hesap.sayim(c), top = Object.keys(c).length || 0;
    if (!el.children.length) el.innerHTML = d.secenekler.map((s, i) => `<div class="r"><span>${esc(s)}</span><div class="tr"><div class="f"></div></div><span class="v">%0<small>0 kişi</small></span></div>`).join("");
    [...el.children].forEach((r, i) => { const n = say[i] || 0, p = top ? n / top * 100 : 0; r.querySelector(".f").style.width = p.toFixed(1) + "%"; r.querySelector(".v").innerHTML = `%${Math.round(p)}<small>${n} kişi</small>`; });
  }
  function bulutCiz(el, etk, c) {
    const liste = Hesap.kelimeler(c, gizli[etk] || {}), kucuk = !!el.dataset.kucuk;
    if (!el._m) el._m = new Map();
    if (!liste.length) { if (!el.querySelector(".bos")) el.innerHTML = '<div class="bos">Kelimeler burada belirecek…</div>'; el._m.clear(); return; }
    el.querySelector(".bos") && el.querySelector(".bos").remove();
    const mx = liste[0][1], aktif = new Set();
    liste.forEach(([w, n]) => {
      aktif.add(w);
      let sp = el._m.get(w); if (!sp) { sp = document.createElement("span"); sp.textContent = w; el.appendChild(sp); el._m.set(w, sp); }
      const min = kucuk ? 18 : 26, max = kucuk ? 54 : Math.max(48, Math.min(110, (el.clientWidth || 1400) / 9));
      sp.style.fontSize = (min + (max - min) * Math.sqrt(n / mx)) + "px";
      sp.title = n;
    });
    [...el._m.keys()].forEach(w => { if (!aktif.has(w)) { el._m.get(w).remove(); el._m.delete(w); } });
  }
  function olcekCiz(el, etk, c) {
    const d = E[etk], r = Hesap.olcek(c, d.min, d.max), mx = Math.max(1, ...Object.values(r.dag));
    if (!el.children.length) el.innerHTML = Object.keys(r.dag).map(k => `<div><em>0</em><i></i>${k}</div>`).join("");
    [...el.children].forEach((x, j) => { const v = r.dag[d.min + j]; x.querySelector("i").style.height = (v / mx * 100) + "%"; x.querySelector("em").textContent = v; });
    $("sisOrt").textContent = r.n ? r.ort.toLocaleString("tr", { maximumFractionDigits: 1, minimumFractionDigits: 1 }) : "–";
    $("sisKatman").style.opacity = r.n ? (0.97 - (r.ort - 1) / 9 * 0.9).toFixed(2) : 0.97;
  }
  function yoklamaCiz(el, etk, c) {
    const d = E[etk], r = Hesap.yoklama(c, d.sorular.length);
    if (!el.children.length) el.innerHTML = d.sorular.map((q, i) => `<div class="soruS">${i + 1}. ${esc(q)}</div><div class="ikili">${d.secenekler.map((o, j) => `<div class="bb ${d.dogru[i] === j ? "dogru" : ""}" data-q="${i}" data-o="${j}"><i></i><span><em style="font-style:normal">${esc(o)}</em><b>%0</b></span></div>`).join("")}</div>`).join("");
    el.querySelectorAll(".bb").forEach(bb => { const q = +bb.dataset.q, o = +bb.dataset.o, top = r[q][0] + r[q][1], p = top ? r[q][o] / top * 100 : 0; bb.querySelector("i").style.width = p + "%"; bb.querySelector("b").textContent = "%" + Math.round(p); });
  }
  function panoCiz(el, etk) {
    const p = pano[etk] || {}, o = onay[etk] || {};
    const liste = Object.entries(p).filter(([id]) => o[id]).sort((a, b) => (a[1].t || 0) - (b[1].t || 0));
    if (!el._m) el._m = new Map();
    if (!liste.length && !el._m.size) { el.innerHTML = '<div class="bos" style="width:100%">Onaylanan yazılar burada belirecek…</div>'; return; }
    el.querySelector(".bos") && el.querySelector(".bos").remove();
    const aktif = new Set();
    liste.forEach(([id, v]) => { aktif.add(id); if (!el._m.has(id)) { const dv = document.createElement("div"); dv.textContent = v.m; el.appendChild(dv); el._m.set(id, dv); } });
    [...el._m.keys()].forEach(id => { if (!aktif.has(id)) { el._m.get(id).remove(); el._m.delete(id); } });
  }
  function hepsiniCiz() {
    Object.keys(E).forEach(etk => {
      const c = tum[etk] || {}, d = E[etk];
      sayYaz(etk, d.tur === "pano" ? Object.keys(pano[etk] || {}).length : Object.keys(c).length);
      document.querySelectorAll(`[data-sonuc="${etk}"]`).forEach(el => {
        if (d.tur === "oylama") oylamaCiz(el, etk, c);
        else if (d.tur === "bulut") bulutCiz(el, etk, c);
        else if (d.tur === "olcek") olcekCiz(el, etk, c);
        else if (d.tur === "yoklama") yoklamaCiz(el, etk, c);
        else if (d.tur === "pano") panoCiz(el, etk);
      });
    });
  }
  Canli.tumCevaplarDinle(v => { tum = v; hepsiniCiz(); });
  ["bulut1", "bulut2"].forEach(e => Canli.gizliDinle(e, v => { gizli[e] = v; hepsiniCiz(); }));
  Canli.panoDinle("adim", v => { pano.adim = v; hepsiniCiz(); });
  Canli.onayDinle("adim", v => { onay.adim = v; hepsiniCiz(); });
  Canli.katilimDinle(n => { $("kisiSay").textContent = n; $("kisiKapak").textContent = n; });
  hepsiniCiz();

  // ================= DURUM SENKRONU =================
  let ilkDurum = true;
  Canli.durumDinle(d => {
    const i = +d.i || 0, s = +d.s || 0;
    if (ilkDurum || i !== cur.i || s !== cur.s) uygula(i, s);
    if ("qr" in d) $("buyukQR").classList.toggle("on", !!d.qr);
    ilkDurum = false;
  });
  setTimeout(() => { if (cur.i < 0) uygula(0, 0); }, 1500);

  // ================= GİRİŞ =================
  if (!Canli.deneme) {
    Canli.girisVar(var_ => { yazabilir = var_; $("giris").classList.toggle("on", !var_ && !sessionStorage.getItem("lgs_sadece")); });
    $("gE").value = A.egitmenEposta || "";
    $("gBtn").onclick = () => { $("gHata").textContent = ""; Canli.girisYap($("gE").value.trim(), $("gS").value).then(() => $("giris").classList.remove("on")).catch(e => $("gHata").textContent = "Giriş olmadı: " + (e.code || e.message)); };
    $("gKapat").onclick = () => { sessionStorage.setItem("lgs_sadece", 1); $("giris").classList.remove("on"); };
  }
  $("durumYazi").textContent = Canli.deneme ? `Deneme modu · oturum: ${Canli.oturum} · D: örnek yanıt · Q: büyük karekod · F: tam ekran · H: gizle` : `Canlı · oturum: ${Canli.oturum} · Q: büyük karekod · F: tam ekran · G: giriş · H: gizle`;

  // ================= DENEME: örnek yanıtlar =================
  const KEL = ["stres", "heyecan", "gelecek", "lise", "çalışmak", "kaygı", "hedef", "zor", "sınav", "umut", "test", "korku", "başarı", "netler", "yorgunluk", "fen lisesi", "aile", "zaman", "motivasyon", "puan"];
  const KEL2 = ["hedef", "başarı", "azim", "çalışmak", "umut", "plan", "heyecan", "kıyı", "sevgi", "adım", "başlamak", "inanç", "netler", "gayret"];
  const PANO = ["Telefonu her akşam başka odaya koyacağım", "Matematikten her gün 20 soru", "Yanlış defteri tutmaya başlayacağım", "Her sabah 10 dk paragraf", "Pazar günü yanlış analizi", "25+5 ile çalışacağım", "Ailemle hedefimi konuşacağım", "Kazanım Değerlendirme sonrası konu konu ayıracağım", "Uyumadan önce 4-4-6 nefes"];
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  function tekSim(etk) {
    const d = E[etk], id = "sim" + Math.random().toString(36).slice(2, 9);
    if (d.tur === "bulut") Canli.simCevap(etk, id, rnd(etk === "bulut2" ? KEL2 : KEL));
    else if (d.tur === "oylama") { const w = d.secenekler.map((_, i) => 1 + (i * 7 + etk.length) % 5); let r = Math.random() * w.reduce((a, b) => a + b), k = 0; while (r > w[k]) { r -= w[k]; k++; } Canli.simCevap(etk, id, k); }
    else if (d.tur === "olcek") Canli.simCevap(etk, id, Math.max(1, Math.min(10, Math.round(6 + (Math.random() - .4) * 6))));
    else if (d.tur === "yoklama") Canli.simCevap(etk, id, d.dogru.map(x => Math.random() < .72 ? x : 1 - x).join(""));
    else if (d.tur === "pano") { Canli.simPano(etk, id, rnd(PANO)); Canli.onayYaz(etk, id, true); }
  }
  function simule(n) { const m = S[cur.i]; if (!m || !m.etk) return; for (let k = 0; k < n; k++) tekSim(m.etk); }
  let otoZ = null;
  function otoSim() {
    if (!OTO || !Canli.deneme) return;
    clearInterval(otoZ);
    const m = S[cur.i]; if (!m) return;
    if (m.id === "kapak") { let k = 0; otoZ = setInterval(() => { if (k++ > 54) return clearInterval(otoZ); Canli.simKatil("sim" + k); }, 120); return; }
    if (!m.etk) return;
    const etk = m.etk, hedef = E[etk].tur === "pano" ? 9 : 44;
    otoZ = setInterval(() => { const n = E[etk].tur === "pano" ? Object.keys(pano[etk] || {}).length : Object.keys(tum[etk] || {}).length; if (n >= hedef) return clearInterval(otoZ); tekSim(etk); }, E[etk].tur === "pano" ? 1200 : 260);
  }
})();
