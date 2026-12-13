// ==========================================================================
// SON TOP — Pre-Arena Narrative Phases
// Kura, Üç Dakika, Başkent Treni, 3 Günlük Eğitim, İttifak, Değerlendirme,
// Valentim Lume Röportajı ve Son Gece
// ==========================================================================

export const PERSONAS = {
  gonullu: 'Gönüllü',
  cekici: 'Çekici',
  asik: 'Âşık',
  gizemli: 'Gizemli',
  tehlikeli: 'Tehlikeli'
};

export function getCallSquareScene(state) {
  return {
    eyebrow: `MINTIKA ${state.sector.id} · KURA`,
    title: 'Meydan',
    text: `Küre dönüyor. Başkent görevlisi kâğıdı açıp bir isim okuyor. ${state.sector.id <= 2 ? 'Kalabalıkta bir anlık sessizlik oluyor; bu mıntıkada gönüllü olmak onur sayılır.' : 'Ön sıradaki genç bir çocuğun dizleri titriyor. Kameralar yüzlere yaklaşıyor.'} Sahneye çıkmak için birkaç saniyen var.`,
    choices: [
      {
        label: 'Öne çık ve gönüllü ol',
        hint: 'Gönüllü damgası · Sponsorluk ++ · Karizma +1',
        run: (s, eng) => {
          s.volunteered = true;
          eng.modStat('karizma', 1);
          eng.modMeter('sponsorluk', 18);
          eng.addDiary(true, 'Kurada gönüllü oldun');
          return 'Sesin meydanın uğultusunu yarıp geçiyor. Muhafızlar yolu açıyor, kameralar doğrudan yüzüne kilitleniyor. Başkent şimdiden adını not etti.';
        }
      },
      {
        label: 'Kendi ismin okununca sessizce sahneye yürü',
        hint: 'Soğukkanlı giriş · Gizlilik +1',
        run: (s, eng) => {
          eng.modStat('gizlilik', 1);
          eng.modMeter('sponsorluk', 4);
          return 'Ağlamıyorsun, bağırmıyorsun. Dimdik yürüyüp sahneye çıkıyorsun. Kimse seni favori saymıyor ama gözünü kaçırmaman akıllarda kalıyor.';
        }
      },
      {
        label: 'Sahneye çıkarken kalabalığa el salla ve gülümse',
        hint: 'Karizma +1 · Sponsorluk +',
        run: (s, eng) => {
          eng.modStat('karizma', 1);
          eng.modMeter('sponsorluk', 9);
          return 'Korku bekleyen kameralar karşısında sakin bir tebessüm görüyor. Başkent sunucusu fısıltıyla adını tekrar ediyor.';
        }
      }
    ]
  };
}

export function getThreeMinutesScene(state) {
  return {
    eyebrow: `MINTIKA ${state.sector.id} · KURA`,
    title: 'Üç dakika',
    text: `Adalet binasının soğuk odasındasın. Kapının dışında muhafızların adımları yankılanıyor. Mıntıka ortağın ${state.partnerName} yan odada. Tren kalkmadan önce yalnızca üç dakikan var.`,
    choices: [
      {
        label: 'Ailenden küçük bir uğur al ve cebine sakla',
        hint: 'Sponsorluk + · Moral',
        run: (s, eng) => {
          eng.modMeter('sponsorluk', 6);
          return 'Avucuna metal bir iğne bırakıyorlar. Küçük, hafif ve kurallara uygun. Arenada yalnız olmadığını hatırlatacak tek şey.';
        }
      },
      {
        label: `${state.partnerName} ile koridorda iki kelime konuş`,
        hint: 'Karizma +1',
        run: (s, eng) => {
          eng.modStat('karizma', 1);
          return `${state.partnerName} gözlerinin içine bakıyor: “Başkent’e istediğini verme.” İkiniz de trende neyle karşılaşacağınızı bilmiyorsunuz ama artık yabancı değilsiniz.`;
        }
      },
      {
        label: 'Pencereden meydanı izle ve zihnini boşalt',
        hint: 'Hayatta kalma +1',
        run: (s, eng) => {
          eng.modStat('hayattaKalma', 1);
          return 'Veda cümlelerini kısa tutuyorsun. Aklını geçmişte bırakırsan arenada ilk gün ölürsün.';
        }
      }
    ]
  };
}

export function getTrainScene(state) {
  const mentor = state.mentor;
  return {
    eyebrow: 'BAŞKENT TRENİ · YOLCULUK',
    title: `Akıl hocan: ${mentor.name}`,
    text: `Tren karanlık vadilerden geçerken yemek vagonunda ${mentor.name} ile baş başasın. ${mentor.style} Masada senin hiç görmediğin kadar bol yemek ve altın yaldızlı kadehler var. “Arenadan çıkmak istiyorsan,” diyor, “bana önce neye odaklanacağını söyle.”`,
    choices: [
      {
        label: 'Onu dikkatle dinle ve hayatta kalma taktiklerini sor',
        hint: 'Öğren · Hayatta kalma +1 · Bilgi',
        run: (s, eng) => {
          eng.modStat('hayattaKalma', 1);
          eng.addKnowledge('oyunKurucular');
          eng.addDiary(true, `${mentor.name} ile akıl hocası tavsiyelerini ciddiye aldın`);
          return `${mentor.name} kadehini bırakıp öne eğiliyor. “İlk gün kahramanlık yapan ölür. Su bul, yüksekte uyu ve Oyun Kurucuların sessizliğine asla güvenme.”`;
        }
      },
      {
        label: 'Gücünü ve yeteneğini göstererek onu etkile',
        hint: 'Göster · Sponsorluk +10 · Değerlendirme avantajı',
        run: (s, eng) => {
          const check = eng.statCheck('guc', 5) || eng.statCheck('ceviklik', 5);
          if (check) {
            eng.modMeter('sponsorluk', 10);
            eng.addDiary(true, `${mentor.name} senin potansiyeline inandı`);
            return `${mentor.name} başını ağır ağır sallıyor. “İyi. Demek boşuna vakit harcamayacağım. Sponsorlarla ben konuşurum.”`;
          }
          eng.modMeter('sponsorluk', 4);
          return `${mentor.name} kaşını kaldırıyor. “İsteklisin, bu da bir şey. Ama arenada cesaret tek başına kanamayı durdurmaz.”`;
        }
      },
      {
        label: 'İyi yemek ye, dinlen ve vücudunu topla',
        hint: 'Kendine bak · Güç +1 · Tam enerji',
        run: (s, eng) => {
          eng.modStat('guc', 1);
          eng.modMeter('can', 10);
          return 'Mıntıkanda aylarca görmediğin kadar sıcak yemek yiyorsun. Ertesi sabah Başkent’e vardığında yüzüne renk gelmiş.';
        }
      }
    ]
  };
}

export function getTrainingScene(state, dayIndex) {
  const days = [
    {
      title: 'Eğitim Merkezi · 1. Gün',
      text: 'Devasa salonun ortasında 24 yarışmacı dağılmış. 1. ve 2. Mıntıka’nın favorileri silah raflarının başında gülüşüyor. İstasyonlar açık; bugün neye vakit ayıracaksın?',
      choices: [
        {
          label: 'Yenebilir bitkiler ve zehirli meyveler istasyonu',
          hint: 'Bitki bilgisi · Hayatta kalma +1',
          run: (s, eng) => {
            eng.addKnowledge('bitkiler');
            eng.modStat('hayattaKalma', 1);
            return 'Hangi kökün su tuttuğunu, hangi parlak meyvenin dakikalar içinde öldürdüğünü ezberliyorsun.';
          }
        },
        {
          label: 'Yakın dövüş ve silah istasyonu',
          hint: 'Güç +1 · Sponsorluk +3',
          run: (s, eng) => {
            eng.modStat('guc', 1);
            eng.modMeter('sponsorluk', 3);
            return 'Ağırlık merkezini koruyarak darbe savuşturmayı çalışıyorsun. Balkondaki birkaç görevli not alıyor.';
          }
        },
        {
          label: 'Düğümler, tuzaklar ve iz gizleme',
          hint: 'Tuzak bilgisi · Gizlilik +1',
          run: (s, eng) => {
            eng.addKnowledge('tuzaklar');
            eng.modStat('gizlilik', 1);
            return 'İnce tel ve dal parçasıyla hem alarm hem de kapan kurabiliyorsun.';
          }
        }
      ]
    },
    {
      title: 'Eğitim Merkezi · 2. Gün',
      text: 'Salon bugün daha gergin. Herkes birbirinin zayıf noktasını tartıyor. Akıl hocan “Bildiğin şeyi herkese gösterme, bilmediğini öğren,” diye fısıldadı.',
      choices: [
        {
          label: 'İlk yardım ve şifacılık masasına git',
          hint: 'Şifacılık bilgisi · Hayatta kalma +1',
          run: (s, eng) => {
            eng.addKnowledge('sifacilik');
            eng.modStat('hayattaKalma', 1);
            return 'Ateş düşüren yaprakları, turnike bağlamayı ve temiz suyla yara yıkamayı öğreniyorsun.';
          }
        },
        {
          label: 'Tırmanma duvarı ve engel parkuru',
          hint: 'Çeviklik +1',
          run: (s, eng) => {
            eng.modStat('ceviklik', 1);
            return 'Halatlardan kayıp en üst platforma neredeyse ses çıkarmadan çıkıyorsun.';
          }
        },
        {
          label: 'Favorileri uzaktan izle ve açıklarını çöz',
          hint: 'Rakip zayıflığı bilgisi · Gizlilik +1',
          run: (s, eng) => {
            eng.addKnowledge('rakipZayiflik');
            eng.modStat('gizlilik', 1);
            return 'Favorilerin kibirli olduğunu görüyorsun; kalabalıkta güçlüler ama pusu ve hız karşısında dağılıyorlar.';
          }
        }
      ]
    },
    {
      title: 'Eğitim Merkezi · 3. Gün',
      text: 'Bireysel değerlendirmeden önceki son çalışma günü. Yarın Oyun Kurucular puanını verecek ve bütün Başkent bahislerini ona göre açacak.',
      choices: [
        {
          label: 'Su arıtma ve ateş yakmadan barınma çalış',
          hint: 'Su bulma bilgisi · Hayatta kalma +1',
          run: (s, eng) => {
            eng.addKnowledge('suBulma');
            eng.modStat('hayattaKalma', 1);
            return 'Duman çıkarmadan ısınmayı ve bulanık sudan içilebilir su süzmeyi öğreniyorsun.';
          }
        },
        {
          label: 'Kamufle olma ve sessiz hareket istasyonu',
          hint: 'Gizlilik +1 · Çeviklik +1',
          run: (s, eng) => {
            eng.modStat('gizlilik', 1);
            eng.modStat('ceviklik', 1);
            return 'Çamur ve gölgeyle üç metre öteden bile fark edilmeyecek kadar kaybolabiliyorsun.';
          }
        },
        {
          label: 'Ağır silah ve dayanıklılık parkuru',
          hint: 'Güç +1 · Sponsorluk +4',
          run: (s, eng) => {
            eng.modStat('guc', 1);
            eng.modMeter('sponsorluk', 4);
            return 'Son ana kadar tempoyu düşürmüyorsun. Salondaki birkaç yarışmacı sana bakışını değiştiriyor.';
          }
        }
      ]
    }
  ];

  const current = days[dayIndex];
  return {
    eyebrow: `BAŞKENT · EĞİTİM (${dayIndex + 1}/3)`,
    title: current.title,
    text: current.text,
    choices: current.choices
  };
}

export function getAllianceScene(state) {
  const candidates = state.allyCandidates;
  const choices = candidates.map((cand) => ({
    label: `${cand.name} ile ittifak kur (Mıntıka ${cand.sector}, ${cand.age} yaş)`,
    hint: cand.blurb,
    run: (s, eng) => {
      s.ally = {
        ...cand,
        alive: true,
        wounded: false,
        loyalty: 65,
        revealed: false
      };
      eng.addDiary(true, `${cand.name} ile ittifak kurdun`);
      return `${cand.name} başını hafifçe eğiyor. “İkimizden biri düşene kadar sırt sırta,” diyor. Arenada tek başına uyumamak bile büyük bir lüks.`;
    }
  }));

  choices.push({
    label: 'Kimseye güvenme, tek başına gir',
    hint: 'İttifak yok · Gizlilik +1',
    run: (s, eng) => {
      s.ally = null;
      eng.modStat('gizlilik', 1);
      return 'Başını iki yana sallıyorsun. Eninde sonunda tek bir kişi kalacak; bağ kurmak yalnızca son anı zorlaştırır.';
    }
  });

  return {
    eyebrow: 'BAŞKENT · EĞİTİM SONU',
    title: 'Kime güveneceksin?',
    text: 'Eğitimin son saatinde salonun köşesinde birkaç yarışmacı sessizce göz teması kuruyor. Bir müttefik geceleri nöbet tutabilir, su bulabilir ya da seni bir kavgadan çekip çıkarabilir. Ama günün sonunda arena yalnızca tek bir isim ister.',
    choices
  };
}

export function getAssessmentScene(state) {
  return {
    eyebrow: 'BAŞKENT · DEĞERLENDİRME',
    title: 'Oyun Kurucularla oturum',
    text: 'Kapılar kapanıyor. Yüksek cam balkonun arkasında Oyun Kurucular şaraplarını yudumluyor; çoğu sana bakmıyor bile. Gösterin yalnızca birkaç dakika sürecek ama verecekleri 1 ile 12 arasındaki puan bütün bahisleri belirleyecek.',
    choices: [
      {
        label: 'En güçlü fiziksel becerini sergile (silah veya parkur)',
        hint: 'Güç / Çeviklik testi',
        run: (s, eng) => {
          const best = Math.max(s.stats.guc, s.stats.ceviklik);
          const score = eng.clamp(Math.round(best + 1 + eng.rng() * 3), 4, 11);
          s.score = score;
          eng.modMeter('sponsorluk', score >= 8 ? 16 : 7);
          eng.addDiary(score >= 8, `Değerlendirmeden ${score} puan aldın`);
          return score >= 8
            ? `Hedefi tam ortadan vuruyorsun. Balkondaki uğultu bir anda kesiliyor; Baş Oyun Kurucu kadehini bırakıp kâğıdına ${score} yazıyor.`
            : `Temiz ama beklenen bir gösteri. Birkaç görevli başını sallıyor. Akşam ekranda adının yanında ${score} puan beliriyor.`;
        }
      },
      {
        label: 'Balkonu şaşırtan cesur ve cüretkâr bir hamle yap',
        hint: 'Yüksek risk · Karizma / Çeviklik · 11–12 şansı',
        run: (s, eng) => {
          const ok = eng.statCheck('karizma', 5) || eng.statCheck('ceviklik', 6);
          if (ok) {
            const score = eng.clamp(9 + Math.floor(eng.rng() * 4), 9, 12);
            s.score = score;
            eng.modMeter('sponsorluk', 22);
            eng.addDiary(true, `Oyun Kurucuları şaşırtıp ${score} puan aldın`);
            return `Balkonun hemen önündeki avizeye nişan alıp tek hamlede dikkatlerini çekiyorsun. Öfkeleniyorlar ama etkilenmekten kendilerini alamıyorlar. Puanın: ${score}.`;
          }
          const score = 4 + Math.floor(eng.rng() * 3);
          s.score = score;
          eng.modMeter('sponsorluk', -4);
          eng.addDiary(false, `Riskli değerlendirme ters tepti (${score} puan)`);
          return `Hamlen soğuk bir sessizlikle karşılanıyor. Baş Oyun Kurucu seni elinin tersiyle gönderiyor. Ekranda yalnızca ${score} puan görünüyor.`;
        }
      },
      {
        label: 'Gerçek yeteneğini gizle, ölçülü ve sade kal',
        hint: 'Düşük profil · Gizlilik +1 · Orta puan',
        run: (s, eng) => {
          const score = 5 + Math.floor(eng.rng() * 3);
          s.score = score;
          eng.modStat('gizlilik', 1);
          eng.modMeter('sponsorluk', 4);
          return `Kimseye hedef olmamak için fazlasını göstermiyorsun. Puanın ${score}; favoriler seni ilk günden avlanacak tehditler listesine yazmıyor.`;
        }
      }
    ]
  };
}

export function getInterviewScene(state, qIndex) {
  const questions = [
    {
      title: 'Valentim Lume ile Canlı Yayın · 1. Soru',
      text: `Stüdyo ışıkları gözünü alıyor. Gümüş saçlı sunucu Valentim Lume kolunu omzuna atıp milyonlarca izleyiciye dönüyor: “Mıntıka ${state.sector.id}’ten ${state.name}! Söyle bakalım, bu gece Başkent’in kalbini nasıl kazanacaksın?”`,
      choices: [
        { persona: 'cekici', label: 'Esprili ve sıcak bir cevap ver, seyirciyi güldür', hint: 'Persona: Çekici' },
        { persona: 'tehlikeli', label: 'Kısa ve soğuk konuş: “Buraya alkış için değil, kazanmak için geldim.”', hint: 'Persona: Tehlikeli' },
        { persona: 'asik', label: 'Geride bıraktığın birine selam gönder, sesin hafifçe titresin', hint: 'Persona: Âşık' },
        { persona: 'gizemli', label: 'Gülümse ve “Yarın gong çalınca göreceksiniz,” demekle yetin', hint: 'Persona: Gizemli' }
      ]
    },
    {
      title: 'Valentim Lume ile Canlı Yayın · 2. Soru',
      text: `Seyirci hâlâ alkışlıyor. Valentim öne eğilip sesini alçaltıyor: “Değerlendirme puanın ${state.score || 6}. Arenada en çok neyden korkuyorsun?”`,
      choices: [
        { persona: 'cekici', label: '“Kötü bir kamera açısından yakalanmaktan, Valentim.”', hint: 'Persona: Çekici' },
        { persona: 'tehlikeli', label: '“Korkuyu rakiplerime bıraktım.”', hint: 'Persona: Tehlikeli' },
        { persona: 'asik', label: '“Onu bir daha görememekten.”', hint: 'Persona: Âşık' },
        { persona: 'gizemli', label: '“Korkularımı canlı yayında anlatmam.”', hint: 'Persona: Gizemli' }
      ]
    },
    {
      title: 'Valentim Lume ile Canlı Yayın · Son Soru',
      text: 'Süre dolmak üzere. Stüdyodaki dev ekranlarda 24 yarışmacının portreleri dönüyor. Valentim mikrofonu sana uzatıyor: “Son sözün nedir?”',
      choices: [
        { persona: 'cekici', label: 'Başkent’e teşekkür et ve ışıldayan bir selamla kalk', hint: 'Persona: Çekici' },
        { persona: 'tehlikeli', label: 'Doğrudan kameraya bak: “Son top benim için atılmayacak.”', hint: 'Persona: Tehlikeli' },
        { persona: 'asik', label: 'Elini kalbine götür: “Sözümü tutacağım.”', hint: 'Persona: Âşık' },
        { persona: 'gizemli', label: 'Tek kelime etmeden başını eğ ve sahneden in', hint: 'Persona: Gizemli' }
      ]
    }
  ];

  const q = questions[qIndex];
  return {
    eyebrow: `BAŞKENT · CANLI RÖPORTAJ (${qIndex + 1}/3)`,
    title: q.title,
    text: q.text,
    choices: q.choices.map((c) => ({
      label: c.label,
      hint: c.hint + (state.persona && state.persona === c.persona ? ' · Tutarlı çizgi!' : ''),
      run: (s, eng) => {
        if (!s.persona) {
          s.persona = c.persona;
          s.personaConsistent = true;
          eng.modMeter('sponsorluk', 10 + s.stats.karizma);
          return `Stüdyodan güçlü bir uğultu yükseliyor. Valentim gözlerini parlatıyor; izleyiciler sana hemen bir rol biçti: ${PERSONAS[c.persona]}.`;
        }
        if (s.persona === c.persona) {
          eng.modMeter('sponsorluk', 14 + s.stats.karizma);
          if (qIndex === 2 && s.personaConsistent) {
            eng.modMeter('sponsorluk', 12);
            eng.addDiary(true, `Röportajda tutarlı persona: ${PERSONAS[c.persona]}`);
            return `Başkent ayakta alkışlıyor! Baştan sona aynı çizgiyi korudun. Sponsorların listesinde adın en üst sıralara fırlıyor.`;
          }
          return `Çizgini hiç bozmuyorsun. Valentim keyifle gülüyor, seyirci söylediklerini şimdiden tekrar etmeye başladı.`;
        } else {
          s.personaConsistent = false;
          eng.modMeter('sponsorluk', -5);
          if (qIndex === 2) {
            eng.addDiary(false, 'Röportajda tutarsız bir görüntü verdin');
          }
          return 'Seyirci bir an duraksıyor. Bir önceki cevabınla çelişince kamera ilgisini çabuk kaybediyor.';
        }
      }
    }))
  };
}

export function getLastNightScene(state) {
  return {
    eyebrow: 'BAŞKENT · SON GECE',
    title: 'Çatıda son rüzgâr',
    text: `Yarın şafakta tüp seni arenaya çıkaracak. Başkent’in ışıkları çatı terasının altında kilometrelerce uzanıyor. ${state.ally ? `${state.ally.name} terasın öbür ucunda gökyüzüne bakıyor.` : `Akıl hocan ${state.mentor.name} koltukta sessizce oturuyor.`}`,
    choices: [
      {
        label: state.ally ? `${state.ally.name} ile gong sonrası buluşma planı yap` : `${state.mentor.name} ile son kez konuş`,
        hint: state.ally ? 'İttifak sadakati +' : 'Sponsorluk +6',
        run: (s, eng) => {
          if (s.ally) {
            s.ally.loyalty = eng.clamp(s.ally.loyalty + 15, 0, 100);
            return `${state.ally.name} ile işareti belirliyorsunuz: gong çaldıktan sonra ilk yüksek tepede buluşma. Birbirinize söz veriyorsunuz.`;
          }
          eng.modMeter('sponsorluk', 6);
          return `${state.mentor.name} elini omzuna koyuyor. “İlk gün hayatta kalırsan sana paraşüt indirebilirim. Sadece ölme.”`;
        }
      },
      {
        label: 'Erken uyu, yarın için dinç kal',
        hint: 'Can tam · Çeviklik +1',
        run: (s, eng) => {
          s.can = 100;
          eng.modStat('ceviklik', 1);
          return 'Kısa ama derin bir uyku çekiyorsun. Sabah koluna izleyici çip takılırken ellerin titremiyor.';
        }
      },
      {
        label: 'Mıntıka ortağınla vedalaş',
        hint: 'Karizma +1 · Sponsorluk +4',
        run: (s, eng) => {
          eng.modStat('karizma', 1);
          eng.modMeter('sponsorluk', 4);
          return `${state.partnerName} ile sessizce el sıkışıyorsunuz. İkiniz de biliyorsunuz: yarın dostluk diye bir şey kalmayabilir.`;
        }
      }
    ]
  };
}
