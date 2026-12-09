# LGS'ye Giden Yol — Kurulum ve Sunum Günü Rehberi

Seminer: 16 Aralık 2026 Çarşamba 10.00 · Aydın Şehit Orkun Alparslan AİHL · 56 öğrenci · 50 dk

## Klasördeki dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `sunum.html` | Projeksiyon ekranı (eğitmen sunumu) |
| `index.html` | Öğrencinin telefonu (karekod buraya açılır): "Eğitmenle" ya da "Kendim" |
| `kumanda.html` | Senin telefonun: ileri/geri, konuşma notu, pano onayı, kelime gizleme |
| `ayarlar.js` | **Yalnızca bu dosyayı düzenleyeceksin** (Firebase anahtarları) |
| `slaytlar.js` | Slayt listesi, sorular, konuşma notları |
| `sunum.js`, `ortak.js` | Sunum ve canlı veri kodu |
| `database.rules.json` | Firebase güvenlik kuralları (kopyala-yapıştır) |
| `lib/` | Firebase ve karekod kütüphaneleri (internette CDN'e bağlı kalmasın diye içeride) |
| (kök klasör) | `asim.png` hazır. **`orkun.png`** adıyla Şehit Orkun Alparslan AİHL logosunu buraya koy (yoksa yerinde yazılı rozet görünür). |

Firebase kurulmadan da her şey **deneme modunda** çalışır: aynı bilgisayarda `sunum.html` ve `index.html`'i iki sekmede açarsan oylar sekmeler arasında akar. Sunumda `D` tuşu örnek yanıt ekler. `sunum.html?demo=oto` ise yanıtları kendiliğinden üretir (prova için).

---

## 1. Firebase (ücretsiz canlı veritabanı) · yaklaşık 10 dk

1. https://console.firebase.google.com adresine **orhanzaman@gmail.com** ile gir → **Proje ekle** → ad: `lgs-seminer` → Google Analytics: **kapalı** → Oluştur.
2. Sol menü **Build → Realtime Database → Create Database**
   - Konum: **Belgium (europe-west1)**
   - Güvenlik: **Start in locked mode** → Enable
   - Üstteki **Rules** sekmesi → içindekileri sil → `database.rules.json` dosyasının tamamını yapıştır → **Publish**
3. Sol menü **Build → Authentication → Get started**
   - **Sign-in method** → **Email/Password** → Etkinleştir → Kaydet
   - **Users** → **Add user** → e-posta: `orhanzaman@gmail.com`, kendi belirleyeceğin bir şifre (bu, sunum ve kumanda girişi için)
4. Sol üstte dişli → **Project settings** → aşağıda **Your apps** → **</>** (Web) simgesi → takma ad `seminer` → **Register app** (Hosting kutusunu işaretleme)
   - Ekranda `firebaseConfig = { apiKey: "...", authDomain: "...", databaseURL: "...", projectId: "...", ... }` görünecek.
   - Bu değerleri `ayarlar.js` içindeki `BURAYA...` yazan yerlere yapıştır (`apiKey`, `authDomain`, `databaseURL`, `projectId`, `appId`).
   - `databaseURL` görünmüyorsa: Realtime Database sayfasının üstündeki `https://...firebasedatabase.app` adresini kopyala.

> Bu anahtarlar gizli şifre değildir; Firebase web anahtarları sayfada herkese görünür. Güvenliği 2. adımdaki kurallar sağlar: öğrenci yalnızca kendi cevabını yazabilir; slayt geçişi, onay, gizleme ve sıfırlama yalnızca senin girişinle yapılır.

**Ücretsiz plan yeter mi?** Ücretsiz planda (Spark) aynı anda 100 bağlantı var. 56 öğrenci + sunum + kumanda yeter.

## 2. GitHub Pages (yayın) · yaklaşık 5 dk

1. https://github.com → sağ üstte **+** → **New repository** → ad: `lgs-seminer` → **Public** → Create.
2. Açılan sayfada **uploading an existing file** bağlantısı → bu klasördeki **tüm dosya ve klasörleri** (lib ve logolar dahil) sürükle bırak → **Commit changes**.
3. Depoda **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main**, klasör **/(root)** → Save.
4. 1–2 dakika sonra adresler:
   - Sunum: `https://KULLANICIADIN.github.io/lgs-seminer/sunum.html`
   - Öğrenci: `https://KULLANICIADIN.github.io/lgs-seminer/` (karekod buraya otomatik gider)
   - Kumanda: `https://KULLANICIADIN.github.io/lgs-seminer/kumanda.html`

Bir dosyayı değiştirirsen (ör. `ayarlar.js`) depoda aynı yoldan yeniden yükle; birkaç dakika içinde yayına yansır.

## 3. Prova (seminerden önce)

- Sunum: `.../sunum.html?o=prova` · Kumanda: `.../kumanda.html?o=prova` · Telefonla karekodu okut.
- `?o=prova` ayrı bir oturumdur; gerçek günün sonuçlarına karışmaz.
- Prova bitince gerçek gün için parametresiz adresleri kullan.

## 4. Sunum günü

**Dizüstü (projeksiyon):** `sunum.html` aç → sağ altta **Eğitmen girişi** → `F` ile tam ekran.
**Telefon (kumanda):** `kumanda.html` → giriş → ekran kapanmaz; büyük **İleri ▶** düğmesi. Tıklayıcı (clicker) da çalışır.

| Tuş | İşlev |
|---|---|
| → / Boşluk / PageDown / clicker | İleri (sahnedeki bir sonraki tık) |
| ← / PageUp | Geri |
| Q | Büyük karekod aç/kapa (kumandada da var) |
| F | Tam ekran |
| H | Alttaki küçük durum yazısını gizle |
| G | Eğitmen girişi panelini aç |

- Etkileşim slaytına gelince sorular öğrencilerin telefonunda **kendiliğinden** açılır; sen konuşmaya devam edersin, çubuklar yavaşça yükselir.
- **Kelime bulutu:** uygunsuz kelimeyi kumandadan **Gizle**.
- **Tek adım panosu:** yazılar ekrana ancak kumandadan **Onayla** dediğinde düşer.
- Seminer sonrası kumanda → Araçlar → **Tüm yanıtları sıfırla** (isteğe bağlı).

## Etkileşimler (8)

1. Kelime bulutu: LGS deyince… (başta) · 2. Kaygı ne zaman? (oylama) · 3. Kedi mi aslan mı? (3 cümle yoklaması) · 4. Hedef netliği 1–10 (sis açılır) · 5. Boulder dersi (oylama) · 6. Sonuç gelince (oylama) · 7. Tek adım (pano, onaylı) · 8. Kelime bulutu (sonda, başlangıçla yan yana)
