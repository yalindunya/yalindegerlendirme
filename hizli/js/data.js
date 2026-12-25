/**
 * Yalın Dünya - Hızlı Değerlendirme veri seti.
 * 21 konu başlığından 2'şer soru (42 soru), app/js/data.js içinden seçilmiştir.
 * Seçim gerekçesi ve metin düzeltmeleri için bkz. SORULAR.md.
 * SAMPLE_SCORES buraya taşınmamıştır (yeni ziyaretçi, sıfırdan başlar).
 */

const SCALE_LEVELS = [
  { value: 0, label: "Yok", description: "Bu konuda henüz bir çalışma yok veya tamamen baştan başlanacak." },
  { value: 1, label: "Başlangıç", description: "Dağınık, kişiye bağlı bazı uygulamalar var ama tutarlı değil." },
  { value: 2, label: "Kısmen var", description: "Bir yöntem var ama her yerde/her zaman uygulanmıyor." },
  { value: 3, label: "Büyük ölçüde var", description: "Sistematik şekilde uygulanıyor, küçük boşluklar olabilir." },
  { value: 4, label: "Tam oturmuş", description: "Yerleşmiş, düzenli izleniyor ve sürekli geliştiriliyor." },
];

// "Bizde uygulanmıyor" (N/A): bu soru bu firma için anlamlı değil. Ortalamaya katılmaz.
const NA_VALUE = "na";

const CATEGORIES = [
  {
    "id": "yonetim",
    "no": 1,
    "title": "Yönetim",
    "questions": [
      {
        "no": "1.1",
        "text": "Üst yönetimin sürekli gelişim aktivitelerine desteği ve katılımı var (Sunuş, ödül töreni, eğitim, iyileştirme faaliyetlerinin periyodik takibi, v.b. etkinliklere katılımı oranı-haftalık zaman %si)",
        "target": 3
      },
      {
        "no": "1.4",
        "text": "Şirket hedefleri gözden geçiriliyor ve aksiyonlar alınıyor",
        "target": 3
      }
    ]
  },
  {
    "id": "standart-is",
    "no": 2,
    "title": "Standart İş",
    "questions": [
      {
        "no": "2.1",
        "text": "İş tanımları işi yapanlar tarafından geliştiriliyor",
        "target": 2
      },
      {
        "no": "2.2",
        "text": "Operasyon talimatları her operatör tarafından anlaşılabilir ve doğru uygulanıyor",
        "target": 2
      }
    ]
  },
  {
    "id": "gorsel-yonetim",
    "no": 3,
    "title": "Görsel Yönetim",
    "questions": [
      {
        "no": "3.2",
        "text": "Performans göstergeleri (KPI) çalışma alanında takip ediliyor. Hedefler belirlenen periyotlarda gözden geçiriliyor, performansın gelişimi takip ediliyor (PDCA)",
        "target": 4
      },
      {
        "no": "3.7",
        "text": "Çalışanlarda 5S farkındalığı var, 5S eğitimi almışlar",
        "target": 2
      }
    ]
  },
  {
    "id": "surekli-gelisim-egitim",
    "no": 4,
    "title": "Sürekli Gelişim Eğitim",
    "questions": [
      {
        "no": "4.2",
        "text": "Çalışanlar için eğitim planlaması yapılıyor, planlanan kişi başı eğitim süresi takip ediliyor, eğitimler planlamalar dahilinde sürdürülüyor",
        "target": 2
      },
      {
        "no": "4.6",
        "text": "Çalışan değişim oranı takip ediliyor, hedefe uygunsuzluk durumunda aksiyonlar alınıyor",
        "target": 2
      }
    ]
  },
  {
    "id": "cekme-sistemi",
    "no": 5,
    "title": "Çekme Sistemi",
    "questions": [
      {
        "no": "5.1",
        "text": "Üretim hatlarında hammadde tedariğini sağlamak için çekme sistemi-Kanban kartları/metodolojisi kullanılıyor",
        "target": 2
      },
      {
        "no": "5.4",
        "text": "Operatörlere, çekme sistemi anlatılmış-eğitim verilmiş, Kanban kartlarını doğru kullanıyor (kartların ilgili yere konulması, boş kutuların yerleştirilmesi, teslimat rotaları...)",
        "target": 2
      }
    ]
  },
  {
    "id": "ds-lojistik",
    "no": 6,
    "title": "Dış Lojistik",
    "questions": [
      {
        "no": "6.1",
        "text": "Hammaddeler gerçek tüketim miktarlarına göre sipariş ediliyor",
        "target": 3
      },
      {
        "no": "6.2",
        "text": "Malzemeler, tedarikçilerden belirlenen zamanda alınıyor",
        "target": 2
      }
    ]
  },
  {
    "id": "depo-yonetimi",
    "no": 7,
    "title": "Depo Yönetimi",
    "questions": [
      {
        "no": "7.1",
        "text": "Depo alanı görsel olarak iyi düzenlenmiş (Yürüyüş yolları belirli, koridorlarda engeller yok, v.b.)",
        "target": 3
      },
      {
        "no": "7.2",
        "text": "Depoda stok seviyeleri ve uyarı verilmesi gereken limitler belirlenmiş.",
        "target": 3
      }
    ]
  },
  {
    "id": "tedarikci-secimi-yonetimi",
    "no": 8,
    "title": "Tedarikçi Seçimi Yönetimi",
    "questions": [
      {
        "no": "8.1",
        "text": "Make-buy ve stratejik satınalma kararları, kesin olarak tanımlanmış kriterlere göre yapılıyor.",
        "target": 2
      },
      {
        "no": "8.4",
        "text": "Tedarikçiyle iletişim kanalları açık ve istenilen zamanda ulaşabilmek mümkün. Parçaların siparişten-sevkiyata kadar olan süreleri biliniyor, tedarikçilerle tanımlanmış sevkiyat zamanları var.",
        "target": 2
      }
    ]
  },
  {
    "id": "yerinde-kalite",
    "no": 9,
    "title": "Yerinde Kalite",
    "questions": [
      {
        "no": "9.1",
        "text": "Yerinde Kalite Panosu var, günlük yerinde kalite iletişim toplantıları yapılıyor",
        "target": 2
      },
      {
        "no": "9.2",
        "text": "Fabrika/Hat/makine bazında hurda, rötuş, iade oranları biliniyor, hat yakınında panoda gösteriliyor, hedef dışındakiler için önlem alınıyor",
        "target": 2
      }
    ]
  },
  {
    "id": "surekli-iyilestirme",
    "no": 10,
    "title": "Sürekli İyileştirme",
    "questions": [
      {
        "no": "10.1",
        "text": "İş aktivitelerini değerlendirmek ve iyileştirmeleri yapmak için tanımlanmış standart bir proses var ve uygulanıyor.",
        "target": 2
      },
      {
        "no": "10.3",
        "text": "Sürekli iyileştirme planları, hedefleri ve amaçları belirlenmiş ve gerçekleştiriliyor.",
        "target": 2
      }
    ]
  },
  {
    "id": "problem-cozme",
    "no": 11,
    "title": "Problem Çözme",
    "questions": [
      {
        "no": "11.1",
        "text": "Problem Çözme yaklaşımı var ve çalışanlar sistematik olarak kullanıyorlar. Firma hedeflerine yönelik iyileştirme çalışmaları tanımlama metodolojisi var",
        "target": 3
      },
      {
        "no": "11.2",
        "text": "Firmada \"Problem Çözme Teknikleri\" eğitimleri planlanıyor, veriliyor",
        "target": 4
      }
    ]
  },
  {
    "id": "bakm",
    "no": 12,
    "title": "Bakım",
    "questions": [
      {
        "no": "12.1",
        "text": "Operatörün günlük temizlik, yağlama, bakım, ekipman kontrolü standartları var (otonom bakım seviyesi)",
        "target": 2
      },
      {
        "no": "12.6",
        "text": "Planlı bakımlar gerçekleştiriliyor, gerçekleşme oranı takip ediliyor",
        "target": 2
      }
    ]
  },
  {
    "id": "organizasyon-ve-ik",
    "no": 13,
    "title": "Organizasyon ve IK",
    "questions": [
      {
        "no": "13.1",
        "text": "Üretimdeki Hat Yönetimi organizasyonu tanımlı, IK tarafından yönetiliyor, geliştiriliyor",
        "target": 3
      },
      {
        "no": "13.5",
        "text": "Personel seçme ve yerleştirme süreci tanımlı, işe alımlarda kriterler belirlenmiş",
        "target": 2
      }
    ]
  },
  {
    "id": "is-guvenligi",
    "no": 14,
    "title": "İş Güvenliği",
    "questions": [
      {
        "no": "14.1",
        "text": "Yasal olarak verilmesi zorunlu olan İş Güvenliği eğitimleri tüm çalışanlara veriliyor",
        "target": 4
      },
      {
        "no": "14.3",
        "text": "Tüm firmada Risk Analizleri yapılıyor, analizler sonucunda aksiyonlar tanımlanıyor, prosesler iyileştiriliyor",
        "target": 4
      }
    ]
  },
  {
    "id": "toplant-ve-raporlama",
    "no": 15,
    "title": "Toplantı ve Raporlama",
    "questions": [
      {
        "no": "15.3",
        "text": "Firmada düzenli - rutin yapılan toplantıların listesi var mı? Herkes tarafından biliniyor mu?",
        "target": 4
      },
      {
        "no": "15.5",
        "text": "Standart toplantı tutanağı formu var mı? Herkes tarafından bilinip kullanılıyor mu?",
        "target": 4
      }
    ]
  },
  {
    "id": "cevre-ve-enerji-yonetimi",
    "no": 16,
    "title": "Çevre ve Enerji Yönetimi",
    "questions": [
      {
        "no": "16.1",
        "text": "Şirketin açıkça tanımlanmış bir çevre politikası var mı? Enerji yönetimi ve tasarrufuna yönelik özel bir politika var mı?",
        "target": 4
      },
      {
        "no": "16.5",
        "text": "Enerji tüketimi izleniyor ve yönetiliyor. Hangi enerji verimliliği projeleri hayata geçirildi?",
        "target": 3
      }
    ]
  },
  {
    "id": "erken-ekipman-yonetimi",
    "no": 17,
    "title": "Erken Ekipman Yönetimi",
    "questions": [
      {
        "no": "17.1",
        "text": "Her yeni ekipman alımı/üretimi söz konusu olduğunda FCNA (Fonksiyon/Maliyet/İhtiyaç Analizi) çalışması yapılıyor",
        "target": 2
      },
      {
        "no": "17.2",
        "text": "Analiz ve ekipman seçim aşamalarında mutlaka ilgili partilerin tümüyle (üretim, tasarım, bakım, yatırım vb.) birlikte çalışılıyor",
        "target": 2
      }
    ]
  },
  {
    "id": "performans-yonetimi",
    "no": 18,
    "title": "Performans Yönetimi",
    "questions": [
      {
        "no": "18.1",
        "text": "Şirket yıllık hedefleri tanımlanmış, takibi yapılıyor ve gerekli aksiyonların tanımlanması-gerçekleştirilmesi ile sistem iki yönlü çalışıyor",
        "target": 4
      },
      {
        "no": "18.4",
        "text": "Bireysel performans değerlendirme kriterleri belirlenmiş, uygulanıyor ve çıktıları kariyer planlaması, eğitim ihtiyaçlarının tanımlanmasında kullanılıyor",
        "target": 3
      }
    ]
  },
  {
    "id": "proje-ve-zaman-yonetimi",
    "no": 19,
    "title": "Proje ve Zaman Yönetimi",
    "questions": [
      {
        "no": "19.1",
        "text": "Proje Yönetimi için kullanılan bir araç tanımlı, adımların-aşamaların takibi için şirkette bu araç çalışanlar tarafından biliniyor ve kullanılıyor",
        "target": 4
      },
      {
        "no": "19.6",
        "text": "Projeler tamamlandığında, proje süresince yaşanılan problemler, hatalar ve zorluklardan öğrendiklerimiz kayıt altına alınıyor.",
        "target": 2
      }
    ]
  },
  {
    "id": "stratejik-planlama",
    "no": 20,
    "title": "Stratejik Planlama",
    "questions": [
      {
        "no": "20.5",
        "text": "Bütçe ve strateji planının örtüşmesi. Stratejideki hedeflere göre ciro artışı, proje bütçesi vb.",
        "target": 3
      },
      {
        "no": "20.6",
        "text": "Departman stratejileri tanımlı ve işliyor mu",
        "target": 2
      }
    ]
  },
  {
    "id": "urun-gelistirme",
    "no": 21,
    "title": "Ürün Geliştirme",
    "questions": [
      {
        "no": "21.1",
        "text": "Şirketin inovasyon hedefleri var, ölçümü yapılıyor, aksiyon planı var",
        "target": 4
      },
      {
        "no": "21.3",
        "text": "Müşteri geri bildirimleri ürün geliştirme sürecine dahil ediliyor. Pazar araştırması var ve ürün geliştirmeye entegre ediliyor",
        "target": 3
      }
    ]
  }
];
