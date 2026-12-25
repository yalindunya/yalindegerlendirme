/**
 * TASLAK: yayından önce Tülay Tek tarafından onaylanması gerekir (bkz. ONERILER.md).
 * n8n akışındaki Code node bu listenin bir kopyasını kullanır; burada da e-posta
 * şablonunu yerelde (ornek-rapor.html) önizlemek için tutulur.
 */
const ONERILER = {
  "yonetim": [
    "Üst yönetim için aylık düzenli bir gemba yürüyüşü takvimi oluşturun ve takip edin.",
    "Şirket hedeflerini her bölümde görünür bir panoya asıp aylık gözden geçirme toplantısı planlayın.",
  ],
  "standart-is": [
    "En sık tekrarlanan 3 operasyon için yazılı, görsel standart iş talimatı hazırlayın.",
    "Operatörlerle birlikte mevcut iş adımlarını gözden geçirip gereksiz hareketleri işaretleyin.",
  ],
  "gorsel-yonetim": [
    "Üretim alanına günlük hedef ve gerçekleşen değerleri gösteren bir pano kurup vardiya başında kısa bir toplantı yapın.",
    "Bir pilot alanda 5S uygulamasını başlatıp öncesi ve sonrası fotoğraflarla takip edin.",
  ],
  "surekli-gelisim-egitim": [
    "Çalışan başına yıllık eğitim saati hedefi belirleyip basit bir tabloda takip edin.",
    "Kritik operasyonlar için bir çoklu beceri (multi-skill) matrisi oluşturun.",
  ],
  "cekme-sistemi": [
    "En çok sorun yaşanan bir hat için basit bir kanban kart denemesi başlatın.",
    "Operatörlere kanban mantığını anlatan kısa bir oryantasyon eğitimi planlayın.",
  ],
  "ds-lojistik": [
    "En kritik 3 hammadde için gerçek tüketime dayalı sipariş miktarı hesaplama yöntemine geçin.",
    "Tedarikçilerle teslim zamanlarını yazılı olarak netleştirip bir takip tablosuna işleyin.",
  ],
  "depo-yonetimi": [
    "Depoda yürüyüş yollarını ve malzeme alanlarını bantlayıp görsel olarak sınırlandırın.",
    "Kritik malzemeler için min-max stok seviyesi belirleyip basit bir uyarı mekanizması kurun.",
  ],
  "tedarikci-secimi-yonetimi": [
    "Tedarikçi seçiminde kullanılacak temel kriterleri (kalite, fiyat, termin, iletişim) yazılı hale getirin.",
    "En kritik 3 tedarikçiyle iletişim ve sevkiyat protokolünü yazılı olarak netleştirin.",
  ],
  "yerinde-kalite": [
    "Hat yakınına günlük hurda ve iade oranının görüldüğü basit bir kalite panosu asın.",
    "Operatörlerin hata gördüğünde hattı durdurabileceği basit bir uyarı (andon) yöntemi tanımlayın.",
  ],
  "surekli-iyilestirme": [
    "Haftalık 30 dakikalık küçük bir kaizen veya öneri toplantısı başlatın.",
    "Çalışan önerilerini toplayacağınız basit bir öneri kutusu veya form oluşturun.",
  ],
  "problem-cozme": [
    "Ekibe temel bir problem çözme aracı (5 Neden veya basit PDCA) için kısa bir eğitim verin.",
    "Tekrar eden problemleri kaydedeceğiniz bir takip listesi oluşturun.",
  ],
  "bakm": [
    "Operatörler için günlük temizlik ve kontrol listesi (otonom bakım) hazırlayıp uygulamaya başlayın.",
    "Planlı bakım takvimi oluşturup gerçekleşme oranını aylık olarak takip edin.",
  ],
  "organizasyon-ve-ik": [
    "Kritik pozisyonlar için güncel görev tanımlarını yazılı hale getirin.",
    "Rotasyon ve terfi kriterlerini netleştirip çalışanlarla paylaşın.",
  ],
  "is-guvenligi": [
    "Yasal zorunlu iş güvenliği eğitimlerinin tamamlanma oranını bir tabloda takip edin.",
    "En riskli 3 alan için basit bir risk analizi yapıp aksiyonları yazılı hale getirin.",
  ],
  "toplant-ve-raporlama": [
    "Düzenli yapılan toplantıların listesini çıkarıp her birinin amacını ve süresini netleştirin.",
    "Standart bir toplantı tutanağı formu hazırlayıp tüm ekiplere tanıtın.",
  ],
  "cevre-ve-enerji-yonetimi": [
    "Şirketin çevre ve enerji konusundaki mevcut uygulamalarını kısa bir politika metni haline getirin.",
    "En çok enerji tüketen 2-3 ekipmanı belirleyip tüketimlerini izlemeye başlayın.",
  ],
  "erken-ekipman-yonetimi": [
    "Yeni ekipman alımlarında üretim, bakım ve tasarımın birlikte karar verdiği basit bir onay adımı ekleyin.",
    "Ekipman seçiminde alım fiyatıyla birlikte yaşam döngüsü maliyetini de değerlendiren bir kontrol listesi oluşturun.",
  ],
  "performans-yonetimi": [
    "Şirket hedeflerini departman hedeflerine bölüp her departmanın takip edeceği 2-3 gösterge belirleyin.",
    "Bireysel performans değerlendirme kriterlerini yazılı hale getirip çalışanlarla paylaşın.",
  ],
  "proje-ve-zaman-yonetimi": [
    "Projeler için ortak kullanılacak basit bir proje takip şablonu (Excel veya pano) oluşturun.",
    "Tamamlanan her projeden sonra kısa bir öğrenilen dersler notu almayı standart hale getirin.",
  ],
  "stratejik-planlama": [
    "Yıllık strateji hedeflerini bütçeyle birlikte tek bir sayfada özetleyin.",
    "Departman stratejilerinin şirket stratejisiyle uyumunu gözden geçirecek bir toplantı planlayın.",
  ],
  "urun-gelistirme": [
    "Ürün geliştirme sürecindeki adımları basit bir akış şeması haline getirin.",
    "Müşteri geri bildirimlerini toplayacağınız standart bir yöntem (form veya görüşme notu) oluşturun.",
  ],
};
