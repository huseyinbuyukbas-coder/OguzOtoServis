import { ServiceItem, ReviewItem, BeforeAfterItem, GalleryItem, FAQItem, ProcessStep, WhyUsPillar } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'kaporta-boya',
    title: 'Kaporta & Fırın Boya',
    shortDesc: 'Çizik, ezik, göçük, tampon ve kaporta hasarlarının fırınlı sistemde profesyonel onarımı.',
    fullDesc: 'Aracınızın sac aksamındaki ezilme, çizik, sürtme ve kaza kaynaklı hasarlar, orijinal mikron kalınlığına ve fabrika renk koduna birebir sadık kalınarak fırınlı boya kabininde onarılır.',
    features: [
      'Orijinal boya kodu ile %100 renk uyumu',
      'Tozsuz fırınlı oto boya kabini',
      'Çizik, sürtme ve lokal boya onarımı',
      'Birinci sınıf vernik ve astar uygulaması'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?q=80&w=1000&auto=format&fit=crop',
    badge: 'En Çok Tercih Edilen',
    whatsappMessage: 'Merhaba Oğuz Oto Servis, aracım için kaporta ve boya hizmeti hakkında bilgi ve fiyat almak istiyorum.'
  },
  {
    id: 'hasar-onarim',
    title: 'Hasar Onarım & Düzeltme',
    shortDesc: 'Kaza ve hasar sonrası araçların şasi, sac ve gövde detaylı kontrolü ile profesyonel onarımı.',
    fullDesc: 'Trafik kazaları veya dış etkenler sonucu meydana gelen büyük ve küçük ölçekli gövde deformasyonları uzman ekibimiz tarafından hassas ölçümlerle fabrika çizgilerine kavuşturulur.',
    features: [
      'Detaylı hasar ve şasi analizi',
      'Panel ve parça düzeltme / değişimi',
      'Güvenlik ve simetri kontrolü',
      'Hızlı ve güvenilir işlem süreci'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=800&auto=format&fit=crop',
    badge: 'Uzman Kadro',
    whatsappMessage: 'Merhaba Oğuz Oto Servis, kaza/hasar sonrası aracımın onarımı için detaylı bilgi ve fiyat almak istiyorum.'
  },
  {
    id: 'boyasiz-gocuk',
    title: 'Boyasız Göçük Düzeltme (PDR)',
    shortDesc: 'Uygun durumdaki göçüklerin aracın orijinal boyasına zarar vermeden özel aletlerle düzeltilmesi.',
    fullDesc: 'Dolu hasarları, kapı çarpmaları ve boyanın zarar görmediği göçükler; aracınızın orijinalliği ve değer kaybı yaşamaması için özel masaj çubukları ve vakumlu sistemle giderilir.',
    features: [
      'Aracın orijinal fabrika boyası korunur',
      'Ekspertizde değer kaybı oluşmaz',
      'Dolu hasarı ve park göçükleri onarımı',
      'Aynı gün içinde hızlı teslimat imkanı'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=800&auto=format&fit=crop',
    badge: 'Değer Kaybı Yok',
    whatsappMessage: 'Merhaba Oğuz Oto Servis, aracımda boyasız göçük düzeltme (PDR) işlemi yaptırmak istiyorum, bilgi alabilir miyim?'
  },
  {
    id: 'tampon-onarim',
    title: 'Tampon Onarım & Plastik Kaynak',
    shortDesc: 'Ön ve arka tamponlardaki çatlak, kırık, sürtme ve deformasyonların plastik kaynakla onarımı.',
    fullDesc: 'Pahalı yedek parça değişimine gerek kalmadan, çatlayan veya kırılan tamponlar özel plastik dolgu ve kaynak teknikleriyle güçlendirilip fırın boyasıyla sıfır kondisyona getirilir.',
    features: [
      'Plastik ve fiber kaynak teknolojisi',
      'Tırnak ve montaj ayağı tamiratı',
      'Lokal veya komple tampon boyama',
      'Ekonomik ve garantili tamir çözümü'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=800&auto=format&fit=crop',
    whatsappMessage: 'Merhaba Oğuz Oto Servis, aracımın tampon onarımı ve boyama işlemi hakkında fiyat almak istiyorum.'
  },
  {
    id: 'pasta-cila',
    title: 'Pasta & Cila / Seramik Kaplama',
    shortDesc: 'Aracın boya yüzeyindeki kılcal çiziklerin giderilmesi, derin parlaklık ve boya koruma.',
    fullDesc: 'Güneş yanığı başlangıçları, fırça çizikleri ve matlaşmış yüzeyler çok aşamalı pasta-hare giderme işlemiyle pürüzsüzleştirilir; yüksek kaliteli koruyucu cila ile cam parlaklığı sağlanır.',
    features: [
      'Girdap ve fırça çiziklerinin %90+ yok edilmesi',
      'Derin ıslak görünüm ve renk canlandırma',
      'UV ve dış etkenlere karşı boya koruma',
      'Su ve kir itici hidrofobik etki'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=800&auto=format&fit=crop',
    badge: 'Göz Alıcı Parlaklık',
    whatsappMessage: 'Merhaba Oğuz Oto Servis, pasta cila ve boya koruma uygulaması için detay ve fiyat öğrenmek istiyorum.'
  },
  {
    id: 'jant-boyama',
    title: 'Jant Boyama & Yenileme',
    shortDesc: 'Kaldırım sürtmesi, çizik ve solmuş jantların profesyonel zımpara ve fırın boya ile yenilenmesi.',
    fullDesc: 'Jant kenarlarındaki sürtme izleri ve renk solmaları kumlama/zımparalama sonrası ısıya dayanıklı özel fırın boyaları ve piano black, gunmetal, gümüş seçenekleriyle yenilenir.',
    features: [
      'Kaldırım sürtmesi ve derin çizik dolgusu',
      'Isıya ve balata tozuna dayanıklı fırın boya',
      'Mat, parlak, gunmetal ve özel renk seçenekleri',
      '4 jant takım yenileme avantajı'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1551522435-a13afa10f103?q=80&w=800&auto=format&fit=crop',
    whatsappMessage: 'Merhaba Oğuz Oto Servis, jant boyama ve çizik tamiri hizmetiniz için bilgi almak istiyorum.'
  },
  {
    id: 'detayli-temizlik',
    title: 'Detaylı İç Temizlik & Hijyen',
    shortDesc: 'Koltuk, tavan, taban halısı, bagaj ve havalandırma kanallarının profesyonel antibakteriyel temizliği.',
    fullDesc: 'Araç içinin tüm tekstil, deri ve plastik aksamı sıcak buhar ve özel pH nötr temizleyicilerle derinlemesine arındırılır; lekeler, kötü kokular ve bakteriler yok edilir.',
    features: [
      'Koltuk ve döşeme vakumlu sıcak ekstraksiyon',
      'Tavan sarkıtmadan hassas temizlik',
      'Deri temizleme & besleyici bakım kremi',
      'Ozon ile antibakteriyel koku giderme'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=800&auto=format&fit=crop',
    badge: 'Hijyenik Bakım',
    whatsappMessage: 'Merhaba Oğuz Oto Servis, aracım için detaylı iç temizlik ve kuaför hizmeti hakkında bilgi almak istiyorum.'
  },
  {
    id: 'mekanik-servis',
    title: 'Mekanik Servis & Periyodik Bakım',
    shortDesc: 'Motor, fren sistemi, süspansiyon, yağ/filtre değişimi ve genel mekanik kontrol/onarım.',
    fullDesc: 'Aracınızın güvenli sürüşü için periyodik yağ ve filtre değişimleri, balata ve disk bakımları, ön takım ve süspansiyon kontrolleri titiz usta ellerde gerçekleştirilir.',
    features: [
      'Motor yağı, hava, polen ve yakıt filtresi bakımı',
      'Fren diski, balata ve hidrolik kontrolü',
      'Ön takım, amortisör ve alt takım muayenesi',
      'Arıza tespiti ve mekanik onarım'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1000&auto=format&fit=crop',
    whatsappMessage: 'Merhaba Oğuz Oto Servis, mekanik bakım ve periyodik servis hakkında bilgi ve fiyat almak istiyorum.'
  }
];

export const WHY_US_PILLARS: WhyUsPillar[] = [
  {
    id: 'usta-iscilik',
    title: 'Usta İşçilik',
    description: 'Yılların tecrübesine sahip uzman ekibimizle aracınızın her detayına özen gösteriyor, fabrika standartlarında işçilik sunuyoruz.',
    iconName: 'Wrench',
    highlightText: 'Titiz & Kusursuz'
  },
  {
    id: 'hizli-teslimat',
    title: 'Hızlı & Zamanında Teslimat',
    description: 'Müşteri yorumlarında en çok övgü alan özelliğimiz: Aracınızı söz verdiğimiz günde ve saatte eksiksiz teslim ediyoruz.',
    iconName: 'Clock',
    highlightText: 'Söz Verilen Saatte'
  },
  {
    id: 'seffaf-iletisim',
    title: 'Şeffaf İletişim & Dürüstlük',
    description: 'Aracınıza yapılacak tüm işlemleri adım adım fotoğraf veya video ile paylaşıyor, sürpriz masraf çıkarmıyoruz.',
    iconName: 'ShieldCheck',
    highlightText: 'Net Bilgilendirme'
  },
  {
    id: 'uygun-fiyat',
    title: 'Uygun Fiyat & Yüksek F/P',
    description: 'Piyasa koşullarında en iyi malzeme ve üstün işçiliği, bütçenizi yormayan dürüst fiyat politikasıyla buluşturuyoruz.',
    iconName: 'BadgePercent',
    highlightText: 'Fiyat / Performans'
  },
  {
    id: 'musteri-memnuniyeti',
    title: '98+ Google Yorumu & 4.8 Puan',
    description: 'Müşterilerimizin memnuniyeti en büyük referansımızdır. Google ve sosyal medyada gerçek kullanıcı takdirine sahibiz.',
    iconName: 'Star',
    highlightText: '4.8 / 5.0 Memnuniyet'
  },
  {
    id: 'cozum-odakli',
    title: 'Çözüm Odaklı Yaklaşım',
    description: 'Gereksiz parça değişimine yönlendirmek yerine sorunu doğru tespit edip en mantıklı ve sağlam onarım yolunu uyguluyoruz.',
    iconName: 'CheckCircle2',
    highlightText: 'Doğru Teşhis'
  }
];

export const GOOGLE_REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Murat Yıldız',
    rating: 5,
    timeAgo: '1 hafta önce',
    text: 'İşçilik gerçekten kusursuz, en ince detayına kadar çok güzel çalışılmış. Kapıdaki sürtme hasarı hiç belli olmuyor. Emeğinize sağlık.',
    category: 'kaporta',
    serviceType: 'Kaporta & Boya Onarımı',
    verified: true
  },
  {
    id: 'rev-2',
    author: 'Emre Karaca',
    rating: 5,
    timeAgo: '2 hafta önce',
    text: 'Güler yüzlü işinin ehli, işinde 10 numara usta. Aracımı gönül rahatlığıyla bıraktım, sonuç beklediğimden bile temiz çıktı.',
    category: 'usta',
    serviceType: 'Hasar Onarım & Servis',
    verified: true
  },
  {
    id: 'rev-3',
    author: 'Serkan Demir',
    rating: 5,
    timeAgo: '3 hafta önce',
    text: 'En kısa sürede temiz işçilikle aracımı teslim aldım. Zaman konusunda çok hassaslar, söz verdikleri gün hazır ettiler.',
    category: 'hizli',
    serviceType: 'Tampon Boyama & Onarım',
    verified: true
  },
  {
    id: 'rev-4',
    author: 'Ahmet Çelik',
    rating: 5,
    timeAgo: '1 ay önce',
    text: 'Oğuz usta sağolsun aracımı hızlı, sorunsuzca halletti ve teslim etti. Fiyat konusunda da çok yardımcı oldu, teşekkürler.',
    category: 'usta',
    serviceType: 'Boyasız Göçük & Kaporta',
    verified: true
  },
  {
    id: 'rev-5',
    author: 'Burak Yalçın',
    rating: 5,
    timeAgo: '1 ay önce',
    text: 'İşçilik mükemmel, titizlikle en iyi şekilde işlerini yapıyorlar. Pasta cila sonrası araba bayiden yeni çıkmış gibi parlıyor.',
    category: 'cila',
    serviceType: 'Pasta Cila & Detaylı Temizlik',
    verified: true
  },
  {
    id: 'rev-6',
    author: 'Hakan Şen',
    rating: 5,
    timeAgo: '2 ay önce',
    text: 'Gönül rahatlığıyla aracınızı bırakabilirsiniz. Bahçelievler bölgesinde işini bu kadar düzgün yapan ender esnaflardan biri.',
    category: 'hizmet',
    serviceType: 'Gövde Onarım',
    verified: true
  },
  {
    id: 'rev-7',
    author: 'Okan Taş',
    rating: 5,
    timeAgo: '2 ay önce',
    text: 'Uygun fiyat. Hızlı ve kaliteli işçilik. Ön tampon kırığını kaynakla sıfır gibi yaptılar, parça değişimi masrafından kurtuldum.',
    category: 'kaporta',
    serviceType: 'Tampon Plastik Kaynak & Boya',
    verified: true
  },
  {
    id: 'rev-8',
    author: 'Tolga Aydın',
    rating: 5,
    timeAgo: '3 ay önce',
    text: 'İşinde uzman. Çözüm odaklı hızlı bir ekip var. Yapılacak işlemleri baştan açık açık anlattılar, kafamda hiç soru işareti kalmadı.',
    category: 'hizmet',
    serviceType: 'Periyodik Bakım & Kaporta',
    verified: true
  },
  {
    id: 'rev-9',
    author: 'Kadir Yılmaz',
    rating: 5,
    timeAgo: '4 ay önce',
    text: 'Kaporta boya işi varsa kesinlikle tercih edebilirsiniz. Renk tonu tam tuttu, mikronu da orijinal seviyede bıraktılar. 10/10.',
    category: 'kaporta',
    serviceType: 'Lokal Fırın Boya',
    verified: true
  }
];

export const BEFORE_AFTER_DATA: BeforeAfterItem[] = [
  {
    id: 'ba-1',
    title: 'Çamurluk ve Kapı Hasarı Onarımı',
    category: 'Kaporta & Boya',
    description: 'Sürtme ve ezilme sonucu deforme olan çamurluk ve kapı saçı düzeltilip fırın boyasıyla fabrikasyon haline getirildi.',
    beforeImage: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=900&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=900&auto=format&fit=crop',
    details: ['Sac düzeltme & hat ayarlama', 'Tozsuz fırın boya', 'Fabrika renk kodu uyumu', '2 gün içinde teslim']
  },
  {
    id: 'ba-2',
    title: 'Ön Tampon Çatlak & Boya Yenileme',
    category: 'Tampon Onarımı',
    description: 'Kaldırım çarpması kaynaklı kırılan ön tampon plastik kaynak ile birleştirildi, astar ve fırın boya ile kusursuz teslim edildi.',
    beforeImage: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=900&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=900&auto=format&fit=crop',
    details: ['Plastik kaynak dolgusu', 'Tırnak tamiratı', 'Lokal fırın boya', 'Sıfır parça masrafından tasarruf']
  },
  {
    id: 'ba-3',
    title: 'Kapı Boyasız Göçük Düzeltme (PDR)',
    category: 'Boyasız Göçük',
    description: 'Otopark sürtmesi ve darbe nedeniyle oluşan derin göçük aracın orijinal boyasına hiç dokunulmadan vakum ve masajla düzeltildi.',
    beforeImage: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=900&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=900&auto=format&fit=crop',
    details: ['Orijinal boya korundu', 'Ekspertiz değer kaybı sıfır', 'Özel masaj tekniği', 'Aynı gün teslimat']
  },
  {
    id: 'ba-4',
    title: 'Ağır Çizik Giderme & Pasta Cila',
    category: 'Pasta Cila',
    description: 'Yıkama fırçaları ve dış etkenlerle matlaşan kaporta yüzeyi 3 kademeli pasta cila ile canlandırılıp ayna efektine kavuşturuldu.',
    beforeImage: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=900&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=900&auto=format&fit=crop',
    details: ['Hare ve kılcal çizik giderme', 'Yüksek parlaklık & ayna efekti', 'Boya koruyucu cila', 'Su itici koruma']
  },
  {
    id: 'ba-5',
    title: 'Alaşım Jant Çizik Tamiri & Fırın Boya',
    category: 'Jant Boyama',
    description: 'Kaldırıma sürtülen ve verniği soyulan alüminyum alaşım jantlar kumlama yapılarak piano black & gümüş fırın boyasıyla yenilendi.',
    beforeImage: 'https://images.unsplash.com/photo-1551522435-a13afa10f103?q=80&w=900&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?q=80&w=900&auto=format&fit=crop',
    details: ['Kenar sürtme dolgusu', 'Isıya dayanıklı astar & boya', 'Parlak vernik son kat', 'Takım yenileme']
  },
  {
    id: 'ba-6',
    title: 'Detaylı İç Koltuk & Döşeme Temizliği',
    category: 'Detaylı Temizlik',
    description: 'Koltuklardaki derin kahve/su lekeleri ve yerleşmiş kirler sıcak ekstraksiyon vakumu ve antibakteriyel buharla ilk günkü haline getirildi.',
    beforeImage: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=900&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=900&auto=format&fit=crop',
    details: ['Sıcak vakum ekstraksiyonu', 'Antibakteriyel hijyen', 'Deri & plastik besleme', 'Koku eliminasyonu']
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Fırınlı Boya Kabini İşlemi',
    category: 'boya',
    imageUrl: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?q=80&w=1000&auto=format&fit=crop',
    description: 'Tozsuz fırın ortamında kusursuz boya ve vernik uygulaması.'
  },
  {
    id: 'gal-2',
    title: 'Kaporta Sac Düzeltme & Hizalama',
    category: 'kaporta',
    imageUrl: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=900&auto=format&fit=crop',
    description: 'Lazerli ölçüm ve el işçiliği ile fabrika hatlarının yeniden kazandırılması.'
  },
  {
    id: 'gal-3',
    title: 'Pasta Cila Sonrası Ayna Efekti',
    category: 'cila',
    imageUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=900&auto=format&fit=crop',
    description: 'Çok aşamalı polisaj uygulaması sonrası derin parlaklık.'
  },
  {
    id: 'gal-4',
    title: 'Hasarlı Araç Gövde Onarımı',
    category: 'hasar',
    imageUrl: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=900&auto=format&fit=crop',
    description: 'Gövde panel onarımı ve titiz montaj süreci.'
  },
  {
    id: 'gal-5',
    title: 'Detaylı İç Temizlik & Deri Bakımı',
    category: 'temizlik',
    imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=900&auto=format&fit=crop',
    description: 'Hijyenik iç mekan, lekesiz döşemeler ve koruyucu bakım.'
  },
  {
    id: 'gal-6',
    title: 'Fren Balatası & Disk Değişimi',
    category: 'servis',
    imageUrl: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1000&auto=format&fit=crop',
    description: 'Fren balatası değişimi, disk taşlama ve fren hidroliği bakımı.'
  },
  {
    id: 'gal-7',
    title: 'Tampon Plastik Onarım & Boyama',
    category: 'kaporta',
    imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=900&auto=format&fit=crop',
    description: 'Kırık tamponların orijinal mukavemetinde onarılması.'
  },
  {
    id: 'gal-8',
    title: 'Jant Yenileme & Boyama',
    category: 'boya',
    imageUrl: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?q=80&w=900&auto=format&fit=crop',
    description: 'Çiziksiz ve fırın boyalı özel jant kaplaması.'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Aracınızı İnceliyoruz',
    description: 'Aracınızın mevcut hasar durumunu, kaporta, boya veya mekanik ihtiyacını atölyemizde ya da WhatsApp fotoğraflarınız üzerinden detaylı şekilde değerlendiriyoruz.',
    highlights: ['Ücretsiz ön ekspertiz', 'Doğru hasar tespiti', 'Orijinallik koruma planı']
  },
  {
    stepNumber: '02',
    title: 'Yapılacak İşlemleri Belirliyoruz',
    description: 'Gerekli onarım yöntemleri, malzeme seçimi, işlem süresi ve net fiyatlandırma hakkında size şeffaf ve anlaşılır bilgi veriyoruz; onayınız olmadan işe başlamıyoruz.',
    highlights: ['Net ve dürüst fiyat', 'Zaman planı taahhüdü', 'Şeffaf parça / onarım onayı']
  },
  {
    stepNumber: '03',
    title: 'Profesyonel Usta İşçiliği',
    description: 'Belirlenen işlemleri kaliteli malzeme, fırınlı boya kabini ve titiz el işçiliğiyle yürütüyoruz. Gerekli aşamalarda fotoğraf ve durum bilgilendirmesi yapıyoruz.',
    highlights: ['1. sınıf sarf malzeme', 'Tozsuz fırın boya', 'Özenli panel düzeltme']
  },
  {
    stepNumber: '04',
    title: 'Son Kontrol & Güvenle Teslim',
    description: 'İşlemler tamamlandıktan sonra renk uyumu, yüzey pürüzsüzlüğü ve montaj kontrollerini yapıp aracınızı temiz şekilde, söz verdiğimiz zamanda teslim ediyoruz.',
    highlights: ['Kalite & renk kontrolü', 'Yüzey temizliği', 'Memnuniyet garantili teslim']
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Kaporta boya işlemleri ne kadar sürer?',
    answer: 'İşlem süresi hasarın büyüklüğüne, boyanacak parça sayısına ve kuruma sürelerine göre değişiklik gösterir. Lokal boya ve küçük göçükler genellikle aynı gün veya 24 saatte tamamlanırken, daha kapsamlı hasar onarımları ve parça düzeltmeleri ortalama 2-4 iş günü sürebilmektedir. Aracınızı inceledikten sonra size kesin ve net bir teslim saati bildiriyoruz.'
  },
  {
    id: 'faq-2',
    question: 'Tampon onarımı ve plastik tamiri yapıyor musunuz?',
    answer: 'Evet. Ön ve arka tamponlardaki sürtmeler, derin çizikler, kırıklar ve çatlaklar plastik kaynak teknolojisi ve montaj ayağı tamiratıyla onarılmaktadır. Çoğu durumda pahalı yeni tampon değişimi gerekmeksizin orijinal parçanız sıfır kondisyona getirilir.'
  },
  {
    id: 'faq-3',
    question: 'Boyasız göçük düzeltme (PDR) yapıyor musunuz?',
    answer: 'Evet. Aracınızın boyasının çatlamadığı veya dökülmediği dolu hasarları, otopark sürtmeleri ve kapı çarpmaları özel vakum ve masaj çubukları ile düzeltilir. Bu sayede aracınızın orijinal fabrikasyon boyası korunur ve ekspertizde değer kaybı oluşmaz.'
  },
  {
    id: 'faq-4',
    question: 'Hasarlı araç onarımı yapıyor musunuz?',
    answer: 'Evet. Kazalı ve gövde hasarı almış araçların kaporta sac doğrultma, şasi kontrolü, parça montajı ve komple fırın boya işlemleri profesyonel ekipman ve usta ellerle titizlikle yürütülmektedir.'
  },
  {
    id: 'faq-5',
    question: 'Pasta cila ve boya koruma hizmetiniz var mı?',
    answer: 'Evet. Aracın vernik yüzeyindeki hare, girdap, yıkama fırçası çizikleri ve matlaşmalar çok aşamalı polisaj uygulamasıyla giderilmekte; ardından uzun ömürlü koruyucu cila uygulanarak derin ayna parlaklığı kazandırılmaktadır.'
  },
  {
    id: 'faq-6',
    question: 'Detaylı araç iç temizliği yapıyor musunuz?',
    answer: 'Evet. Koltuklar, taban halısı, tavan döşemesi, kapı panelleri, torpido ve bagaj bölgesi sıcak buharlı ekstraksiyon makineleri ve antibakteriyel temizlik ürünleriyle derinlemesine arındırılır, leke ve kötü kokular giderilir.'
  },
  {
    id: 'faq-7',
    question: 'Fiyat almak için aracı mutlaka getirmek gerekiyor mu?',
    answer: 'Aracınızı servisimize getirip yüz yüze usta gözüyle inceletmeniz en doğru sonucu verir. Ancak dilerseniz WhatsApp üzerinden hasarlı bölgenin farklı açılardan çekilmiş net fotoğraflarını veya kısa bir videosunu göndererek de ön bilgi ve tahmini fiyat alabilirsiniz.'
  },
  {
    id: 'faq-8',
    question: 'WhatsApp üzerinden fotoğraf göndererek bilgi alabilir miyim?',
    answer: 'Kesinlikle! 0539 561 43 04 numaralı WhatsApp hattımıza hasarlı parçanın fotoğraflarını ve araç marka/modelinizi ilettiğinizde Oğuz Usta durumu inceleyip size hızlıca geri dönüş yapacaktır.'
  }
];
