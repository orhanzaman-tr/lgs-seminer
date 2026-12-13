// muzik.js — yarışma için özgün müzik (Web Audio ile tarayıcıda üretilir; dosya yok, telif yok)
window.Muzik = (function () {
  let ctx = null, ana = null, dongu = null, acik = true, adimNo = 0, sonraki = 0, mod = null;
  const BPM = 132, S16 = 60 / BPM / 4;
  const hazir = () => {
    if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false; ctx = new AC(); ana = ctx.createGain(); ana.gain.value = acik ? .55 : 0; ana.connect(ctx.destination); }
    if (ctx.state === "suspended") ctx.resume();
    return true;
  };
  const nota = (f, t, sure, tip = "square", ses = .12, hedef = ana) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tip; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(ses, t + .01); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    o.connect(g); g.connect(hedef); o.start(t); o.stop(t + sure + .02);
  };
  let gurultu = null;
  const tss = (t, ses = .05, sure = .04) => {
    if (!gurultu) { gurultu = ctx.createBuffer(1, ctx.sampleRate * .2, ctx.sampleRate); const d = gurultu.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = gurultu; f.type = "highpass"; f.frequency.value = 7000;
    g.gain.setValueAtTime(ses, t); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    s.connect(f); f.connect(g); g.connect(ana); s.start(t); s.stop(t + sure + .01);
  };
  const vurus = (t) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + .12); g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + .16); o.connect(g); g.connect(ana); o.start(t); o.stop(t + .18); };
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  // Do majör, oyunlu bir döngü: C – Am – F – G
  const AKOR = [[48, 60, 64, 67, 72], [45, 57, 60, 64, 69], [41, 53, 57, 60, 65], [43, 55, 59, 62, 67]];
  const ARP = [1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 4, 2, 3, 1, 2];
  const MELODI = [72, null, 76, null, 79, 76, null, 74, 72, null, 69, 72, null, 74, 76, null];
  function zamanla() {
    while (sonraki < ctx.currentTime + .15) {
      const t = sonraki, a = adimNo % 16, bar = Math.floor(adimNo / 16) % 4, ak = AKOR[bar];
      if (a % 4 === 0) vurus(t);
      if (a % 2 === 1) tss(t, .04);
      if (a % 4 === 2) tss(t, .06, .09);
      if (a % 8 === 0 || a % 8 === 3 || a % 8 === 6) nota(hz(ak[0]), t, S16 * 1.8, "triangle", .22);
      nota(hz(ak[ARP[a]] + 12), t, S16 * .9, "square", .035);
      const m = MELODI[a]; if (bar % 2 === 1 && m) nota(hz(m + (bar === 3 ? 2 : 0)), t, S16 * 1.6, "square", .05);
      adimNo++; sonraki += S16;
    }
  }
  function dur() { if (dongu) { clearInterval(dongu); dongu = null; } mod = null; }
  function soru() { if (!hazir()) return; dur(); mod = "soru"; adimNo = 0; sonraki = ctx.currentTime + .05; dongu = setInterval(zamanla, 30); }
  function tik(son) { if (!hazir() || !acik) return; nota(son ? 1320 : 880, ctx.currentTime, .09, "square", .08); }
  function cevap() { if (!hazir()) return; dur(); const t = ctx.currentTime + .02;[72, 76, 79, 84].forEach((m, i) => nota(hz(m), t + i * .09, .35, "square", .07)); nota(hz(48), t, .6, "triangle", .25); }
  function sureBitti() { if (!hazir()) return; dur(); const t = ctx.currentTime + .02; nota(hz(67), t, .2, "square", .07); nota(hz(60), t + .18, .45, "square", .07); }
  function kursu() {
    if (!hazir()) return; dur(); const t = ctx.currentTime + .05;
    const F = [[67, 0, .18], [67, .2, .18], [67, .4, .18], [72, .6, .7], [76, 1.4, .25], [72, 1.7, .25], [79, 2.0, 1.2]];
    F.forEach(([m, d, s]) => { nota(hz(m), t + d, s, "square", .08); nota(hz(m - 12), t + d, s, "triangle", .12); });
    [0, .6, 1.4, 2.0].forEach(d => vurus(t + d));
  }
  function sesAc(v) { acik = v === undefined ? !acik : !!v; if (ana) ana.gain.setTargetAtTime(acik ? .55 : 0, ctx.currentTime, .05); return acik; }
  function kilitAc() { hazir(); }
  return { soru, tik, cevap, sureBitti, kursu, dur, sesAc, kilitAc, get acik() { return acik; } };
})();
