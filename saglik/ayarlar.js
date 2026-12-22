// Yarışmanın kendi ayarları. Firebase bağlantısı ../asim/ayarlar.js dosyasından gelir;
// oturum adı LGS seminerinden ayrıdır, sonuçlar birbirine karışmaz.
window.AYAR = Object.assign({}, window.AYAR, {
  oturum: "saglik-9a",
  baslik: "Sağlık Bilgisi Yarışması",
  tarih: ""
});
window.SINIFLAR = [["saglik-9a", "9A"], ["saglik-9b", "9B"], ["saglik-prova", "Prova"]];
window.SLAYTLAR = [{ id: "yarisma", a: 0, adim: 99, b: "Sağlık Bilgisi Yarışması" }];
window.ETK = {};
