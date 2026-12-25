# Kararlar Günlüğü

Bu görev "siz yokken" tamamlandığı için soru sormak yerine aşağıdaki kararlar
alınmış ve uygulanmıştır. Her biri gerekçesiyle birlikte listelenmiştir;
uygun bulmadığınız bir karar olursa ilgili dosyayı değiştirmek yeterli,
mimari başka bir şeye bağlı değil.

## Kapsam ve Sınırlar

- Çalışma `feature/hizli-degerlendirme` branch'inde yapıldı (güncel `main`'den
  dallandırıldı). PR açıldı, **merge edilmedi**.
- `app/` klasörüne hiç dokunulmadı (orijinal uygulama ve otomatik GitHub Pages
  yayını etkilenmedi). Tüm yeni dosyalar `hizli/` altında (uygulama, n8n akışı
  ve bu teslim belgelerinin tamamı tek klasörde toplandı).
- `app/js/data.js` içindeki `SAMPLE_SCORES` yeni sürüme **taşınmadı**;
  `hizli/js/data.js` sıfırdan, boş cevaplarla başlar.
- Hiçbir gerçek e-posta gönderilmedi, hiçbir şifre/API anahtarı/webhook
  adresi koda yazılmadı. Tüm bu alanlar bilerek boş veya `BURAYA_...`
  biçiminde placeholder bırakıldı (bkz. `hizli/js/app.js` `CONFIG.WEBHOOK_URL`,
  n8n JSON'daki SMTP/MailerLite alanları).

## Soru Seçimi (42 Soru)

- Her 21 konu başlığından, dışarıdan (yalın/lean uzmanı olmayan) bir
  yöneticinin de anlayıp cevaplayabileceği, konuyu en iyi özetleyen 2 soru
  seçildi. Seçim gerekçesi ve metinler `SORULAR.md`'de.
- Aşırı teknik/jargon ağırlıklı veya çift soru içeren maddeler (örn. FMEA,
  milk-run, iki alt soruyu birden soran maddeler) mümkün olduğunca elendi;
  bazı başlıklarda (Çekme Sistemi, Erken Ekipman Yönetimi gibi) teknik
  terimler kaçınılmaz olduğu için parantez içi açıklamalarıyla bırakıldı.
- Sadece 4 soruda, anlam değiştirmeyen biçim/yazım düzeltmesi yapıldı
  (fazla boşluk, tutarsız büyük/küçük harf, satır içi `\n`'nin tek cümle
  haline getirilmesi). Tam liste `SORULAR.md`'de "Metin Düzeltmeleri"
  tablosunda.

## Puanlama Kuralları

- 0-4 arası tam sayı puan + ayrı bir "Bizde uygulanmıyor" (N/A) seçeneği.
- N/A işaretlenen sorular hem puan hem hedef ortalamasına **katılmaz**
  (hem pay hem payda o soru için düşürülür, sadece payı sıfırlamak yerine).
- Bir kategorinin **iki sorusu da** N/A ise o kategori tamamen puansız
  sayılır: genel puana girmez, "en zayıf 3" listesine giremez. Bu durum
  arayüzde "Yeterli veri yok" mesajıyla belirtilir (bkz. `hizli/js/app.js`
  `renderResult`).
- Genel puan = puanlanabilen kategori ortalamalarının ortalamasıdır
  (ana `app/` uygulamasındaki "Fabrika Puanı" mantığıyla tutarlı).
- "En zayıf 3" sıralamasında puan eşitse, hedefe uzaklığı (gap = hedef -
  puan) **daha büyük** olan kategori daha zayıf kabul edilip önce
  listelenir (görev tanımındaki kural birebir uygulandı).
- Bu mantık `hizli/js/scoring.js` içinde tek yerde tanımlı ve
  `hizli/js/scoring.test.js` ile test edilmiştir; n8n akışındaki Code
  node bu dosyanın elle senkronize edilmiş bir kopyasını kullanır (n8n
  Code node'ları yerel dosya `require` edemediği için), bu tutarlılık
  `verify_n8n_codes.js` ile (depoya dahil edilmemiş, oturum içi) ayrıca
  doğrulanmıştır.

## Ziyaretçi Akışı

- Oto-ilerleme: bir puan seçildiğinde ~380ms sonra otomatik sıradaki
  soruya geçilir (Typeform benzeri akış, mobilde hız için); "İleri"/"Geri"
  butonları da manuel kontrol için her zaman aktif/pasif durumda gösterilir.
- Yarıda kalma durumu `localStorage` (`yd-hizli-degerlendirme-v1` anahtarı)
  ile çözüldü: sayfa yeniden açıldığında kaldığı sorudan devam eder.
  Tamamlanmış bir değerlendirme sonrası "deneme modu" gönderiminde bu kayıt
  **silinmez** (kullanıcı sonucu tekrar görebilsin diye); gerçek webhook'a
  başarılı gönderimde silinir.
- E-posta formunda: e-posta zorunlu, firma adı isteğe bağlı, KVKK onayı
  zorunlu ve **işaretsiz** gelir, bülten onayı ayrı bir kutu, isteğe bağlı
  ve **işaretsiz** gelir (görev tanımındaki şart birebir).
- Honeypot alanı (`website`) görsel olarak ekran dışına taşınmıştır
  (`position:absolute; left:-9999px`), `display:none` **kullanılmadı**
  çünkü bazı spam botları `display:none` alanları atlayacak şekilde
  yazılmıştır; `tabindex="-1"` ile klavye gezintisinden de çıkarıldı.

## Demo/Deneme Modu

- `hizli/js/app.js` içindeki `CONFIG.WEBHOOK_URL` boş bırakıldı. Boşken:
  form gönderildiğinde **hiçbir ağ isteği yapılmaz**, kullanıcıya açıkça
  "Deneme modu: rapor gönderilmedi" ekranı gösterilir. Bu, görev
  tanımındaki "uçtan uca çalışıyor" şartını, gerçek bir e-posta
  göndermeden karşılar.
- Webhook adresi girildiğinde kod aynı akışla gerçek bir `fetch` POST'u
  yapar; bu yol (gerçek bir n8n sunucusu olmadığı için) bu oturumda canlı
  test edilememiştir, bkz. `KURULUM.md` "Bu Depoda Test Edilemeyenler".

## E-posta Raporu ve n8n Akışı

- Şablon (`hizli/email-rapor-sablonu.html`) n8n'in kendi `{{$json...}}`
  ifade söz dizimi yerine basit `{{yerTutucu}}` + JS `string.replace` /
  `split().join()` yöntemiyle dolduruluyor. Gerekçe: e-posta HTML'i uzun
  ve tablo/liste üretimi gerektiriyor, bunu n8n'in ifade kutucuklarında
  okunaklı tutmak zor; tek bir Code node'da JS ile üretmek hem daha
  taşınabilir hem test edilebilir (bkz. `verify_n8n_codes.js`).
- n8n Code node'u yerel dosya okuyamadığı için şablonun **tam bir kopyası**
  Code node içine gömülüdür. Şablon dosyasını değiştirirseniz n8n'deki
  kopyayı da elle güncellemeniz gerektiği `KURULUM.md`'de ve kodun kendi
  içinde not olarak belirtildi.
- QuickChart radar URL'i yalnızca kategori başlıkları ve puanları içerir;
  e-posta, firma adı veya başka kişisel veri **hiçbir zaman** URL'e
  eklenmez (görev tanımındaki "oraya yalnızca puanlar gitsin" şartı).
- Ziyaretçinin yazdığı tek serbest metin alanı olan "firma adı",
  e-postaya basılmadan önce HTML-escape edilir (`escapeHtml`), böylece
  `<script>` gibi girdiler ham HTML olarak basılmaz. Bu davranış hem
  n8n Code node'unda hem örnek rapor render script'inde uygulanıp
  test edildi.
- Öneriler (`ONERILER.md` / `hizli/js/oneriler.js` / n8n Code node'daki
  kopyası) **taslak** olarak işaretlendi; canlıya alınmadan önce onay
  bekliyor, görev tanımındaki şart gereği.

## Anti-Kötüye Kullanım

- Origin kontrolü iki katmanlı: hem Webhook node'unun
  `allowedOrigins` ayarı hem de "Doğrula ve Anti-Spam" Code node'undaki
  elle yazılmış kontrol (n8n sürümleri arasında `allowedOrigins`
  davranışı farklılık gösterebildiği için ikincisi asıl güvenceyi sağlar).
- Honeypot doluysa veya origin/KVKK/e-posta geçersizse istek **sessizce**
  "başarılı" gibi yanıtlanır (botlara hangi kontrolde takıldığı belli
  edilmez), ama hiçbir e-posta gönderilmez ve hiçbir kayıt oluşturulmaz.
- Aynı e-postaya 24 saat içinde ikinci kez gönderim, n8n Data Table'dan
  son kayıtlar çekilip zaman damgası karşılaştırılarak engellenir. n8n
  sürümünüzde Data Table yoksa bu adımın Google Sheets/Airtable ile
  değiştirilebileceği `KURULUM.md`'de belirtildi.

## Görünüm

- Renk paleti ve fontlar (Montserrat başlık, Open Sans gövde) talimatta
  verildiği gibi birebir uygulandı; mobil öncelikli, tek soru/ekran
  düzeni kuruldu.
- Metinlerde uzun tire ve "X değil Y" kalıbı kullanılmadı (bu dosya
  dahil tüm yazılan içerikte).

## Test Durumu

- `hizli/js/scoring.test.js`: 10/10 test geçiyor (`node hizli/js/scoring.test.js`).
- Tüm ziyaretçi akışı (intro → 42 soru → sonuç → e-posta formu → doğrulama
  hataları → deneme modu bitiş ekranı) Playwright ile 390x844 (telefon)
  ve 1280x900 (masaüstü) genişliklerinde uçtan uca test edildi.
- "Geri" navigasyonu ve sayfa yenilendiğinde kaldığı yerden devam etme
  (localStorage) ayrıca test edildi.
- n8n Code node'larının dördü de (Doğrula ve Anti-Spam, Hız Sınırı
  Kontrolü, Puanları Yeniden Hesapla, Rapor HTML Oluştur) Node.js ile
  izole çalıştırılıp hem sözdizimi hem çıktı doğruluğu açısından test
  edildi; puanlama sonucu `hizli/js/scoring.js` ile birebir karşılaştırıldı.
- n8n akışı, **gerçek bir n8n 2.50.20 kurulumuna içe aktarılıp yayınlanarak**
  (sahte yerel SMTP ve MailerLite sunucularına karşı) 6 senaryoyla uçtan
  uca canlı test edildi; sonuçlar (6/6 doğru satır, 12/12 doğru e-posta,
  3/3 doğru MailerLite çağrısı, reddedilen 3 isteğin hiçbir iz
  bırakmaması) `KURULUM.md`'de ayrıntılı listelenmiştir. Sadece gerçek
  bir SMTP/MailerLite hesabıyla canlı gönderim test edilemedi (bu ortamda
  erişim yok); mantık sahte sunucularla doğrulandı.

## PR İncelemesi Sonrası Düzeltmeler (Bu Depoyu Gerçek n8n'de Test Ederken Bulunanlar)

Önceki turda n8n'e hiç içe aktarılıp çalıştırılmamıştı; bu turda gerçek bir
n8n kurulup akış fiilen çalıştırılınca şu hatalar bulundu ve düzeltildi:

1. **Node adı uyuşmazlığı:** "Hız Sınırı Kontrolü" node'u `$('Dogrula ve
   Anti-Spam')` (ASCII, ğ harfi olmadan) referansı veriyordu; gerçek node
   adı "Doğrula ve Anti-Spam" (ğ ile). n8n'de bu referans sessizce
   bulunamaz hataları üretirdi. Düzeltildi ve bir regresyon testi eklendi.
2. **Data Table parametreleri yanlıştı:** `operation: "getRows"` diye bir
   işlem yok (doğrusu `"get"` + `returnAll: true`); `tableId` diye bir
   alan yok (doğrusu `dataTableId`, bir resourceLocator nesnesi:
   `{__rl:true, mode:"name", value:"..."}`). Bunlar gerçek n8n kaynak
   kodu incelenerek (bir alt-ajan aracılığıyla) doğrulandı ve düzeltildi.
3. **Boş sonuçta akış duruyordu:** "Son Başvuruları Getir" (Data Table
   `get`) eşleşen satır bulamadığında n8n o node'dan **sıfır öğe**
   döndürür ve varsayılan olarak sonraki node hiç çalışmaz. `alwaysOutputData: true`
   eklenerek (her n8n node'unda kullanılabilen genel bir ayar) bu
   engellendi; yeni bir e-posta ilk kez geldiğinde akışın durmaması
   sağlandı.
4. **Paralel dallanma kaynaklı veri kaybı:** "Başvuruyu Kaydet" (Data
   Table insert) ve "Ziyaretçiye Rapor Gönder" (Email) node'ları,
   çıktılarını KENDİ şekillerine (kaydedilen satır / gönderim sonucu)
   dönüştürüyor ve bu, zincirleme bağlı oldukları sonraki node'ların
   puanlama/bülten-onayı verisine erişimini kaybettiriyordu. Çözüm: bu
   iki node'u, verinin asıl kaynağından (sırasıyla "Puanları Yeniden
   Hesapla" ve "Rapor HTML Oluştur") **paralel** besleyip, hiçbir
   downstream node'un bunların çıktısına bağımlı olmamasını sağladık.
5. **MailerLite JSON gövdesi hiç gönderilmiyordu:** `jsonBody` alanı
   doluydu ama HTTP Request node'unda `specifyBody: "json"` eksikti; bu
   olmadan node varsayılan "Using Fields Below" moduna düşüp boş bir
   `{"":""}` gövdesi gönderiyordu. Ayrıca JSON gövdesi içinde tekil alan
   değerleri için n8n söz dizimi `"{{ifade}}"` şeklindedir (başında `=`
   OLMADAN); `="={{ifade}}"` yazılırsa değerin başına literal bir `=`
   karakteri eklenir. İkisi de düzeltilip gerçek bir MailerLite isteğiyle
   (sahte sunucuya karşı) doğru gövdeyle teyit edildi.
6. **Data Table node sürüm bağımlılığı:** İlk denemede kurulan n8n sürümü
   (1.123.112, "rc" etiketi) Data Table node'unu hiç tanımıyordu ("Install
   this node to use it" hatası); n8n 2.50.20'ye geçilince sorun kalktı.
   Bu bulgu `KURULUM.md`'ye not edildi.
