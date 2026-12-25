# Kurulum Rehberi

Bu rehber, `hizli/` klasöründeki ücretsiz ön değerlendirme sayfasını
yalin-dunya.com ziyaretçilerine açmak için gereken adımları anlatır.
Hiçbir adımda gerçek bir şifre, API anahtarı veya e-posta gönderimi
bu depoya **yazılmamıştır**, hepsini siz, kendi hesaplarınızla
doldurursunuz.

Genel akış: **ziyaretçi** → sayfadaki form → **n8n webhook** → puan hesapla →
kaydet → **e-posta gönder** (+ bülten onayı varsa MailerLite'a ekle).

---

## 1) n8n'e Akışı Aktarma

1. n8n panelinizde **Workflows → Import from File** (veya **⋯ → Import
   from File/URL**) seçeneğini kullanın.
2. `hizli/n8n/hizli-degerlendirme-akisi.json` dosyasını seçin.
3. Akış 16 node ile içe aktarılacak: Webhook → Doğrula ve Anti-Spam →
   Geçerli mi? → (hız sınırı kontrolü) → Puanları Yeniden Hesapla →
   Başvuruyu Kaydet → Rapor HTML Oluştur → e-posta gönderimleri →
   bülten ekleme → yanıt.
4. Akış varsayılan olarak **pasif (active: false)** gelir. Aşağıdaki
   adımları tamamlamadan aktif etmeyin.

### 1.1) Veri Tablosunu Oluşturma

"Son Başvuruları Getir" ve "Başvuruyu Kaydet" node'ları n8n'in **Data
Table** özelliğini kullanır (n8n 2025 sürümlerinde mevcuttur).

- n8n panelinde **Data Tables** bölümünden `hizli_basvurular` adında
  bir tablo oluşturun.
- Sütunlar: `email` (string), `company` (string), `kvkkConsent`
  (boolean), `newsletterConsent` (boolean), `overallScore` (number),
  `weakestTitles` (string), `answersJson` (string), `createdAt` (string/date).
- **n8n sürümünüzde Data Table yoksa:** bu iki node'u Google Sheets,
  Airtable veya Postgres node'u ile değiştirin; mantık aynı kalır
  (e-postaya göre filtrelemek ve yeni satır eklemek).

### 1.2) Origin Kısıtlaması

"Webhook" node'unun `options.allowedOrigins` alanı `https://yalin-dunya.com`
olarak ayarlıdır. Siteniz farklı bir alan adında yayına girerse burayı
güncelleyin. Ayrıca "Doğrula ve Anti-Spam" node'undaki
`ALLOWED_ORIGIN_SUBSTRING` sabitini de aynı şekilde güncelleyin (çift
katmanlı koruma; n8n'in kendi origin kısıtlaması her n8n sürümünde
aynı şekilde çalışmayabileceği için Code node'daki kontrol asıl
güvenceyi sağlar).

### 1.3) Hız Sınırı (Resend Limit)

"Hız Sınırı Kontrolü" node'u varsayılan olarak **24 saat** içinde aynı
e-postaya tekrar gönderimi engeller (`RESEND_LIMIT_HOURS` sabiti).
Değiştirmek isterseniz bu node'u açıp sabiti güncelleyin.

---

## 2) E-posta Hesabını Bağlama (SMTP)

İki node gerçek e-posta göndermeden önce bir SMTP kimlik bilgisi ister:

1. n8n'de **Credentials → New → SMTP** ile yeni bir kimlik bilgisi oluşturun.
2. Transactional bir e-posta servisi önerilir (teslim oranı için):
   örneğin **Brevo, SendGrid, Postmark** veya kurumsal bir SMTP hesabı.
   Gmail gibi kişisel hesaplar hem gönderim limiti hem spam filtreleri
   açısından önerilmez.
3. Oluşturduğunuz kimlik bilgisini şu iki node'a atayın:
   - **Ziyaretçiye Rapor Gönder**
   - **Bana Bildirim Gönder**
4. "Ziyaretçiye Rapor Gönder" node'unda `fromEmail` alanını doldurun
   (örn. `rapor@yalin-dunya.com`).
5. "Bana Bildirim Gönder" node'unda `toEmail` alanına kendi e-posta
   adresinizi yazın.

---

## 3) MailerLite Bağlantısı (İsteğe Bağlı, Sadece Bülten Onayı Verenler İçin)

1. MailerLite hesabınızda bir **API anahtarı** oluşturun
   (Integrations → Developer API).
2. "MailerLite'a Ekle" node'undaki `Authorization` header'ındaki
   `BURAYA_MAILERLITE_API_ANAHTARI` yazısını kendi anahtarınızla değiştirin.
3. Aboneleri eklemek istediğiniz MailerLite grubunun ID'sini bulun
   (MailerLite panelinde Subscribers → Groups) ve `jsonBody` içindeki
   `BURAYA_MAILERLITE_GRUP_ID` yazısını bu ID ile değiştirin.
4. Bu node yalnızca ziyaretçi "bülten onayı" kutusunu işaretlediyse
   çalışır (akıştaki "Bülten Onayı Var mı?" dallanması).

---

## 4) Önerileri Onaylama

`ONERILER.md` dosyasındaki 42 öneri **taslaktır**. Yayına almadan önce:

1. `ONERILER.md`'yi gözden geçirip gerekli düzeltmeleri yapın.
2. n8n'deki **"Rapor HTML Oluştur"** node'unun en üstündeki `ONERILER`
   nesnesini, onayladığınız son metinlerle güncelleyin (metinler
   birebir aynı yapıda, kategori id'sine göre 2'şer öneri).

---

## 5) Webhook Üretim Adresini Alma

1. n8n'de akışı **Active** yapın (üstteki anahtarı açın).
2. "Webhook" node'una tıklayıp **Production URL**'i kopyalayın
   (örn. `https://sizin-n8n-adresiniz.com/webhook/hizli-degerlendirme`).
3. `hizli/js/app.js` dosyasını açıp en üstteki:
   ```js
   const CONFIG = {
     WEBHOOK_URL: "",
   };
   ```
   satırındaki boş `""` değerini kopyaladığınız Production URL ile
   değiştirin. Bu satır boşken sayfa otomatik olarak "deneme modu"nda
   çalışır ve hiçbir yere veri göndermez; adresi girdiğinizde gerçek
   gönderim başlar.

---

## 6) Sayfayı Yayınlama

`hizli/` klasörü tamamen statik (HTML/CSS/JS) bir sitedir, herhangi bir
statik barındırma hizmetinde yayınlanabilir. İki pratik seçenek:

### Seçenek A: Ana uygulamayla aynı yöntem (GitHub Pages)

Ana `app/` klasörü zaten GitHub Pages ile yayınlanıyorsa, aynı mantıkla
`hizli/` klasörünü de yayınlayabilirsiniz:

1. `.github/workflows/deploy-pages.yml` dosyasındaki `path: app` kısmını
   kopyalayıp `hizli/` için ikinci bir adım/iş akışı ekleyin **veya**
   iki klasörü tek bir Pages yayınında birleştirmek isterseniz bir
   üst klasör (örn. `site/`) altında `app/` ve `hizli/` olarak
   yapılandırıp tek seferde yayınlayın.
2. Yayınlanan adres örneğin
   `https://yalindunya.github.io/yalindegerlendirme/hizli/` olur.

### Seçenek B: Ayrı bir statik barındırma (Netlify/Vercel/cPanel)

1. `hizli/` klasörünün tüm içeriğini seçtiğiniz barındırma hizmetine
   yükleyin (sürükle-bırak veya FTP).
2. `index.html` kök dizinde olmalı.
3. HTTPS'in aktif olduğundan emin olun (form KVKK onayı içerdiği için
   önemlidir).

---

## 7) WordPress'e Gömme

Sayfa yayına alındıktan sonra (yukarıdaki adres elinizde), WordPress
tarafında:

1. İlgili sayfayı/yazıyı düzenleyin, bir **"Özel HTML" (Custom HTML)**
   bloğu ekleyin.
2. Aşağıdaki gibi bir `<iframe>` ekleyin (adresi kendi yayın adresinizle
   değiştirin):
   ```html
   <iframe
     src="https://yalin-dunya.com/hizli-degerlendirme/"
     style="width:100%; max-width:600px; height:900px; border:0; display:block; margin:0 auto;"
     loading="lazy"
     title="Yalın Hızlı Değerlendirme">
   </iframe>
   ```
3. Sayfa tek ekranlık bir uygulama gibi çalıştığı için sabit bir
   yükseklik (`height`) yeterlidir; mobilde tam genişlik, masaüstünde
   600px ile sınırlı kalır. İçerik daha uzunsa `height` değerini artırın.
4. Alternatif olarak, iframe yerine WordPress temanızın menüsünden
   doğrudan bu adrese bir bağlantı da verebilirsiniz (ör. "Ücretsiz
   Değerlendirme" butonu → yeni sekmede açılan tam sayfa).

---

## 8) Test Checklist (Yayına Almadan Önce)

- [ ] `hizli/js/scoring.test.js` testleri geçiyor (`node hizli/js/scoring.test.js`)
- [ ] Webhook URL boşken form "deneme modu" ekranını gösteriyor (bu depoda
      zaten bu şekilde test edilmiştir)
- [ ] Webhook URL'i gerçek adresle değiştirip **bir kez kendi e-postanızla**
      gerçek bir test gönderimi yapın
- [ ] n8n'de `hizli_basvurular` tablosuna satırın düştüğünü kontrol edin
- [ ] Gelen rapor e-postasındaki radar grafiğinin göründüğünü kontrol edin
- [ ] Bülten kutusunu işaretleyip MailerLite'a eklendiğini kontrol edin
- [ ] Aynı e-postayla 24 saat içinde ikinci kez göndermeyi deneyip
      engellendiğini kontrol edin
- [ ] Formu `yalin-dunya.com` dışında bir sayfadan (veya `curl` ile
      farklı bir `Origin` header'ıyla) POST ederek reddedildiğini kontrol edin

## Bu Depoda Test Edilemeyenler

Bu depoyu hazırlayan oturumda internet erişimi kısıtlı bir ortamda
çalışıldığı için şunlar **gerçek bir n8n/SMTP/MailerLite hesabına karşı
test edilememiştir**:

- n8n akışının gerçek bir n8n sunucusuna içe aktarılıp çalıştırılması
- Gerçek bir SMTP hesabından e-posta gönderimi
- QuickChart radar görselinin gerçek bir e-posta istemcisinde görünümü
  (URL'in doğru biçimlendirildiği doğrulanmıştır, ancak görsel dışarıdan
  canlı olarak çekilememiştir)
- MailerLite API entegrasyonu
- Webhook'un gerçek `yalin-dunya.com` origin'inden gelen isteklerle testi

Bunların hepsi yukarıdaki test checklist'i ile ilk canlıya almada elle
doğrulanmalıdır.
