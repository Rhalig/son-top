// ==========================================================================
// SON TOP — 12 Mıntıka (Sectors) & Before-the-Call Sector Vignettes
// ==========================================================================

export const SECTORS = [
  {
    id: 1,
    name: 'Lüks Eşya',
    shortDesc: 'Mücevher, parfüm ve Başkent’in gözdeleri. Burada çocuklar daha kura çıkmadan arenaya hazırlanır.',
    strongPoint: 'Karizma ve güç',
    bonuses: { karizma: 2, guc: 1 },
    sponsorship: 14,
    knowledge: [],
    beforeScene: {
      title: 'Vitrinin arkası',
      text: 'Kura sabahından bir gün önce atölyenin arka odasında eski bir galip sana bakıyor. “Başkent yüzünü beğenmezse bileğin tek başına yetmez,” diyor.',
      choices: [
        {
          label: 'Kameraya nasıl bakılacağını çalış',
          hint: 'Karizma + Sponsorluk',
          effects: { karizma: 1, sponsorluk: 8 },
          outcome: 'Aynanın karşısında çeneni dik tutmayı öğreniyorsun. Korku yüzüne hiç uğramamış gibi görünüyor.'
        },
        {
          label: 'Antrenman salonunda ağırlık ve bıçak çalış',
          hint: 'Güç',
          effects: { guc: 1 },
          outcome: 'Avuçların su topluyor ama darbenin açısı oturuyor.'
        },
        {
          label: 'Diğer gönüllülerin zayıf noktalarını izle',
          hint: 'Gizlilik + Bilgi',
          effects: { gizlilik: 1, know: 'rakipZayiflik' },
          outcome: 'En iddialı olanın sol omuzunu koruduğunu fark ediyorsun. Bu detay arenada altın değerinde.'
        }
      ]
    }
  },
  {
    id: 2,
    name: 'Taş Ocakları ve Silah',
    shortDesc: 'Mermer, barış muhafızları ve ağır eğitim. Başkent’in en çok bahis oynadığı mıntıka.',
    strongPoint: 'Güç',
    bonuses: { guc: 3 },
    sponsorship: 12,
    knowledge: [],
    beforeScene: {
      title: 'Taş ocağı avlusu',
      text: 'Güneş tepeye çıkmadan önce avludaki silah rafının önünde duruyorsun. Herkesin gözü üzerinde; bu mıntıkada tereddüt affedilmez.',
      choices: [
        {
          label: 'Ağır mızrakla talim yap',
          hint: 'Güç',
          effects: { guc: 1, sponsorluk: 4 },
          outcome: 'Mızrağın dengesini kolunun uzantısı gibi hissediyorsun.'
        },
        {
          label: 'Kaya duvarına tırmanıp hız çalış',
          hint: 'Çeviklik',
          effects: { ceviklik: 1 },
          outcome: 'Taşın çatlakları parmaklarına yol gösteriyor. Ağırlığınla birlikte hız da kazanıyorsun.'
        },
        {
          label: 'Eski bir muhafızdan kanama durdurmayı öğren',
          hint: 'Şifacılık bilgisi',
          effects: { know: 'sifacilik' },
          outcome: 'Temiz bez, sıkı baskı ve soğukkanlılık. Kendi yaranı dikmeyi bile tarif ediyor.'
        }
      ]
    }
  },
  {
    id: 3,
    name: 'Teknoloji',
    shortDesc: 'Kablolar, devreler ve fabrikalar. Kaba kuvvetten çok zekâ ve düzenekle hayatta kalınır.',
    strongPoint: 'Hayatta kalma ve gizlilik',
    bonuses: { hayattaKalma: 1, gizlilik: 1 },
    sponsorship: 4,
    knowledge: ['tuzaklar'],
    beforeScene: {
      title: 'Gece vardiyası',
      text: 'Fabrika kapandıktan sonra bozuk bir sensör kutusunun başındasın. Arenadaki mayınların da aynı mantıkla çalıştığı fısıldanır.',
      choices: [
        {
          label: 'Oyun kurucuların tuzak mekanizmalarını incele',
          hint: 'Oyun kurucu bilgisi',
          effects: { know: 'oyunKurucular', hayattaKalma: 1 },
          outcome: 'Tetikleyici basınç plakalarının zayıf noktasını çözüyorsun.'
        },
        {
          label: 'Bakır telden sessiz bir ilmek hazırla',
          hint: 'Gizlilik',
          effects: { gizlilik: 1 },
          outcome: 'İki saniyede kurulan, görünmez bir tuzak düğümü artık ezberinde.'
        },
        {
          label: 'Yüksek iskelede denge ve hız çalış',
          hint: 'Çeviklik',
          effects: { ceviklik: 1 },
          outcome: 'Dar metal kirişlerde koşarken artık aşağı bakmıyorsun.'
        }
      ]
    }
  },
  {
    id: 4,
    name: 'Balıkçılık',
    shortDesc: 'Dalgalar, zıpkınlar ve tuzlu rüzgâr. Hem çevik hem de sponsorların gözünde cazip bir mıntıka.',
    strongPoint: 'Çeviklik ve güç',
    bonuses: { ceviklik: 2, guc: 1 },
    sponsorship: 9,
    knowledge: [],
    beforeScene: {
      title: 'İskele sabahı',
      text: 'Sis denizin üzerinden henüz kalkmadı. Tekneler kıyıya yanaşırken ağları toplaman gerekiyor.',
      choices: [
        {
          label: 'Zıpkın atışı çalış',
          hint: 'Çeviklik + Sponsorluk',
          effects: { ceviklik: 1, sponsorluk: 4 },
          outcome: 'Suyun kırılma açısını hesaplayıp hedefi tek seferde vuruyorsun.'
        },
        {
          label: 'Tuzlu sudan tatlı su damıtmayı öğren',
          hint: 'Su bulma bilgisi',
          effects: { know: 'suBulma' },
          outcome: 'Bir bez, güneş ve sabırla çiy bile toplanır. Susuzluk artık ilk korkun değil.'
        },
        {
          label: 'Ağır halatları tek başına çek',
          hint: 'Güç',
          effects: { guc: 1 },
          outcome: 'Omuzların yanıyor ama kolların demir gibi sertleşiyor.'
        }
      ]
    }
  },
  {
    id: 5,
    name: 'Enerji',
    shortDesc: 'Barajlar, türbinler ve karanlık tüneller. Gözden uzak kalmayı bilenlerin mıntıkası.',
    strongPoint: 'Gizlilik ve çeviklik',
    bonuses: { gizlilik: 2, ceviklik: 1 },
    sponsorship: 3,
    knowledge: [],
    beforeScene: {
      title: 'Türbin koridoru',
      text: 'Jeneratörlerin uğultusu her sesi yutuyor. Devriyeler geçerken gölgelerde kalmak burada günlük bir alışkanlık.',
      choices: [
        {
          label: 'Devriyelerin kör noktasından sessizce geç',
          hint: 'Gizlilik',
          effects: { gizlilik: 1 },
          outcome: 'Ayak sesini beton zeminde bile duyurmamayı başarıyorsun.'
        },
        {
          label: 'Bakım merdivenlerinden hızla tırman',
          hint: 'Çeviklik',
          effects: { ceviklik: 1 },
          outcome: 'Nefesin kesilmeden üç katı birkaç saniyede çıkıyorsun.'
        },
        {
          label: 'Kısa devre ve tuzak mantığını not et',
          hint: 'Tuzak bilgisi',
          effects: { know: 'tuzaklar' },
          outcome: 'Gergin bir telin ne zaman ses çıkaracağını, ne zaman ölümcül olacağını öğreniyorsun.'
        }
      ]
    }
  },
  {
    id: 6,
    name: 'Ulaşım',
    shortDesc: 'Raylar, istasyonlar ve sonu gelmeyen vagonlar. Hızlı hareket eden hayatta kalır.',
    strongPoint: 'Çeviklik ve hayatta kalma',
    bonuses: { ceviklik: 2, hayattaKalma: 1 },
    sponsorship: 2,
    knowledge: [],
    beforeScene: {
      title: 'Yük vagonları',
      text: 'Kura treni bile henüz gelmeden önce istasyonun arka hatlarında dolaşıyorsun. Herkesin acelesi var, kimse kimseye bakmıyor.',
      choices: [
        {
          label: 'Hareket eden vagonların arasından sıyrıl',
          hint: 'Çeviklik',
          effects: { ceviklik: 1 },
          outcome: 'Dar boşluklardan hız kesmeden geçmek senin için ikinci doğa.'
        },
        {
          label: 'İstasyon revirinde yaralılara yardım et',
          hint: 'Şifacılık bilgisi',
          effects: { know: 'sifacilik' },
          outcome: 'Enfeksiyon belirtilerini ve temiz sargı yöntemlerini kapıyorsun.'
        },
        {
          label: 'Kalabalığın arasında görünmez ol',
          hint: 'Gizlilik',
          effects: { gizlilik: 1 },
          outcome: 'Kimsenin dikkatini çekmeden bir odadan diğerine geçebiliyorsun.'
        }
      ]
    }
  },
  {
    id: 7,
    name: 'Kereste',
    shortDesc: 'Dev çam ormanları, baltalar ve reçine kokusu. Ağaçları ve sert darbeleri bilenlerin yeri.',
    strongPoint: 'Güç ve çeviklik',
    bonuses: { guc: 2, ceviklik: 1 },
    sponsorship: 3,
    knowledge: [],
    beforeScene: {
      title: 'Orman kenarı',
      text: 'Sabah ayazında devrilen bir çamın dallarını temizliyorsun. Orman burada hem ekmek hem de en iyi siperdir.',
      choices: [
        {
          label: 'Balta savurma ve hedef fırlatma çalış',
          hint: 'Güç',
          effects: { guc: 1 },
          outcome: 'Bileğin baltanın ağırlığını kusursuz yönetiyor.'
        },
        {
          label: 'Yüksek dallara tırmanıp iz sürmeyi dene',
          hint: 'Hayatta kalma',
          effects: { hayattaKalma: 1 },
          outcome: 'Yukarıdan bakınca ormanın bütün geçitleri harita gibi açılıyor.'
        },
        {
          label: 'Yenebilir kökleri ve reçineyi ayır',
          hint: 'Bitki bilgisi',
          effects: { know: 'bitkiler' },
          outcome: 'Hangi kabuğun yenebileceğini, hangi reçinenin yarayı kapatacağını ezberliyorsun.'
        }
      ]
    }
  },
  {
    id: 8,
    name: 'Tekstil',
    shortDesc: 'Tezgâhlar, iğneler ve uzun vardiyalar. Gösterişten uzak ama dikkatli ve kurnaz.',
    strongPoint: 'Gizlilik ve karizma',
    bonuses: { gizlilik: 2, karizma: 1 },
    sponsorship: 2,
    knowledge: [],
    beforeScene: {
      title: 'Dokuma atölyesi',
      text: 'Başkent subaylarının üniformaları bu tezgâhlardan çıkar. İnce işçilik, sabır ve soğukkanlılık ister.',
      choices: [
        {
          label: 'Kesik ve yaraları dikmeyi öğren',
          hint: 'Şifacılık bilgisi',
          effects: { know: 'sifacilik' },
          outcome: 'İğne tutan elin titremiyor. Derin bir kesiği kapatmak artık seni korkutmuyor.'
        },
        {
          label: 'Kumaş balyalarının arasında saklanma çalış',
          hint: 'Gizlilik',
          effects: { gizlilik: 1 },
          outcome: 'Kendi gölgeni bile saklamayı öğreniyorsun.'
        },
        {
          label: 'Müfettişle konuşup kendini fark ettir',
          hint: 'Karizma + Sponsorluk',
          effects: { karizma: 1, sponsorluk: 5 },
          outcome: 'Sözlerin ölçülü ve etkileyici. İnsanların seni dinlemesini sağlıyorsun.'
        }
      ]
    }
  },
  {
    id: 9,
    name: 'Tahıl',
    shortDesc: 'Sonsuz buğday tarlaları, güneş ve dayanıklılık. Açlıkla baş etmeyi bilenlerin mıntıkası.',
    strongPoint: 'Hayatta kalma ve güç',
    bonuses: { hayattaKalma: 2, guc: 1 },
    sponsorship: 1,
    knowledge: [],
    beforeScene: {
      title: 'Hasat sonu',
      text: 'Tarla kenarındaki değirmende son çuvallar taşınıyor. Güneş yakıcı, su kısıtlı.',
      choices: [
        {
          label: 'Su kanallarının ve nemli toprağın izini sür',
          hint: 'Su bulma bilgisi',
          effects: { know: 'suBulma' },
          outcome: 'Kuru toprakta bile suyun nereye saklandığını okuyabiliyorsun.'
        },
        {
          label: 'Ağır tahıl çuvallarını sırtla',
          hint: 'Güç',
          effects: { guc: 1 },
          outcome: 'Bacakların ve sırtın uzun yürüyüşlere hazır.'
        },
        {
          label: 'Yabani otlardan yenebilir olanları ayır',
          hint: 'Bitki bilgisi',
          effects: { know: 'bitkiler' },
          outcome: 'Aç kalmamak için gözünün önünde duran tohumları tanıyorsun.'
        }
      ]
    }
  },
  {
    id: 10,
    name: 'Hayvancılık',
    shortDesc: 'Meralar, bıçaklar ve soğukkanlılık. Can almayı da iz sürmeyi de erken yaşta öğrenirler.',
    strongPoint: 'Hayatta kalma ve güç',
    bonuses: { hayattaKalma: 2, guc: 1 },
    sponsorship: 1,
    knowledge: [],
    beforeScene: {
      title: 'Ağıl avlusu',
      text: 'Şafak sökmeden önce sürüleri ayırıyorsun. Bıçak kullanmak burada gündelik bir iş.',
      choices: [
        {
          label: 'Bıçak bileme ve hızlı kesim çalış',
          hint: 'Güç',
          effects: { guc: 1 },
          outcome: 'Elin bıçağa alışkın. Gerektiğinde tereddüt etmeyeceksin.'
        },
        {
          label: 'Yaralı bir hayvanın bakımına yardım et',
          hint: 'Şifacılık bilgisi',
          effects: { know: 'sifacilik' },
          outcome: 'Kanama ve ateşle nasıl başa çıkılacağını görüyorsun.'
        },
        {
          label: 'Çitteki ayak izlerini takip et',
          hint: 'Hayatta kalma',
          effects: { hayattaKalma: 1 },
          outcome: 'Kimin ne kadar süre önce geçtiğini tek bakışta anlıyorsun.'
        }
      ]
    }
  },
  {
    id: 11,
    name: 'Tarım ve Meyve Bahçeleri',
    shortDesc: 'Geniş meyve bahçeleri, sert muhafızlar ve doğayı ezbere bilen keskin gözler.',
    strongPoint: 'Çeviklik ve hayatta kalma',
    bonuses: { ceviklik: 2, hayattaKalma: 1 },
    sponsorship: 1,
    knowledge: ['bitkiler'],
    beforeScene: {
      title: 'Meyve bahçesi',
      text: 'Yüksek ağaçların tepesinde gün batımına kadar çalışıyorsun. Aşağıdaki muhafızlar her hareketi izliyor.',
      choices: [
        {
          label: 'Dallardan dallara sessizce geç',
          hint: 'Çeviklik + Gizlilik',
          effects: { ceviklik: 1 },
          outcome: 'Ağaç tepeleri senin için güvenli bir sığınak.'
        },
        {
          label: 'Ağaç gölgelerinde su biriktirme yerlerini belle',
          hint: 'Su bulma bilgisi',
          effects: { know: 'suBulma' },
          outcome: 'Sabah çiyini ve yağmur oluklarını nerede arayacağını biliyorsun.'
        },
        {
          label: 'Sığınak ve kapan kurmayı öğren',
          hint: 'Tuzak bilgisi',
          effects: { know: 'tuzaklar' },
          outcome: 'Basit bir dal ve iple küçük av yakalayabiliyorsun.'
        }
      ]
    }
  },
  {
    id: 12,
    name: 'Kömür',
    shortDesc: 'Madenler, toz ve açlık. Başkent’in en az bahis oynadığı mıntıka.',
    strongPoint: 'Hayatta kalma ve gizlilik',
    bonuses: { hayattaKalma: 2, gizlilik: 1 },
    sponsorship: 0,
    knowledge: [],
    beforeScene: {
      title: 'Madenin ağzı',
      text: 'Küçük bir göçük oldu. Bir sonraki vardiya gelmeden kayaları temizlemek için yardım gerekiyor.',
      choices: [
        {
          label: 'Aktarla birlikte yaralılara yardım et',
          hint: 'Şifacılık bilgisi',
          effects: { know: 'sifacilik' },
          outcome: 'Kömür tozunun içindeki kesikleri yıkayıp sarmayı öğreniyorsun. Elin şaşırtıcı derecede sakin.'
        },
        {
          label: 'Aşağı inip kaya taşı',
          hint: 'Güç',
          effects: { guc: 1 },
          outcome: 'Ciğerlerin toz doluyor ama kolların ağır yük altında pes etmiyor.'
        },
        {
          label: 'Dar yarıktan içeri süzül',
          hint: 'Gizlilik',
          effects: { gizlilik: 1 },
          outcome: 'Kimsenin sığamadığı boşluktan geçip yolu açıyorsun. Dar yerlerde paniklemiyorsun.'
        }
      ]
    }
  }
];

export const KNOWLEDGE_LABELS = {
  sifacilik: 'şifacılık',
  tuzaklar: 'tuzaklar',
  bitkiler: 'yenebilir bitkiler',
  oyunKurucular: 'Oyun Kurucuların hileleri',
  suBulma: 'su bulma',
  rakipZayiflik: 'favorilerin zayıf noktası',
  arazi: 'arena arazisi'
};

export const ITEM_LABELS = {
  sirtCantasi: 'sırt çantası',
  bicak: 'bıçak',
  yay: 'yay ve ok',
  mizrak: 'mızrak',
  matara: 'matara',
  ilac: 'Başkent merhemi',
  tel: 'tuzak teli',
  uykuTulumu: 'uyku tulumu',
  kuruYemek: 'kuru erzak'
};
