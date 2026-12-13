// ================================================================
//  AYARLAR — Firebase kurulumundan sonra yalnızca bu dosyayı düzenleyin.
//  (KURULUM.md'deki adımlar). Anahtarlar "BURAYA" ile başladığı sürece
//  sayfalar "deneme modu"nda çalışır: aynı tarayıcıdaki sekmeler arasında,
//  internet gerekmeden.
// ================================================================
window.AYAR = {
  firebase: {
    apiKey: "AIzaSyDDcqiJ1XogS-WycyUkh_lBVq40cS_WV_k",
    authDomain: "lgs-seminer.firebaseapp.com",
    databaseURL: "https://lgs-seminer-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "lgs-seminer",
    appId: "1:545251138489:web:6df0eeba8ed37fa737f468"
  },
  // Oturum kodu: her seminer için farklı bir ad verirseniz sonuçlar karışmaz.
  // Prova için adresin sonuna ?o=prova ekleyin.
  oturum: "lgs-2026-12-16",
  // Kumandada ve sunum ekranında giriş yapacak eğitmen e-postası
  egitmenEposta: "orhanzaman@gmail.com",
  // Yardımcı öğretmen: öğrenci sayfasının altındaki "Öğretmen girişi" ile PIN girerek
  // pano yazılarını onaylar ve kelime gizler (slaytları yönetemez).
  ogretmenPin: "1299",
  // Kapak ve alt bilgi
  baslik: "LGS'ye Giden Yol",
  okul: "Aydın Şehit Orkun Alparslan Anadolu İmam Hatip Lisesi",
  okulKisa: "Şehit Orkun Alparslan AİHL",
  tarih: "16 Aralık 2026 · Çarşamba · 10.00",
  sunan: "Orhan Bayraktar"
};
