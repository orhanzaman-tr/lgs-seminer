// ================================================================
//  9. SINIF SAĞLIK BİLGİSİ YARIŞMASI — sorular
//  Bir soruyu değiştirmek için yalnızca bu dosyayı düzenleyin.
//  k: bölüm · e: simge · s: soru · o: dört seçenek
//  d: doğru seçeneğin sırası (0 = birinci, 1 = ikinci, 2 = üçüncü, 3 = dördüncü)
//  n: cevap açılınca ekranda ve telefonda görünen kısa açıklama
// ================================================================
window.YARISMA = {
  sure: 20,
  sorular: [
    { k: "Sağlık", e: "😴", s: "Senin yaşındaki biri gecede kaç saat uyumalı?", o: ["5 saat + 3 alarm erteleme", "6 saat", "8–10 saat", "14 saat, ayı gibi 🐻"], d: 2, n: "13–18 yaş için öneri 8–10 saat. Uyku, öğrendiklerini hatırlamana da yardım eder." },
    { k: "Sağlık", e: "🧼", s: "Ellerini sabunla en az ne kadar ovmalısın?", o: ["3 saniye", "20 saniye", "10 dakika", "Annem bakana kadar 👀"], d: 1, n: "En az 20 saniye: içinden iki kez “İyi ki doğdun” söyleyecek kadar." },
    { k: "Genel kültür", e: "🦒", s: "Zürafanın upuzun boynunda kaç boyun omuru var?", o: ["7", "17", "27", "70"], d: 0, n: "Yalnızca 7! İnsanda da 7 tane var. Zürafanınkiler sadece çok daha uzun." },
    { k: "Sağlık", e: "💓", s: "Kalbin bir günde yaklaşık kaç kez atar?", o: ["1.000", "10.000", "100.000", "Sınav günü 1 milyar 😅"], d: 2, n: "Günde yaklaşık 100.000 kez. Üstelik hiç teneffüse çıkmadan." },
    { k: "Sağlık", e: "🚑", s: "Türkiye'de ambulans, polis ve itfaiye için tek acil numara hangisi?", o: ["911, filmlerdeki gibi 🎬", "112", "999", "0 800 İMDAT"], d: 1, n: "112. Polis, jandarma ve itfaiye de aynı numarada. Gereksiz arama, gerçek bir acili geciktirebilir." },
    { k: "Genel kültür", e: "🧊", s: "Hangi hayvanın kakası küp şeklindedir?", o: ["Koala", "Penguen", "Zürafa", "Vombat"], d: 3, n: "Küp kaka yapan bilinen tek hayvan vombat. Sırrı, bağırsağının her yerinin aynı esnememesinde." },
    { k: "Sağlık", e: "👃", s: "Burnun kanadı! İlk ne yaparsın?", o: ["Öne eğilir, burnumu sıkarım", "Başımı geriye atarım", "Sırtüstü yatarım", "Selfie çekerim 🤳"], d: 0, n: "Otur, başını hafifçe öne eğ, burun kanatlarını 5 dakika sık. Durmazsa doktora git." },
    { k: "Sağlık", e: "🦴", s: "Hangisinin vücudunda daha çok kemik var?", o: ["9. sınıf öğrencisi", "Yeni doğan bebek", "Basketbolcu 🏀", "Öğretmen"], d: 1, n: "Bebekte 275–300, yetişkinde 206 kemik var. Büyüdükçe bazı kemikler birbirine kaynar." },
    { k: "Genel kültür", e: "🪐", s: "Hangi gezegende bir gün, bir yıldan daha uzun sürer?", o: ["Mars", "Jüpiter", "Satürn", "Venüs"], d: 3, n: "Venüs'te bir gün 243, bir yıl 225 Dünya günü sürer. Orada her gün doğum günün olurdu! 🎂" },
    { k: "Sağlık", e: "🕵️", s: "Şeker dedektifi! Hangisindeki şeker “serbest şeker” sayılır?", o: ["Bütün elma", "Sade süt", "Meyve suyu", "Havuç"], d: 2, n: "Dünya Sağlık Örgütü, meyve suyu ve baldaki şekeri de azaltılması gereken serbest şeker sayar. Meyveyi bütün ye!" },
    { k: "Sağlık", e: "💊", s: "Antibiyotik hangisine karşı işe yarar?", o: ["Grip virüsü", "Bakteriler", "Nezle", "Pazartesi sendromu 😩"], d: 1, n: "Antibiyotik virüslere etki etmez; grip ve nezlede işe yaramaz. Doktor yazmadan kullanma." },
    { k: "Genel kültür", e: "📜", s: "İbn-i Sina'nın yüzyıllarca tıp okullarında okutulan kitabı hangisi?", o: ["Seyahatname", "Divanü Lugati't-Türk", "Nutuk", "El-Kanun fi't-Tıb"], d: 3, n: "El-Kanun fi't-Tıb, 13. yüzyıldan itibaren Avrupa'daki tıp fakültelerinde de ders kitabı oldu." },
    { k: "Trafik", e: "🚸", s: "Işık ve görevli olmayan yaya geçidinde ilk geçiş hakkı kimin?", o: ["Kornası en gür olanın 📢", "Büyük aracın", "Yayanın", "Acelesi olanın"], d: 2, n: "Sürücü yavaşlayıp durmak ve yayaya yol vermek zorunda. Sen yine de telefonu bırak, yola bak." },
    { k: "Sağlık", e: "💎", s: "Vücudunun en sert maddesi hangisi?", o: ["Diş minesi", "Kafatası kemiği", "Tırnak", "Kardeşimin inadı 😤"], d: 0, n: "Diş minesi kemikten bile sert. Ama bir kez aşınırsa yeniden oluşmaz; dişlerini fırçala!" },
    { k: "Genel kültür", e: "🗼", s: "Sıcak bir yaz gününde Eyfel Kulesi'ne ne olur?", o: ["Biraz uzar", "Biraz kısalır", "Rengi değişir", "Tatile çıkar 🏖️"], d: 0, n: "Isınan demir genleşir ve kule biraz uzar. Hava soğuyunca yeniden kısalır." },
    { k: "Sağlık", e: "🫢", s: "Hık! Hıçkırık tutunca hangi kasın kasılır?", o: ["Pazı", "Baldır", "Diyafram", "Dil"], d: 2, n: "Göğüsle karnı ayıran diyafram birden kasılır, ses tellerin kapanır ve “hık!” sesi çıkar." },
    { k: "Sağlık", e: "📱", s: "Yatmadan en az ne kadar önce telefonu bırakmalısın?", o: ["1 dakika", "30 dakika", "Şarj bitince 🔋", "Yüzüme düşünce 🤕"], d: 1, n: "Uyku uzmanlarının önerisi: yatmadan en az 30 dakika önce ekranı kapat." },
    { k: "Sağlık", e: "🥤", s: "Hangisinde kafein yoktur?", o: ["Kola", "Siyah çay", "Türk kahvesi", "Ayran"], d: 3, n: "Kola, çay ve kahvede kafein var; akşam içersen uykunu kaçırabilir. Ayranda yok." },
    { k: "Sağlık", e: "🧍", s: "Vücudunun en büyük organı hangisi?", o: ["Karaciğer", "Beyin", "Kalbim, içi sevgi dolu 💚", "Deri"], d: 3, n: "Deri! Seni mikroplardan korur ve vücut ısını ayarlamana yardım eder." },
    { k: "Genel kültür", e: "🏭", s: "Nazilli Basma Fabrikası'nı 9 Ekim 1937'de kim açtı?", o: ["Atatürk", "İsmet İnönü", "Celal Bayar", "Adnan Menderes"], d: 0, n: "Fabrikanın açılışını bizzat Atatürk yaptı." }
  ]
};
