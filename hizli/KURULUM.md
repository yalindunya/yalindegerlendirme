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
ve `https://www.yalin-dunya.com` (her ikisi de) olarak ayarlıdır; bu sadece
bir CORS başlığıdır, tarayıcı dışı isteklere (ör. `curl`) karşı koruma
sağlamaz. Asıl güvence "Doğrula ve Anti-Spam" node'undaki `ALLOWED_ORIGINS`
listesidir: istek başlığındaki `Origin` (veya yoksa `Referer`'dan
ayrıştırılan şema+host), bu listedeki adreslerden **biriyle tam olarak
eşleşmezse** reddedilir (alt dize/`includes` kontrolü değil, tam eşleşme;
böylece `https://yalin-dunya.com.kotuamacli.com` gibi sahte adresler
kabul edilmez). Siteniz farklı bir alan adında yayına girerse hem
Webhook node'undaki `allowedOrigins`'i hem Code node'undaki
`ALLOWED_ORIGINS` dizisini güncelleyin.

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

`hizli/` klasörü tamamen statik (HTML/CSS/JS) bir sitedir. Webhook'un
origin kontrolünü geçmesi için **`yalin-dunya.com` (veya `www.yalin-dunya.com`)
alan adı altında** yayınlanmalıdır; ayrı bir alan adında (ör. bir
`github.io` veya `netlify.app` adresinde) yayınlarsanız form istekleri
"Doğrula ve Anti-Spam" node'u tarafından reddedilir.

Pratik seçenekler:

### Seçenek A: yalin-dunya.com altında bir alt yol (önerilen)

Siteniz WordPress.com, cPanel veya benzeri bir barındırmadaysa:

1. `hizli/` klasörünün tüm içeriğini, sitenizin dosya yöneticisi/FTP'si
   üzerinden `yalin-dunya.com/hizli-degerlendirme/` gibi bir alt yola
   yükleyin (`index.html` bu klasörün kökünde olmalı).
2. Barındırma sağlayıcınız statik dosya yüklemeyi desteklemiyorsa
   (bazı tam-WordPress kurulumları böyledir), bir sonraki seçeneğe
   bakın.

### Seçenek B: yalin-dunya.com'a yönlendirilen bir alt alan adı

1. DNS sağlayıcınızda `hizli.yalin-dunya.com` için bir `CNAME` kaydı
   oluşturup bunu seçtiğiniz statik barındırma hizmetine (Netlify,
   Vercel, Cloudflare Pages vb.) yönlendirin.
2. `hizli/` klasörünün içeriğini o hizmete yükleyin.
3. **Önemli:** `hizli.yalin-dunya.com` kendi başına farklı bir "origin"
   sayılır. Bu alt alan adını kullanırsanız, `ALLOWED_ORIGINS` listesine
   (hem Code node'da hem Webhook node'unda) `https://hizli.yalin-dunya.com`
   satırını da ekleyin.
4. Her iki seçenekte de HTTPS'in aktif olduğundan emin olun (form KVKK
   onayı içerdiği için önemlidir).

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

## Bu Depoda Gerçek n8n ile Test Edildi

Akış, yerel bir n8n 2.50.20 kurulumuna içe aktarılıp **gerçekten
yayınlanıp çalıştırılarak** uçtan uca test edilmiştir (SMTP ve MailerLite
yerine sahte yerel sunucular kullanılarak, böylece gerçek bir e-posta/API
çağrısı yapılmadı). 6 ayrı senaryo (yeni adres + bülten onaylı, yeni adres
+ bülten onaysız, aynı adrese 24 saat içinde tekrar gönderim, geçersiz
origin, honeypot dolu bot isteği, www'lu origin) gönderildi ve sonuçlar
tek tek doğrulandı:

- Webhook → doğrulama → hız sınırı → puanlama → Data Table kaydı → SMTP
  gönderimi → (onaylıysa) MailerLite akışının tamamı çalıştı.
- **6 başarılı** istek için `hizli_basvurular` tablosuna **tam olarak 6
  satır** düştü; reddedilen/engellenen 3 istek (tekrar gönderim, yanlış
  origin, honeypot) hiçbir satır veya e-posta oluşturmadı.
- **12 e-posta** (6 ziyaretçi raporu + 6 bana bildirim) sahte SMTP
  sunucusuna ulaştı; ziyaretçi raporlarının hepsinde QuickChart radar
  URL'i doğru şekilde yer alıyordu.
- Bülten onayı veren **3** istek için MailerLite'a doğru gövdeyle (e-posta,
  firma adı, grup ID) istek atıldığı doğrulandı; onaysız istekler
  MailerLite'a hiç gitmedi.
- www'lu origin kabul edildi, yanlış origin ve honeypot'lu istekler
  sessizce reddedildi.

Bu test turunda gerçek n8n'e karşı çalışırken bulunup düzeltilen hatalar
(hepsi bu depoya da yansıtıldı) `KARARLAR.md`'de ayrıntılı olarak
listelenmiştir (node adı uyuşmazlığı, Data Table parametreleri, boş
sonuçta akışın durması, paralel dallanma kaynaklı veri kaybı, MailerLite
JSON gövdesi söz dizimi).

**Test edilemeyen tek şey:** gerçek bir SMTP hesabı ve gerçek MailerLite
hesabıyla canlı gönderim (bu ortamda böyle bir hesap/erişim yoktu; sahte
yerel sunucularla eşdeğer davranış doğrulandı). Yayına almadan önce
yukarıdaki checklist'teki "bir kez kendi e-postanızla gerçek test" adımını
mutlaka yapın.

### Data Table Node Sürüm Notu

Bu akışı hazırlarken n8n 1.123.x (o sıradaki "rc" etiketi) üzerinde Data
Table node'u **"yüklü değil"** olarak göründü; node 2.x serisinde (bu
depo n8n 2.50.20 ile test edilmiştir) doğru çalışıyor. n8n sürümünüzde
Data Table node'u canvas'ta "Install this node to use it" uyarısıyla
görünüyorsa, n8n'i güncel bir 2.x sürümüne yükseltin.

Bunların hepsi yukarıdaki test checklist'i ile ilk canlıya almada elle
doğrulanmalıdır.
