// ==========================================================================
// SON TOP — 7 Arenas, 60s Countdown, Bloodbath, Survival Events, Feast & Finale
// ==========================================================================

export const ARENAS = [
  {
    id: 'orman',
    name: 'Göl Ormanı',
    intro: 'Sık çam ağaçları, sisli bir göl ve geniş çayırlık. Saklanacak yer bol ama geceleri ayaz kemiklere işler.',
    hazardTitle: 'Orman yangını duvarı',
    hazardText: 'Gökyüzü turuncuya dönüyor. Oyun Kurucular kuzey yamacında yapay bir alev duvarı başlattı; rüzgâr dumanı üzerine sürüklüyor.',
    waterDrain: 19,
    foodDrain: 16
  },
  {
    id: 'zirve',
    name: 'Donmuş Zirveler',
    intro: 'Karlı kayalıklar, keskin buz rüzgârı ve donmuş dereler. Soğuk, rakipler kadar ölümcül.',
    hazardTitle: 'Tipi bastırıyor',
    hazardText: 'Görüş mesafesi üç metreye düşüyor. Rüzgâr yüzünü keserken uzaktan bir top atışı yankılanıyor.',
    waterDrain: 17,
    foodDrain: 22
  },
  {
    id: 'bataklik',
    name: 'Sisli Bataklık',
    intro: 'Diz boyu çamur, zehirli sinekler ve yoğun sis. Nereye bastığını görmezsen bataklık yutar.',
    hazardTitle: 'Asit sisi',
    hazardText: 'Ağaçların arasından sarımtırak, yakıcı bir sis tabakası süzülüyor. Kuş sesleri bir anda kesiliyor.',
    waterDrain: 18,
    foodDrain: 18
  },
  {
    id: 'ada',
    name: 'Volkanik Ada',
    intro: 'Siyah bazalt kayalar, kükürt buharı ve çevresi tuzlu denizle kaplı dar bir kıyı.',
    hazardTitle: 'Zemin kaynıyor',
    hazardText: 'Ayaklarının altındaki çatlaklardan sıcak buhar fışkırıyor. Kıyıda sığınacak kuru kayalar hızla daralıyor.',
    waterDrain: 23,
    foodDrain: 18
  },
  {
    id: 'harabe',
    name: 'Harabe Şehir',
    intro: 'Yıkık beton kuleler, kırık camlar ve yankılanan dar sokaklar. Her köşe başı pusu kokuyor.',
    hazardTitle: 'Çöken geçit',
    hazardText: 'Üst katlardan taşlar dökülüyor; Oyun Kurucular merkezdeki binaları kontrollü olarak indiriyor.',
    waterDrain: 20,
    foodDrain: 19
  },
  {
    id: 'kanyon',
    name: 'Sular Kanyonu',
    intro: 'Dik kızıl kayalıklar ve tabanından hızla akan gür bir nehir. Yukarıda güneş yakar, aşağıda akıntı affetmez.',
    hazardTitle: 'Ani sel dalgası',
    hazardText: 'Kanyonun derinliklerinden gök gürültüsü gibi bir uğultu geliyor. Nehir saniyeler içinde yükseliyor.',
    waterDrain: 16,
    foodDrain: 19
  },
  {
    id: 'col',
    name: 'Tuz Çölü',
    intro: 'Göz kamaştıran beyaz tuz düzlükleri, kavurucu güneş ve tek bir gölge bile olmayan ufuk. Burada su altından değerlidir.',
    hazardTitle: 'Kum ve tuz fırtınası',
    hazardText: 'Ufuk kararıyor. Tuz kristalleri rüzgârla jilet gibi savruluyor; nefes almak bile zorlaşıyor.',
    waterDrain: 28,
    foodDrain: 19
  }
];

export function getPlatformScene(state) {
  return {
    eyebrow: 'ARENA · 60 SANİYE',
    title: 'Metal plaka',
    text: `Cam tüp yükseliyor. Güneş gözünü yakıyor: ${state.arena.name}. ${state.arena.intro} Ortada altın renkli Boynuz ve yığılı malzemeler parlıyor. Dev sayaç 60’tan geriye sayıyor. Plakadan erken inersen altındaki mayın seni parçalar.`,
    choices: [
      {
        label: 'Arazinin yüksek noktalarını ve su izlerini hızlıca tara',
        hint: 'Arazi bilgisi kazan · Hayatta kalma +1',
        run: (s, eng) => {
          eng.addKnowledge('arazi');
          eng.modStat('hayattaKalma', 1);
          return 'Gözlerin Boynuz’daki silahlardan çok ufuktaki sırtlara ve yeşil vadilere kilitleniyor. Kaçış yönünü saniyeler içinde çiziyorsun.';
        }
      },
      {
        label: 'Kenardaki en yakın sırt çantasına odaklan, dizlerini kır',
        hint: 'Çeviklik +1 · Kan banyosu avantajı',
        run: (s, eng) => {
          eng.modStat('ceviklik', 1);
          return 'Yirmi adım ötede koyu renkli küçük bir sırt çantası duruyor. Nefesini sayaca uyduruyorsun: üç, iki, bir…';
        }
      },
      {
        label: 'Rakiplerin gözlerine bak, kimlerin merkeze koşacağını çöz',
        hint: 'Gizlilik +1',
        run: (s, eng) => {
          eng.modStat('gizlilik', 1);
          return '1. ve 2. Mıntıka’nın favorileri doğrudan merkeze kilitlenmiş. Çoğu yarışmacı ise arkaya dönmeye hazır. Gong için hazırsın.';
        }
      }
    ]
  };
}

export function getBloodbathScene(state) {
  return {
    eyebrow: 'ARENA · KAN BANYOSU',
    title: 'Gong',
    text: 'Metalik gong sesi bütün arenada yankılanıyor. Yirmi dört kişi aynı anda harekete geçiyor. Çığlıklar, metal sesi ve ilk top atışları saniyeler içinde birbirine karışıyor.',
    sound: 'gong',
    choices: [
      {
        label: 'Hiç arkana bakmadan doğrudan araziye koş',
        hint: 'En güvenli yol · Eşya yok · Su ve yemek kaybı',
        run: (s, eng) => {
          const dead = 5 + Math.floor(eng.rng() * 4);
          eng.killOthers(dead);
          eng.modMeter('su', -18);
          eng.modMeter('yemek', -14);
          if (!eng.statCheck('ceviklik', 4)) {
            eng.modMeter('can', -14);
            return `Arkandan ${dead} top atışı yankılanıyor. Kaçarken fırlatılan bir taş bacağını sıyırıyor (-14 Can); elin boş ve susuz başladın.`;
          }
          eng.addDiary(true, 'Kan banyosundan yara almadan çıktın');
          return `Arkandan art arda ${dead} top atışı yankılanıyor. Ellerin boş, suyun ve erzağın yok ama nefesin hâlâ yerinde.`;
        }
      },
      {
        label: 'Kenardaki sırt çantasını kap ve hızla uzaklaş',
        hint: 'Zor çeviklik testi · Sırt çantası + Matara / Bıçak',
        run: (s, eng) => {
          const dead = 6 + Math.floor(eng.rng() * 3);
          eng.killOthers(dead);
          if (eng.statCheck('ceviklik', 6)) {
            eng.addItem('sirtCantasi');
            eng.addItem('matara');
            eng.addItem('bicak');
            eng.modMeter('sponsorluk', 6);
            eng.addDiary(true, 'Kan banyosunda sırt çantası ve bıçak kaptın');
            return `Çantayı tek hamlede omzuna atıp bir mızraktan son anda sıyrılıyorsun. İçinde matara ve küçük bir bıçak var. Arkanda ${dead} top atışı patlıyor.`;
          }
          eng.addItem('sirtCantasi');
          eng.modMeter('can', -34);
          return `Çantayı kapıyorsun ama yanından geçen bir bıçak omzunu derin kesiyor (-34 Can). Kanayarak da olsa açıklıktan kaçabiliyorsun. ${dead} top atışı duyuluyor.`;
        }
      },
      {
        label: 'Doğrudan Boynuz’un merkezine dal ve silah al',
        hint: 'Ölümcül risk · Güç testi · Ağır silah + Büyük sponsorluk',
        run: (s, eng) => {
          const dead = 7 + Math.floor(eng.rng() * 3);
          eng.killOthers(dead);
          const diff = s.sector.id <= 2 ? 6 : 8;
          if (eng.statCheck('guc', diff)) {
            eng.addItem('yay');
            eng.addItem('sirtCantasi');
            eng.addItem('kuruYemek');
            eng.modMeter('sponsorluk', 14);
            eng.modMeter('can', -20);
            eng.addDiary(true, 'Boynuz’un merkezinden silah ve erzakla çıktın');
            return `Kaosun ortasında bir rakibi devirip yay, ok ve erzak dolu çantayı alıyorsun. Yaralanarak (-20 Can) ormana dalıyorsun. ${dead} top atışı yankılanıyor.`;
          }
          if (s.stats.guc <= 4 && eng.rng() < 0.45) {
            return eng.die('Boynuz’un dibinde favorilerin mızrağı seni ilk saniyede yakaladı.');
          }
          eng.modMeter('can', -58);
          eng.addItem('bicak');
          eng.addDiary(false, 'Kan banyosunda ağır yara aldın');
          if (s.can <= 0) {
            return eng.die('Boynuz’un dibinde favorilerin mızrağı seni yakaladı.');
          }
          return `Favorilerden biri yolunu kesiyor. Yalnızca bir bıçak kapıp çok ağır bir darbeyle (-58 Can) kendini dışarı atabiliyorsun. ${dead} top atışı duyuluyor.`;
        }
      }
    ]
  };
}

export function getFeastScene(state) {
  return {
    eyebrow: `ARENA · ${state.day}. GÜN · ŞÖLEN`,
    title: 'Kurulmuş masa',
    text: 'Kızarmış et ve sıcak ekmek kokusu bütün arenaya yayılıyor. Boynuz’un yanında beyaz örtülü uzun bir masa ve altında her mıntıkanın numaralı çantaları duruyor. İlan edilen ateşkese kimse inanmıyor.',
    choices: [
      {
        label: 'Masa örtüsünün gölgesinden sessizce süzülüp çantanı kap',
        hint: 'Gizlilik testi · İlaç + Yemek',
        run: (s, eng) => {
          eng.killOthers(Math.min(2, s.alive - 2));
          if (eng.statCheck('gizlilik', 7)) {
            eng.addItem('ilac');
            eng.modMeter('can', 20);
            eng.modMeter('yemek', 35);
            eng.modMeter('su', 22);
            eng.modMeter('sponsorluk', 8);
            eng.addDiary(true, 'Şölen’den yara almadan erzak ve ilaç aldın');
            return 'Favoriler öbür uçta kavgaya tutuşmuşken çantanı kapıp kayboluyorsun. İçinde Başkent merhemi ve sıcak erzak var.';
          }
          eng.modMeter('can', -48);
          if (s.can <= 0) {
            return eng.die('Bir masa örtüsü bıçağı durdurmaz.');
          }
          eng.modMeter('yemek', 15);
          return 'Çantayı yakaladığın an bir hançer yanını derin biçiyor (-48 Can). Az bir erzakla canını zor kurtarıyorsun.';
        }
      },
      {
        label: 'Kokuya kanma, uzak dur',
        hint: 'Güvenli · Diğerleri güçlenir',
        run: (s, eng) => {
          eng.killOthers(Math.min(3, s.alive - 2));
          return 'Tepeden kanlı arbedeyi izliyorsun. Kısa sürede top atışları yükseliyor; rakiplerin erzak aldı ama sen hâlâ nefes alıyorsun.';
        }
      },
      {
        label: 'Masanın başına geç ve gelene meydan oku',
        hint: 'Güç testi · Yüksek risk · Büyük sponsorluk',
        run: (s, eng) => {
          eng.killOthers(Math.min(3, s.alive - 2));
          if (eng.statCheck('guc', 8) || (eng.hasWeapon() && eng.statCheck('guc', 7))) {
            eng.modMeter('yemek', 40);
            eng.modMeter('su', 30);
            eng.modMeter('can', 10);
            eng.modMeter('sponsorluk', 16);
            eng.addDiary(true, 'Şölen’de masaya hâkim oldun');
            return 'Silahını kaldırıp masanın başında duruyorsun. İlk yaklaşanı geri püskürtünce diğerleri çekiliyor. Kameralar bayılıyor.';
          }
          eng.modMeter('can', -62);
          if (s.can <= 0) {
            return eng.die('Şölen masasında iki favorinin arasında kaldın.');
          }
          return 'Sert bir çarpışmadan ölümcül yarayla (-62 Can) kurtuluyorsun; elin boş dönüyorsun.';
        }
      }
    ]
  };
}

export function getDayScene(state, rng) {
  // Priority 1: Feast on Day 4 if alive >= 5 and not done
  if (state.day === 4 && !state.feastDone && state.alive >= 5) {
    state.feastDone = true;
    return getFeastScene(state);
  }

  // Priority 2: Critical thirst
  if (state.su <= 38) {
    return {
      eyebrow: `ARENA · ${state.day}. GÜN`,
      title: 'Kurumuş boğaz',
      text: `Dudakların çatladı, başın dönüyor. ${state.arena.name} bugün acımasız. Yakında bir çukurda ıslak çamur izi görüyorsun ama açıkta kalma riski var.`,
      choices: [
        {
          label: state.knowledge.includes('suBulma') ? 'Su bulma bilginle güvenli kaynak aç' : 'Çukurun kenarında su ara',
          hint: state.knowledge.includes('suBulma') ? 'Garantili temiz su' : 'Hayatta kalma testi',
          run: (s, eng) => {
            if (s.knowledge.includes('suBulma') || eng.statCheck('hayattaKalma', 5)) {
              eng.modMeter('su', 46);
              return 'Taşların dibinden berrak bir sızıntı bulup mataranı ve mideni dolduruyorsun. Baş ağrın hemen hafifliyor.';
            }
            eng.modMeter('su', 24);
            eng.modMeter('can', -14);
            return 'Bulanık sudan içmek zorunda kalıyorsun. Susuzluğun biraz azalıyor ama miden bulanıyor (-14 Can).';
          }
        },
        {
          label: 'Başka bir yarışmacının suyunu takip et',
          hint: 'Gizlilik testi · Su + Eşya',
          run: (s, eng) => {
            if (eng.statCheck('gizlilik', 5)) {
              eng.modMeter('su', 42);
              eng.addItem('matara');
              return 'Bir yarışmacının çalıların altına sakladığı matarayı sessizce alıp uzaklaşıyorsun.';
            }
            eng.modMeter('can', -20);
            eng.modMeter('su', 12);
            return 'Fark ediliyorsun! Kısa bir boğuşmada sıyrık alıp (-20 Can) yalnızca birkaç yudumla kaçabiliyorsun.';
          }
        },
        {
          label: 'Gölgede bekle, gece çiy topla',
          hint: 'Güvenli · Az su',
          run: (s, eng) => {
            eng.modMeter('su', 18);
            return 'Güneş batana kadar kımıldamıyorsun. Az da olsa enerji tasarrufu yapıp gece neminden birkaç yudum topluyorsun.';
          }
        }
      ]
    };
  }

  // Priority 3: Critical food
  if (state.yemek <= 38) {
    return {
      eyebrow: `ARENA · ${state.day}. GÜN`,
      title: 'Açlığın sesi',
      text: 'Midendeki kazıntı dikkatinin dağılmasına yol açıyor. Yakındaki korulukta hem yaban meyveleri hem de küçük av izleri var.',
      choices: [
        {
          label: state.knowledge.includes('bitkiler') ? 'Yenebilir kök ve meyveleri güvenle topla' : 'Yabani meyvelerden topla',
          hint: state.knowledge.includes('bitkiler') ? 'Garantili besin' : 'Hayatta kalma testi · Zehir riski',
          run: (s, eng) => {
            if (s.knowledge.includes('bitkiler') || eng.statCheck('hayattaKalma', 6)) {
              eng.modMeter('yemek', 42);
              return 'Zehirli olanları hemen ayırıp doyurucu kök ve meyvelerle karnını doyuruyorsun.';
            }
            eng.modMeter('can', -24);
            eng.modMeter('yemek', 10);
            return 'Meyvelerden biri acı ve yakıcı çıktı! Saatlerce kıvranıyorsun (-24 Can).';
          }
        },
        {
          label: state.knowledge.includes('tuzaklar') ? 'Sessiz tel kapan kur' : 'Küçük av izini takip et',
          hint: state.knowledge.includes('tuzaklar') ? 'Tuzak bilgisi · Yüksek yemek' : 'Çeviklik testi',
          run: (s, eng) => {
            if (s.knowledge.includes('tuzaklar') || eng.statCheck('ceviklik', 5)) {
              eng.modMeter('yemek', 48);
              eng.modMeter('sponsorluk', 5);
              return 'İki saat içinde temiz bir av yakalayıp dumansız közde pişiriyorsun. Gücün yerine geliyor.';
            }
            eng.modMeter('yemek', 12);
            return 'Av elinden kaçıyor; yalnızca birkaç yemişle yetinmek zorundasın.';
          }
        },
        {
          label: 'Açlığa dayan, gizli kal',
          hint: 'Gizlilik +1',
          run: (s, eng) => {
            eng.modStat('gizlilik', 1);
            return 'Ateş yakmıyorsun, iz bırakmıyorsun. Açlık zor ama hâlâ görünmezsin.';
          }
        }
      ]
    };
  }

  // Dynamic pool of day events
  const pool = [
    // Arena-specific hazard
    {
      id: 'hazard',
      eyebrow: `ARENA · ${state.day}. GÜN · TEHLİKE`,
      title: state.arena.hazardTitle,
      text: state.arena.hazardText,
      choices: [
        {
          label: state.knowledge.includes('arazi') ? 'Bildiğin geçitten hızla yüksek yere çık' : 'Hızla yön değiştirip koş',
          hint: 'Çeviklik / Arazi bilgisi',
          run: (s, eng) => {
            const scale = Math.floor(s.day / 2);
            eng.killOthers(Math.min(2, Math.max(0, s.alive - 2)));
            if (s.knowledge.includes('arazi') || eng.statCheck('ceviklik', 6 + scale)) {
              eng.modMeter('sponsorluk', 8);
              return 'Zamanında güvenli bir kaya çıkıntısına ulaşıyorsun. Aşağıdan iki top atışı yükseliyor.';
            }
            eng.modMeter('can', -36);
            if (s.can <= 0) return eng.die(`${state.arena.name} seni yuttu.`);
            return 'Tehlikeden son anda sıyrılıyorsun ama ağır hırpalandın (-36 Can).';
          }
        },
        {
          label: 'Sığınak kur ve geçmesini bekle',
          hint: 'Hayatta kalma testi',
          run: (s, eng) => {
            const scale = Math.floor(s.day / 2);
            eng.killOthers(Math.min(1, Math.max(0, s.alive - 2)));
            if (eng.statCheck('hayattaKalma', 6 + scale)) {
              return 'Kaya oyuğunda rüzgârı kesip sağ salim bekliyorsun.';
            }
            eng.modMeter('can', -28);
            if (s.can <= 0) return eng.die('Sığınak seni korumaya yetmedi.');
            return 'Duman ve soğuk seni sarsıyor (-28 Can) ama hayattasın.';
          }
        }
      ]
    },
    // Rival encounter
    {
      id: 'rival',
      eyebrow: `ARENA · ${state.day}. GÜN · KARŞILAŞMA`,
      title: 'Yüz yüze',
      text: `Kuru dalların çıtırtısıyla dönüyorsun. On adım ötede ${state.rival.name} (Mıntıka ${state.rival.sector}) elinde ${state.rival.weapon} ile seni süzüyor. Gözlerinde tereddüt yok.`,
      choices: [
        {
          label: state.ally && state.ally.alive ? `${state.ally.name} ile birlikte saldır` : 'Doğrudan çarpış',
          hint: 'Güç testi' + (state.ally && state.ally.alive ? ' · Müttefik desteği!' : ''),
          run: (s, eng) => {
            const bonus = (eng.hasWeapon() ? 2 : 0) + (s.ally && s.ally.alive && s.ally.specialty === 'dovus' ? 2 : 0) + (s.knowledge.includes('rakipZayiflik') ? 1 : 0);
            if (eng.statCheck('guc', 8 - bonus)) {
              eng.killOthers(1);
              eng.addItem('bicak');
              eng.modMeter('yemek', 22);
              eng.modMeter('sponsorluk', 14);
              eng.addDiary(true, `${state.rival.name} ile yüzleşmeden sağ çıktın`);
              return `Hamleyi boşa çıkarıp rakibini alt ediyorsun. Kısa süre sonra gökyüzünde bir top atışı patlıyor. Çantasındaki erzak artık senin.`;
            }
            eng.modMeter('can', -44);
            if (s.can <= 0) return eng.die(`${state.rival.name} karşısında ayakta kalamadın.`);
            return `Sert bir darbe alıp (-44 Can) geri çekilmek zorunda kalıyorsun. ${state.rival.name} peşinden gelmiyor ama ağır yaralısın.`;
          }
        },
        {
          label: 'Geri çekil ve arazide izini kaybettir',
          hint: 'Çeviklik / Gizlilik testi',
          run: (s, eng) => {
            if (eng.statCheck('gizlilik', 6) || eng.statCheck('ceviklik', 6)) {
              return 'Sık bitki örtüsünün içine dalıp saniyeler içinde gözden kayboluyorsun.';
            }
            eng.modMeter('can', -28);
            if (s.can <= 0) return eng.die('Kaçarken sırtından vuruldun.');
            return 'Fırlatılan bıçak omzunu derin kesiyor (-28 Can) ama izini kaybettirmeyi başarıyorsun.';
          }
        },
        {
          label: 'Tuzak kurup onu üzerine çek',
          hint: state.knowledge.includes('tuzaklar') ? 'Tuzak bilgisi · Yüksek başarı' : 'Hayatta kalma testi',
          run: (s, eng) => {
            const target = s.knowledge.includes('tuzaklar') ? 5 : 7;
            if (eng.statCheck('hayattaKalma', target)) {
              eng.killOthers(1);
              eng.modMeter('sponsorluk', 12);
              return 'Gergin ip tam zamanında kapanıyor. Rakibin dengesini kaybediyor; top atışı dakikalar sonra yankılanıyor.';
            }
            eng.modMeter('can', -36);
            if (s.can <= 0) return eng.die('Tuzak çalışmadı ve rakibin fırsatı kaçırmadı.');
            return 'Tuzak boşa düşüyor; geri çekilirken ağır yaralanıyorsun (-36 Can).';
          }
        }
      ]
    },
    // Stealth loot / opportunity
    {
      id: 'cache',
      eyebrow: `ARENA · ${state.day}. GÜN`,
      title: 'Terk edilmiş kamp',
      text: 'Sönmüş bir ateşin yanında yarı açık bir çanta duruyor. Sahibi ya aceleyle kaçmış ya da birkaç metre ileride pusuda bekliyor.',
      choices: [
        {
          label: 'Çevreyi dinle, sonra sessizce çantayı yokla',
          hint: 'Gizlilik testi · Erzak + Eşya',
          run: (s, eng) => {
            if (eng.statCheck('gizlilik', 4)) {
              eng.modMeter('yemek', 28);
              eng.modMeter('su', 24);
              if (!s.items.includes('ilac')) eng.addItem('ilac');
              return 'Kimse yok. İçinden kuru erzak, temiz su ve küçük bir merhem kutusu çıkıyor.';
            }
            eng.modMeter('can', -22);
            if (s.can <= 0) return eng.die('Terk edilmiş kamp bir tuzaktı.');
            return 'Bir tuzak teli ayağına takılıyor (-22 Can). Canını kurtarıp hızla uzaklaşıyorsun.';
          }
        },
        {
          label: 'Dokunma, başka birinin tuzağına düşme',
          hint: 'Güvenli · Hayatta kalma +1',
          run: (s, eng) => {
            eng.modStat('hayattaKalma', 1);
            return 'Geri adım atıyorsun. Beş dakika sonra arkadan bir çığlık ve ardından top atışı duyuluyor. İyi ki dokunmadın.';
          }
        }
      ]
    }
  ];

  // Add Ally scene if ally is alive
  if (state.ally && state.ally.alive) {
    pool.push({
      id: 'ally_moment',
      eyebrow: `ARENA · ${state.day}. GÜN · İTTİFAK`,
      title: 'Ya yalnızca ikimiz kalırsak?',
      text: `Kısa bir molada ${state.ally.name} suyunu seninle paylaşıyor. Gözleri yorgun ama kararlı: “Bazen düşünüyorum,” diyor alçak sesle, “son ikiye kalırsak ne yapacağız?”`,
      choices: [
        {
          label: '“O an gelince Başkent’in kurallarını birlikte bozarız.”',
          hint: 'Sadakat ++ · Karizma +1',
          run: (s, eng) => {
            s.ally.loyalty = eng.clamp(s.ally.loyalty + 20, 0, 100);
            s.ally.revealed = true;
            eng.modStat('karizma', 1);
            eng.modMeter('sponsorluk', 8);
            return `${state.ally.name} ilk kez gerçekten gülümsüyor. Kameralar bu anı kaçırmıyor; Başkent ekranlarında ikinizin hikâyesi konuşuluyor.`;
          }
        },
        {
          label: '“Şimdi bunu düşünme, önce yarına çıkalım.”',
          hint: 'Dengeli · Sadakat +',
          run: (s, eng) => {
            s.ally.loyalty = eng.clamp(s.ally.loyalty + 8, 0, 100);
            s.ally.revealed = true;
            eng.modMeter('su', 15);
            return `${state.ally.name} başını sallıyor. Haklısın; önce bugünü atlatmak gerek.`;
          }
        },
        {
          label: 'Sessiz kal ve mesafeni koru',
          hint: 'Sadakat - · İhanet riski',
          run: (s, eng) => {
            s.ally.loyalty = eng.clamp(s.ally.loyalty - 20, 0, 100);
            return `${state.ally.name} bakışlarını yere indiriyor. Aranızdaki sessizlik geceden daha soğuk.`;
          }
        }
      ]
    });
  }

  return pool[Math.floor(rng() * pool.length)];
}

export function getNightScene(state) {
  return {
    eyebrow: `ARENA · ${state.day}. GECE`,
    title: state.ally && state.ally.alive ? 'Nöbeti kim tutacak?' : 'Karanlık çöküyor',
    text: 'Gökyüzünde düşen yarışmacıların yüzleri marş eşliğinde belirip sönüyor. Hava hızla soğuyor. Geceyi nasıl geçireceksin?',
    choices: [
      {
        label: state.ally && state.ally.alive ? `${state.ally.name} ile dönüşümlü nöbet tut` : 'Yüksek bir yere tırmanıp sessizce uyu',
        hint: 'Can +6 · Gece güvenliği',
        run: (s, eng) => {
          eng.modMeter('can', 6);
          if (s.ally && s.ally.alive) {
            if (s.ally.specialty === 'sifa') {
              eng.modMeter('can', 12);
              s.ally.revealed = true;
              return `${state.ally.name} gece yaralarını temizleyip sarıyor (+18 Can). Güneş doğduğunda ikiniz de ayaktasınız.`;
            }
            if (s.ally.specialty === 'su') {
              eng.modMeter('su', 18);
              s.ally.revealed = true;
              return `Sabah uyandığında ${state.ally.name} çiy ve yapraklardan su toplamış (+18 Su).`;
            }
            if (s.ally.specialty === 'nobet') {
              s.ally.revealed = true;
              return `${state.ally.name} sabaha kadar gözünü kırpmadan çevreyi dinledi. Güven içinde uyudun.`;
            }
            return 'Nöbeti paylaşıyorsunuz. Gece boyunca uzaktan yalnızca rüzgâr ve top atışı duyuluyor.';
          }
          if (!eng.statCheck('gizlilik', 5)) {
            eng.modMeter('can', -22);
            if (s.can <= 0) return eng.die('Uyurken yerin bulundu.');
            return 'Karanlıkta bir gölge üzerine atılıyor! Boğuşup kaçıyorsun ama yaralandın (-22 Can).';
          }
          return 'Ağaçların ve kayaların gölgesinde kısa ama tetikte bir uyku çekiyorsun.';
        }
      },
      {
        label: 'Elindeki malzemelerle yaralarını sar ve dinlen',
        hint: state.items.includes('ilac') || state.knowledge.includes('sifacilik') ? 'İyileşme (+18–26 Can)' : 'Can +8',
        run: (s, eng) => {
          if (s.items.includes('ilac')) {
            s.items = s.items.filter((x) => x !== 'ilac');
            eng.modMeter('can', 26);
            return 'Başkent merhemi mucize gibi çalışıyor. Sabah kesikler büyük ölçüde kapanmış (+26 Can).';
          }
          if (s.knowledge.includes('sifacilik')) {
            eng.modMeter('can', 16);
            return 'Şifacılık bilginle yaralarını temizleyip sarıyorsun (+16 Can).';
          }
          eng.modMeter('can', 8);
          return 'Kendi imkânlarınla yaralarını temizleyip geceyi atlatıyorsun (+8 Can).';
        }
      },
      {
        label: 'Karanlıkta yer değiştir, rakiplerin ateşlerini gözle',
        hint: 'Gizlilik +1 · Sponsorluk +4',
        run: (s, eng) => {
          eng.modStat('gizlilik', 1);
          eng.modMeter('sponsorluk', 4);
          return 'Gece yürüyüşü yorucu ama kimin nerede saklandığını artık biliyorsun.';
        }
      }
    ]
  };
}

export function getFinaleScene(state) {
  const withLoyalAlly = state.ally && state.ally.alive && state.alive === 2;

  if (withLoyalAlly) {
    return {
      eyebrow: 'ARENA · SON İKİ',
      title: 'Marş çalmıyor',
      text: `Son rakip de düştü. Gökyüzünde top atışı yankılandı ama beklenen zafer anonsu gelmiyor. Boynuz’un önünde yalnızca sen ve ${state.ally.name} varsınız. Oyun Kurucular son bir dövüş istiyor.`,
      choices: [
        {
          label: `${state.ally.name} ile birlikte Oyun Kuruculara meydan oku: “İkimiz de çıkmazsak galibiniz olmaz!”`,
          hint: 'Çift Zafer şansı · Yüksek Karizma / Sponsorluk / Sadakat',
          run: (s, eng) => {
            if (s.ally.loyalty >= 75 && (s.sponsorluk >= 65 || s.stats.karizma >= 7)) {
              s.doubleVictory = true;
              s.won = true;
              s.alive = 2;
              s.kivilcim += 2;
              s.baskentSuphesi += 2;
              eng.addDiary(true, `${state.ally.name} ile Çift Zafer kazandın`);
              return 'Hoparlörlerden önce gergin bir sessizlik, ardından panikle gelen bir anons yükseliyor: “DURUN! 61. Oyunlar’ın İKİ GALİBİNİ ilan ediyoruz!” Başkent’in kurallarını canlı yayında kırdınız.';
            }
            if (s.ally.loyalty < 65) {
              return eng.die('Oyun Kurucular blöfünü yemedi. Gergin bekleyişte önce müttefikin hamle yaptı.');
            }
            eng.modMeter('can', -35);
            s.ally.alive = false;
            s.alive = 1;
            s.won = true;
            eng.addDiary(false, 'Çift zafer denemesi karşılık bulmadı');
            return `Oyun Kurucular geri adım atmıyor. ${state.ally.name} son anda kendini öne atıp seni kurtarıyor. Top atışı yankılandığında arenada tek başına kalıyorsun… Galipsin ama ağır bir bedelle.`;
          }
        },
        {
          label: 'Silahını indir ve kaderini ona bırak',
          hint: 'Yüksek sadakat testi',
          run: (s, eng) => {
            if (s.ally.loyalty >= 85) {
              s.ally.alive = false;
              s.alive = 1;
              s.won = true;
              return `${state.ally.name} sana bakıp fısıldıyor: “Senin eve dönmen gerek.” Son top atışı onun için patlıyor. 61. Oyunlar’ın tek galibi sensin.`;
            }
            return eng.die(`${state.ally.name} tereddüt etmedi. Son top senin için atıldı.`);
          }
        },
        {
          label: 'Önce sen hamle yap — arenadan yalnızca biri çıkar',
          hint: 'Zor Güç / Çeviklik testi',
          run: (s, eng) => {
            if (eng.statCheck('guc', 7) || eng.statCheck('ceviklik', 7)) {
              s.ally.alive = false;
              s.alive = 1;
              s.won = true;
              eng.addDiary(false, `Finalde ${state.ally.name} ile yüzleşmek zorunda kaldın`);
              return `Gözlerini kapatamıyorsun. Kısa ve sessiz bir son. Gökyüzünde son top atılıyor. 61. Oyunlar bitti; hayatta kalan sensin.`;
            }
            return eng.die(`Son düelloda ${state.ally.name} daha hızlı davrandı.`);
          }
        }
      ]
    };
  }

  return {
    eyebrow: 'ARENA · SON YÜZLEŞME',
    title: 'Son top için son adım',
    text: `Arenada geriye yalnızca ${state.alive} kişi kaldı. Hava ağır, hoparlörler sessiz. Boynuz’un önünde ${state.rival.name} (Mıntıka ${state.rival.sector}) elinde ${state.rival.weapon} ile seni bekliyor. Artık kaçacak yer yok.`,
    choices: [
      {
        label: 'Tüm gücünle doğrudan üzerine git',
        hint: 'Zor Güç + Silah testi',
        run: (s, eng) => {
          const bonus = (eng.hasWeapon() ? 2 : 0) + (s.ally && s.ally.alive ? 1 : 0) + (s.knowledge.includes('rakipZayiflik') ? 1 : 0);
          if (eng.statCheck('guc', 8 - bonus)) {
            s.alive = 1;
            s.won = true;
            eng.addDiary(true, `Finalde ${state.rival.name} karşısında galip geldin`);
            return `Son çarpışma saniyeler sürüyor. ${state.rival.name} yere düşerken gökyüzünde son top atışı yankılanıyor. Ardından Başkent marşı çalıyor. Hayatta kaldın!`;
          }
          return eng.die(`Finalde ${state.rival.name} üstün geldi.`);
        }
      },
      {
        label: 'Hızını ve araziyi kullanıp boşluğunu yakala',
        hint: 'Zor Çeviklik / Gizlilik testi',
        run: (s, eng) => {
          const bonus = (s.knowledge.includes('rakipZayiflik') ? 1 : 0) + (s.knowledge.includes('arazi') ? 1 : 0) + (eng.hasWeapon() ? 1 : 0);
          if (eng.statCheck('ceviklik', 8 - bonus) || eng.statCheck('gizlilik', 8 - bonus)) {
            s.alive = 1;
            s.won = true;
            eng.addDiary(true, 'Finali hız ve zekânla kazandın');
            return 'Ağır darbesinden yana sıyrılıp dengesini bozuyorsun. Tek hamlede her şey bitiyor. Hovercraft gökyüzünde beliriyor: 61. Oyunlar’ın galibi sensin!';
          }
          return eng.die('Son hamlede ayağın kaydı ve rakibin fırsatı kaçırmadı.');
        }
      },
      {
        label: 'Onu kendi tuzağına veya arena tehlikesine çek',
        hint: 'Zor Hayatta kalma / Tuzak bilgisi',
        run: (s, eng) => {
          const bonus = (s.knowledge.includes('tuzaklar') ? 2 : 0) + (s.knowledge.includes('oyunKurucular') ? 1 : 0);
          if (eng.statCheck('hayattaKalma', 8 - bonus)) {
            s.alive = 1;
            s.won = true;
            eng.addDiary(true, 'Finalde rakibini zekânla alt ettin');
            return 'Rakibini kibrinin peşinden dar geçide çekiyorsun. Bir anda dengesini kaybediyor; son top atışı bütün arenada yankılanıyor. Kazandın!';
          }
          return eng.die('Planın son anda çözüldü ve karşılık veremedin.');
        }
      }
    ]
  };
}
