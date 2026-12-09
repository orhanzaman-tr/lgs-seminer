// slaytlar.js — slayt listesi (sunum, kumanda ve katılımcı sayfası aynı listeyi kullanır)
// adim: slaytın içinde kaç tık olduğu (0 = tek ekran). etk: katılımcı etkileşimi.
// not: kumandada (eğitmen telefonu) görünen kısa konuşma notu.
// kat: katılımcının telefonunda "Kendim" modunda görünen özet.
window.ASAMALAR = ["Giriş", "Kaygı", "Hedef", "Strateji", "Gayret", "Sevgi ve azim"];

window.ETK = {
  bulut1: { tur: "bulut", soru: "LGS deyince aklına gelen ilk kelime ne?", ipucu: "Tek kelime yaz" },
  kaygi: { tur: "oylama", soru: "Kaygın en çok ne zaman yükseliyor?", secenekler: ["Ders çalışırken", "Kazanım Değerlendirme sabahı", "Sonuçlar gelince", "Ailemle LGS konuşurken"] },
  kedi: {
    tur: "yoklama", soru: "Bu cümleler rasyonel mi, irrasyonel mi?",
    sorular: ["“Hiçbir şey bilmiyorum.”", "“Matematikte üç konum eksik.”", "“LGS kötü geçerse hayatım biter.”"],
    secenekler: ["Rasyonel", "İrrasyonel"], dogru: [1, 0, 1]
  },
  sis: { tur: "olcek", soru: "Hedefin ne kadar net?", min: 1, max: 10, sol: "Sis", sag: "Berrak gökyüzü" },
  boulder: { tur: "oylama", soru: "Senin “Boulder Problemi” hangi ders?", secenekler: ["Türkçe", "Matematik", "Fen Bilimleri", "T.C. İnkılap Tarihi", "Din Kültürü", "İngilizce"] },
  sonuc: { tur: "oylama", soru: "Kazanım Değerlendirme sonucun gelince ilk ne yaparsın?", secenekler: ["Sadece toplam nete bakarım", "Yanlışlarımı konu konu ayırırım", "Moralim bozulur, bir süre bırakırım", "Arkadaşlarımla kıyaslarım"] },
  adim: { tur: "pano", soru: "Bu hafta başlayacağım tek şey…", ipucu: "Kısa ve somut yaz: ne, ne zaman?" },
  bulut2: { tur: "bulut", soru: "Şimdi: LGS deyince aklına gelen ilk kelime ne?", ipucu: "Tek kelime yaz" }
};

window.SLAYTLAR = [
  { id: "kapak", a: 0, adim: 0, b: "LGS'ye Giden Yol", not: "Karekodu okutmaları için 30 sn ver. Katılımcı sayısı ekranda.", kat: "Hoş geldin! Bugün LGS yolculuğunu konuşacağız. Sunumu ekranla birlikte takip edebilir ya da kendi hızında ilerleyebilirsin." },
  { id: "sise", a: 0, adim: 6, b: "Su şişesi", not: "Öğrenciyi sahneye al. Tık 1: 'Senden su içeceğim' · 2: daha yüksek sesle · 3: 'Susuzluk geçti mi?' · 4: içer · 5: LGS cümleleri · 6: okyanus cümlesi.", kat: "Bir şişeye 'senden su içeceğim' demek susuzluğu gidermez. 'Çalışacağım' demek de netleri artırmaz. Söylemek ile yapmak arasında okyanuslar yatar." },
  { id: "bulut1", a: 0, adim: 0, b: "LGS deyince…", etk: "bulut1", not: "Kelimeler geldikçe bulut büyür. 1–2 kelimeyi sesli oku, geç.", kat: "LGS deyince aklına gelen ilk kelimeyi yaz." },
  { id: "anket", a: 0, adim: 3, b: "Siz konuştunuz", not: "52 arkadaşlarının anketi. Tık 1: en çok zorlayan · 2: kaygı ölçeği · 3: konuşmak istedikleri. 'Bugünkü sunum bunun üzerine kurulu.'", kat: "52 arkadaşın ankette en çok sınav kaygısından (%62), zaman planlamadan ve konu yetiştirmekten söz etti. En çok konuşmak istenenler: kaygıyla baş etme ve verimli çalışma." },

  { id: "a1", a: 1, adim: 0, kapak: true, b: "Kaygı", not: "Aşama 1 · Kaygı (≈10 dk)", kat: "Aşama 1: Kaygı" },
  { id: "kaygi", a: 1, adim: 0, b: "Kaygı nerede?", etk: "kaygi", not: "Oylar gelirken: 'Ankette %62 kaygı dedi. Bakalım en çok ne zaman?'", kat: "Kaygın en çok ne zaman yükseliyor?" },
  { id: "tersu", a: 1, adim: 3, b: "Biraz kaygı iyidir", not: "Ters U eğrisi. Tık 1: az kaygı · 2: orta (en iyi) · 3: çok kaygı. 'Amaç sıfırlamak değil, ortaya çekmek.'", kat: "Biraz kaygı seni harekete geçirir; çok kaygı dondurur. Amaç kaygıyı sıfırlamak değil, ortaya çekmek." },
  { id: "kedi", a: 1, adim: 2, b: "Kedi mi, aslan mı?", etk: "kedi", not: "Önce oylasınlar. Tık 1: gölge aslana dönüşür · Tık 2: doğru cevaplar.", kat: "Kendine söylediğin cümleler rasyonel mi? 'Hiçbir şey bilmiyorum' yerine 'Üslü ifadelerde eksiğim var, bu hafta 40 soru çözeceğim' de." },
  { id: "heyecan", a: 1, adim: 2, b: "Heyecanlıyım", not: "Kalp atışı. Tık 1: 'Sakin ol' işe yaramaz · Tık 2: 'Heyecanlıyım' de (Brooks, 2014).", kat: "Kalbin hızlı atıyorsa vücudun hazırlanıyor. Kendine 'Sakin ol' değil, 'Heyecanlıyım' de." },
  { id: "nefes", a: 1, adim: 1, b: "Bir dakika nefes", not: "Tık 1 ile daire başlar. Salonla birlikte 4 tur: 4 al · 4 tut · 6 ver.", kat: "4 sayarak al, 4 tut, 6 sayarak ver. Dört tur. Sınav sabahı ve takıldığın soruda tekrar et.", nefes: true },

  { id: "a2", a: 2, adim: 0, kapak: true, b: "Hedef", not: "Aşama 2 · Hedef (≈8 dk). 'Okyanusu gerçekten yüzen bir kadın…'", kat: "Aşama 2: Hedef" },
  { id: "chadwick", a: 2, adim: 4, b: "Florence Chadwick", not: "Manş'ı iki yönde yüzen ilk kadın. 4 Temmuz 1952, Catalina → Kaliforniya (≈34 km). Tık 1: yüzüyor (~15 saat) · 2: sis, kıyıya ~1,5 km kala bırakıyor · 3: 'Kıyıyı görebilseydim…' · 4: iki ay sonra, aynı sis, kıyıyı zihninde tutarak başarıyor + rekor.", kat: "Florence Chadwick sis yüzünden kıyıya çok az kala bıraktı: 'Kıyıyı görebilseydim, başarırdım.' İki ay sonra aynı siste, kıyıyı zihninde tutarak başardı." },
  { id: "sis", a: 2, adim: 0, b: "Sis mi, berrak gökyüzü mü?", etk: "sis", not: "Ortalama yükseldikçe ekrandaki sis açılır.", kat: "Hedefin ne kadar net? 1 = sis, 10 = berrak gökyüzü." },
  { id: "ygn", a: 2, adim: 2, b: "Yüksek · Gerçekçi · Net", not: "Tık 1: örnek net hedefleri yükselir · Tık 2: 'Kıyın bu: lise türü + puan + ders ders net.'", kat: "Hedefin yüksek, gerçekçi ve net olsun: hangi lise türü, kaç puan, her derste kaç net?" },
  { id: "lise", a: 2, adim: 0, b: "Lise türleri", not: "Kısa geç; ayrıntı rehberlik servisinde.", kat: "Fen Lisesi, Sosyal Bilimler Lisesi, Anadolu Lisesi, Anadolu İmam Hatip Lisesi, Mesleki ve Teknik Anadolu Lisesi. Sınavla alan okullar LGS puanıyla, diğerleri adrese dayalı yerleştirmeyle öğrenci alır. Tercih için rehberlik servisine danış." },

  { id: "a3", a: 3, adim: 0, kapak: true, b: "Strateji", not: "Aşama 3 · Strateji (≈10 dk)", kat: "Aşama 3: Strateji" },
  { id: "honnold", a: 3, adim: 2, b: "Alex Honnold", not: "Çubuklar kendiliğinden yükselir. Tık 1: 3 Haziran 2017, ipsiz, ~4 saat · Tık 2: 8 yıllık hayal, 1 yılda yüzlerce saat ipli prova.", kat: "Alex Honnold 2017'de El Capitan'ı (≈900 m, Burj Halife'den yüksek) ipsiz tırmandı. Şansla değil: yıllarca planlı prova." },
  { id: "rota", a: 3, adim: 4, b: "Rota planı", not: "Tık 1: Freeblast >90 · 2: Monster >10 · 3: Boulder Problem >60 · 4: Enduro >40 + 'En zor yere en çok prova.'", kat: "Honnold rotayı parçalara böldü; en zor bölümleri en çok prova etti: Boulder Problemi 60'tan fazla, Enduro Köşesi 40'tan fazla." },
  { id: "boulder", a: 3, adim: 0, b: "Senin Boulder'ın", etk: "boulder", not: "'Hangisi en çok çıkıyorsa haftalık planda en çok blok ona.'", kat: "Senin en zor dersin hangisi? Haftalık planda en çok zamanı ona ayır." },
  { id: "odak", a: 3, adim: 3, b: "Odak", not: "Tık 1: telefon masada · 2: telefon başka odaya, dikkat artar (Ward ve ark., 2017) · 3: 25+5 ve 5 dakika kuralı.", kat: "Telefonu başka odaya koy. 25 dakika çalış, 5 dakika mola. Başlayamıyorsan 'sadece 5 dakika' de ve başla. Yanlış defteri tut." },
  { id: "hafta", a: 3, adim: 1, b: "Haftalık plan", not: "Tık 1: bloklar dolar. Boulder dersine en çok blok.", kat: "Haftalık planda en zor dersine en çok blok ayır; her gün kısa bir tekrar, hafta sonu bir Kazanım Değerlendirme ve yanlış analizi." },

  { id: "a4", a: 4, adim: 0, kapak: true, b: "Gayret", not: "Aşama 4 · Gayret (≈7 dk)", kat: "Aşama 4: Gayret" },
  { id: "gayret", a: 4, adim: 1, b: "Adım adım, birlikte", not: "Karıncalar köprü kurar. Tık 1: ördek yavruları basamağı tek tek çıkar.", kat: "Karıncalar birbirine tutunarak köprü kurar; ördek yavruları basamağı tek tek çıkar. Birlikte ve adım adım." },
  { id: "plato", a: 4, adim: 3, b: "Ölü noktalar", not: "Tık 1: plato · 2: düşüş · 3: sıçrama. 'Netler düz çizgide artmaz. Bırakma.'", kat: "Netler bir süre artmayabilir, hatta düşebilir. Bu normaldir; bırakmazsan sıçrama gelir." },
  { id: "sonuc", a: 4, adim: 1, b: "Sonuç gelince", etk: "sonuc", not: "Oylar gelsin. Tık 1: doğru adım zinciri.", kat: "Sonuç gelince: yanlışlarını konu konu ayır → yanlış defterine yaz → o konudan 20 soru çöz → bir sonraki sonuçta o konuya bak." },
  { id: "sinav", a: 4, adim: 2, b: "Sınav anı", not: "Tık 1: 1. tur · Tık 2: 2. tur. Sözel 50 soru/75 dk, sayısal 40 soru/80 dk.", kat: "Sınavda iki tur: önce bildiklerini çöz, takıldığını işaretle geç; sonra işaretlilere dön. Son dakikalarda kodlamayı kontrol et." },

  { id: "a5", a: 5, adim: 0, kapak: true, b: "Sevgi ve azim", not: "Aşama 5 · Sevgi ve azim (≈7 dk)", kat: "Aşama 5: Sevgi ve azim" },
  { id: "polyglot", a: 5, adim: 2, b: "Polyglotlar", not: "Sayaçlar kendiliğinden döner. Tık 1: Bratislava buluşması · Tık 2: 'Severek yaptılar.'", kat: "Ioannis Ikonomou 32 dil konuşuyor. İnsan zihninin sınırı sanıldığından geniş; sevgiyle ve düzenli emekle." },
  { id: "aile", a: 5, adim: 0, b: "Ailenle konuş", not: "Ankette %21 aile beklentisi dedi. Kısa geç.", kat: "Hedefini ailene sen anlat; kıyas değil destek iste; haftalık planına birlikte bakın." },
  { id: "dongu", a: 5, adim: 4, b: "Döngü", not: "Tık 1–4: Sev → Çalış → Netlerde gör → Azim.", kat: "Sev → Çalış → Netlerde gör → Azim. Döngü döndükçe güçlenir." },
  { id: "tekadim", a: 5, adim: 0, b: "Tek adım", etk: "adim", not: "Kumandadan uygun olanları onayla; onaylananlar ekrana düşer.", kat: "Bu hafta başlayacağın tek şeyi yaz." },
  { id: "bulut2", a: 5, adim: 1, b: "Şimdi LGS deyince…", etk: "bulut2", not: "Tık 1: başlangıç bulutu ile yan yana.", kat: "Şimdi LGS deyince aklına gelen ilk kelime ne?" },
  { id: "tesekkur", a: 5, adim: 0, b: "Teşekkürler", not: "Kapanış.", kat: "Teşekkürler! Bu sayfa telefonunda kalabilir; nefes egzersizine ve notlara istediğin zaman dönebilirsin." }
];
