// slaytlar.js — slayt listesi (sunum, kumanda ve katılımcı sayfası aynı listeyi kullanır)
// adim: slaytın içinde kaç tık olduğu (0 = tek ekran). etk: katılımcı etkileşimi.
// not: kumandada (eğitmen telefonu) görünen kısa konuşma notu.
// kat: katılımcının telefonunda "Kendim" modunda görünen özet.
window.ASAMALAR = ["Giriş", "Hedef belirleme", "Strateji belirleme", "Keyif ve verimli döngü"];

window.ETK = {
  bulut1: { tur: "bulut", soru: "LGS deyince aklına gelen ilk kelime ne?", ipucu: "Tek kelime yaz" },
  sis: { tur: "olcek", soru: "Hedefin ne kadar net?", min: 1, max: 10, sol: "Sis", sag: "Berrak gökyüzü" },
  boulder: { tur: "oylama", soru: "Senin “Boulder Problemi” hangi ders?", secenekler: ["Türkçe", "Matematik", "Fen Bilimleri", "T.C. İnkılap Tarihi", "Din Kültürü", "İngilizce"] },
  sonuc: { tur: "oylama", soru: "Kazanım Değerlendirme sonucun gelince ilk ne yaparsın?", secenekler: ["Sadece toplam nete bakarım", "Yanlışlarımı konu konu ayırırım", "Moralim bozulur, bir süre bırakırım", "Arkadaşlarımla kıyaslarım"] },
  kedi: {
    tur: "yoklama", soru: "Bu cümle seni küçültür mü, büyütür mü?",
    sorular: ["“Ben zaten yapamam.”", "“Herkes benden iyi.”", "“Paragrafta yavaşım; her gün 3 paragraf çözeceğim.”", "“Bu sınav hayatımı belirleyecek.”"],
    secenekler: ["🐈 Beni küçültür", "🦁 Beni büyütür"], dogru: [0, 0, 1, 0]
  },
  kaygi: { tur: "oylama", soru: "Kaygın en çok ne zaman yükseliyor?", secenekler: ["Ders çalışırken", "Kazanım Değerlendirme sabahı", "Sonuçlar gelince", "Ailemle LGS konuşurken"] },
  adim: { tur: "pano", soru: "Bu hafta başlayacağım tek şey…", ipucu: "Kısa ve somut yaz: ne, ne zaman?" },
  bulut2: { tur: "bulut", soru: "Şimdi: LGS deyince aklına gelen ilk kelime ne?", ipucu: "Tek kelime yaz" },
  yarisma: {
    tur: "yarisma", soru: "Bilgi yarışması", sure: 20,
    sorular: [
      { s: "LGS'ye yaklaşık kaç ay var?", o: ["3 ay", "6 ay", "12 ay", "Daha çok var 😎"], d: 1 },
      { s: "Florence Chadwick sisli denemede kıyıya ne kadar kala bıraktı?", o: ["1–1,5 km", "10 km", "20 km", "Hiç bırakmadı"], d: 0 },
      { s: "Hangisi daha yüksek?", o: ["Burj Halife", "El Capitan", "Eyfel Kulesi", "Üçü eşit"], d: 1 },
      { s: "Honnold'un en çok prova ettiği zor bölümlerden birinin adı?", o: ["Kaya Labirenti", "Zirve Merdiveni", "Boulder Problemi", "Pizza Köşesi 🍕"], d: 2 },
      { s: "Ders çalışırken telefon en iyi nerede durur?", o: ["Masada, ters", "Cebimde, sessizde", "Elimde, ne olur ne olmaz 😅", "Başka odada"], d: 3 },
      { s: "25 + 5 tekniğinde 5 dakika ne içindir?", o: ["Mola", "5 soru daha", "Bildirimlere bakmak 🙈", "Uyumak"], d: 0 },
      { s: "Sınav öncesi kalbin hızlı atıyorsa kendine ne demelisin?", o: ["“Sakin ol!”", "“Heyecanlıyım!”", "“Bittim!”", "“Eve gidelim.”"], d: 1 },
      { s: "Netler bir süre hiç artmıyorsa bu neye denir?", o: ["Felaket", "Şanssızlık", "Ölü nokta (plato)", "Bırakma zamanı"], d: 2 }
    ]
  }
};

window.SLAYTLAR = [
  { id: "kapak", a: 0, adim: 0, b: "LGS'ye Giden Yol", not: "Karekodu okutmaları için 30 sn ver. Katılımcı sayısı ekranda.", kat: "Hoş geldin! Bugün LGS yolculuğunu konuşacağız. Sunumu ekranla birlikte takip edebilir ya da kendi hızında ilerleyebilirsin." },
  { id: "sise", a: 0, adim: 6, oto: [20, 25, 25, 20, 25], b: "Su şişesi", not: "Sahne kendiliğinden ilerler (~2 dk): balonlar → 'Susuzluk geçti mi?' → içer → LGS cümleleri. Okyanus anı (son tık) sende. Erken tıklarsan bir sonraki adıma geçer.", kat: "Bir şişeye 'senden su içeceğim' demek susuzluğu gidermez. 'Çalışacağım' demek de netleri artırmaz. Söylemek ile yapmak arasında okyanuslar yatar." },
  { id: "bulut1", a: 0, adim: 0, b: "LGS deyince…", etk: "bulut1", not: "Kelimeler geldikçe bulut büyür. 1–2 kelimeyi sesli oku, geç.", kat: "LGS deyince aklına gelen ilk kelimeyi yaz." },
  { id: "zorluk", a: 0, adim: 3, b: "Bugün üç adım", not: "Öğrenciler en çok neyde zorlanır? Tık 1–3: her sütun bir adım: Hedef · Strateji · Keyif ve döngü.", kat: "Öğrenciler en çok hedefin belirsizliğinde, zamanı ve odağı yönetmede, kaygı ve motivasyonda zorlanır. Bugün bunları üç adımda konuşacağız." },

  { id: "a1", a: 1, adim: 0, kapak: true, b: "Hedef belirleme", not: "Adım 1 · Hedef belirleme", kat: "Adım 1: Hedef belirleme" },
  { id: "chadwick", a: 1, adim: 4, b: "Florence Chadwick", not: "Manş'ı iki yönde yüzen ilk kadın. 4 Temmuz 1952, Catalina → Kaliforniya (≈34 km). Tık 1: yüzüyor (~15 saat) · 2: sis, kıyıya ~1,5 km kala bırakıyor · 3: 'Kıyıyı görebilseydim…' · 4: iki ay sonra, aynı sis, kıyıyı zihninde tutarak başarıyor + rekor.", kat: "Florence Chadwick sis yüzünden kıyıya çok az kala bıraktı: 'Kıyıyı görebilseydim, başarırdım.' İki ay sonra aynı siste, kıyıyı zihninde tutarak başardı." },
  { id: "sis", a: 1, adim: 0, b: "Sis mi, berrak gökyüzü mü?", etk: "sis", not: "Ortalama yükseldikçe ekrandaki sis açılır.", kat: "Hedefin ne kadar net? 1 = sis, 10 = berrak gökyüzü." },
  { id: "ygn", a: 1, adim: 2, b: "Yüksek · Gerçekçi · Net", not: "Tık 1: örnek net hedefleri yükselir · Tık 2: 'Kıyın bu: lise türü + ders ders net.'", kat: "Hedefin yüksek, gerçekçi ve net olsun: hangi lise türü, her derste kaç net?" },
  { id: "lise", a: 1, adim: 0, b: "Lise türleri", not: "Kısa geç; ayrıntı rehberlik servisinde.", kat: "Fen Lisesi, Sosyal Bilimler Lisesi, Anadolu Lisesi, Anadolu İmam Hatip Lisesi, Mesleki ve Teknik Anadolu Lisesi. Sınavla alan okullar LGS puanıyla, diğerleri adrese dayalı yerleştirmeyle öğrenci alır. Tercih için rehberlik servisine danış." },

  { id: "a2", a: 2, adim: 0, kapak: true, b: "Strateji belirleme", not: "Adım 2 · Strateji belirleme", kat: "Adım 2: Strateji belirleme" },
  { id: "honnold", a: 2, adim: 2, b: "Alex Honnold", not: "Çubuklar kendiliğinden yükselir. Tık 1: tırmanıcı zirveye çıkar · 3 Haziran 2017, ipsiz, ~4 saat · Tık 2: 8 yıllık hayal, yüzlerce saat ipli prova.", kat: "Alex Honnold 2017'de El Capitan'ı (≈900 m, Burj Halife'den yüksek) ipsiz tırmandı. Şansla değil: yıllarca planlı prova." },
  { id: "rota", a: 2, adim: 4, b: "Rota planı", not: "Gerçek El Capitan duvarı. Tık 1: Freeblast >90 (en çok korktuğu yer; 2016'da orada vazgeçti, bileğini burktu) · 2: Monster >10 · 3: Boulder >60 (teknik olarak en zor) · 4: Enduro >40. Mesaj: en çok prova hem en zor hem en korkutan yere.", kat: "Honnold rotayı parçalara böldü. En çok korktuğu Freeblast'ı 90'dan, teknik olarak en zor Boulder Problemi'ni 60'tan fazla prova etti." },
  { id: "boulder", a: 2, adim: 0, b: "Senin Boulder'ın", etk: "boulder", not: "'Hangisi en çok çıkıyorsa haftalık planda en çok blok ona.'", kat: "Senin en zor dersin hangisi? Haftalık planda en çok zamanı ona ayır." },
  { id: "odak", a: 2, adim: 0, b: "Telefon başka odada", not: "Tek ekran, tık yok. Telefon mutlaka başka odada (Ward ve ark., 2017). Kırmızı daire: “YouTube'dan konu izliyorum!” bahanesi üzerine konuş. Ardından 25+5, 5 dakika kuralı, yanlış defteri.", kat: "Telefon mutlaka başka odada olsun; “YouTube'dan konu izliyorum” bahanesine dikkat. 25 dakika çalış, 5 dakika mola. Başlayamıyorsan 'sadece 5 dakika' de ve başla. Yanlış defteri tut." },
  { id: "hafta", a: 2, adim: 1, b: "Haftalık plan", not: "Tık 1: bloklar dolar. Boulder dersine en çok blok.", kat: "Haftalık planda en zor dersine en çok blok ayır; her gün kısa bir tekrar, hafta sonu bir Kazanım Değerlendirme ve yanlış analizi." },
  { id: "sonuc", a: 2, adim: 1, b: "Sonuç gelince", etk: "sonuc", not: "Oylar gelsin. Tık 1: doğru adım zinciri.", kat: "Sonuç gelince: yanlışlarını konu konu ayır → yanlış defterine yaz → o konudan 20 soru çöz → bir sonraki sonuçta o konuya bak." },
  { id: "sinav", a: 2, adim: 2, b: "Sınav anı", not: "Tık 1: 1. tur · Tık 2: 2. tur. Sözel 50 soru/75 dk, sayısal 40 soru/80 dk.", kat: "Sınavda iki tur: önce bildiklerini çöz, takıldığını işaretle geç; sonra işaretlilere dön. Son dakikalarda kodlamayı kontrol et." },

  { id: "a3", a: 3, adim: 0, kapak: true, b: "Keyif ve verimli döngü", not: "Adım 3 · Keyif ve verimli döngü", kat: "Adım 3: Keyif ve verimli döngü" },
  { id: "kedi", a: 3, adim: 1, b: "Kedi mi, aslan mı?", etk: "kedi", not: "'Kendimize söylediğimiz cümleler bizi küçültür ya da büyütür.' 4 cümleyi oylasınlar. Tık 1: kedi cümleleri aslan cümlesine dönüşür: somut + eylem.", kat: "Kendine söylediğin cümle seni küçültüyorsa onu somut ve eylemli bir cümleye çevir: 'Ben zaten yapamam' değil, 'Bu konuda eksiğim var; bu hafta o konudan 40 soru çözeceğim.'" },
  { id: "kaygi", a: 3, adim: 0, b: "Kaygı nerede?", etk: "kaygi", not: "Öğrencilerin en çok zorlandığı konu sınav kaygısı. 'Bakalım en çok ne zaman?'", kat: "Kaygın en çok ne zaman yükseliyor?" },
  { id: "tersu", a: 3, adim: 3, b: "Sınav kaygısı diye bir şey yoktur", not: "Ters U eğrisi. Tık 1: az kaygı · 2: orta (en iyi) · 3: çok kaygı. 'Amaç sıfırlamak değil, ortaya çekmek.'", kat: "Biraz kaygı seni harekete geçirir; çok kaygı dondurur. Amaç kaygıyı sıfırlamak değil, ortaya çekmek." },
  { id: "heyecan", a: 3, adim: 2, b: "Heyecanlıyım", not: "Kalp atışı. Tık 1: 'Sakin ol' işe yaramaz · Tık 2: 'Heyecanlıyım' de (Brooks, 2014).", kat: "Kalbin hızlı atıyorsa vücudun hazırlanıyor. Kendine 'Sakin ol' değil, 'Heyecanlıyım' de." },
  { id: "nefes", a: 3, adim: 1, b: "Bir dakika nefes", not: "Tık 1 ile daire başlar. Salonla birlikte 4 tur: 4 al · 4 tut · 6 ver.", kat: "4 sayarak al, 4 tut, 6 sayarak ver. Dört tur. Sınav sabahı ve takıldığın soruda tekrar et.", nefes: true },
  { id: "vazgecme", a: 3, adim: 0, b: "Asla vazgeçme", not: "Resim üzerine konuş: kurbağa yutulmak üzereyken bile pes etmiyor.", kat: "Asla vazgeçme: en zor anda bile tutunmaya devam et." },
  { id: "plato", a: 3, adim: 3, b: "Ölü noktalar", not: "Tık 1: plato · 2: düşüş · 3: sıçrama. 'Netler düz çizgide artmaz. Bırakma.'", kat: "Netler bir süre artmayabilir, hatta düşebilir. Bu normaldir; bırakmazsan sıçrama gelir." },
  { id: "aile", a: 3, adim: 0, b: "Ailenle konuş", not: "Kısa geç.", kat: "Hedefini ailene sen anlat; kıyas değil destek iste; haftalık planına birlikte bakın." },
  { id: "dongu", a: 3, adim: 4, b: "Ders çalışmak bir eğlence hâline gelebilir mi?", not: "Tık 1–4: Sev → Çalış → Netlerde gör → Azim.", kat: "Sev → Çalış → Netlerde gör → Azim. Döngü döndükçe güçlenir." },
  { id: "tekadim", a: 3, adim: 0, b: "Tek adım", etk: "adim", not: "Kumandadan uygun olanları onayla; onaylananlar ekrana düşer.", kat: "Bu hafta başlayacağın tek şeyi yaz." },
  { id: "bulut2", a: 3, adim: 1, b: "Şimdi LGS deyince…", etk: "bulut2", not: "Tık 1: başlangıç bulutu ile yan yana.", kat: "Şimdi LGS deyince aklına gelen ilk kelime ne?" },
  { id: "yarisma", a: 3, adim: 17, b: "Bilgi yarışması", etk: "yarisma", not: "Tık 0: takma adlarını yazsınlar. Her soru 2 tık: soru açılır (20 sn) → cevap ve sıralama. Son tık: kürsü.", kat: "8 soruluk bilgi yarışması! Takma adını yaz, soru gelince en hızlı doğru cevabı ver." },
  { id: "tesekkur", a: 3, adim: 0, b: "Teşekkürler", not: "Kapanış.", kat: "Teşekkürler! Bu sayfa telefonunda kalabilir; nefes egzersizine ve notlara istediğin zaman dönebilirsin." }
];
