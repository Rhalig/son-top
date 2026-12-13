// ==========================================================================
// SON TOP — Coronation & 6-Stop Victory Tour (Zafer Turu)
// ==========================================================================

export function getCoronationScene(state) {
  const titleText = state.doubleVictory
    ? 'İki taç'
    : 'Taç giyme gecesi';
  const bodyText = state.doubleVictory
    ? `Başkent’in en büyük sahnesinde sen ve ${state.ally.name} yan yana duruyorsunuz. Başkan soğuk bir gülümsemeyle iki tacı da başınıza koyuyor. Seyirci çılgına dönmüş ama Başkan’ın gözlerinde buz gibi bir uyarı var.`
    : `Yaraların Başkent doktorları tarafından iz bırakmadan kapatıldı. Işıklar altında altın taç başına konuyor. Valentim Lume adını haykırıyor: “61. Oyunlar’ın galibi, ${state.name}!” Ama bu yalnızca başlangıç; altı ay sonra Zafer Turu var.`;

  return {
    eyebrow: 'BAŞKENT · TAÇ GİYME',
    title: titleText,
    text: bodyText,
    choices: [
      {
        label: 'Gülümse ve Başkent’in istediği galibi oyna',
        hint: 'Başkent memnun · Şüphe azalır',
        run: (s) => {
          s.baskentSuphesi = Math.max(0, s.baskentSuphesi - 1);
          return 'Kameraya kusursuz bir gülümseme veriyorsun. Başkan başını hafifçe sallıyor. Şimdilik güvendesin.';
        }
      },
      {
        label: 'Düşen yarışmacıları anarak kısa ve vakur bir selam ver',
        hint: 'Mıntıkalarda kıvılcım +1 · Başkent şüphesi +1',
        run: (s) => {
          s.kivilcim += 1;
          s.baskentSuphesi += 1;
          return 'Sözlerin salonda kısa bir sessizlik yaratıyor ama mıntıkalardaki ekranların başında milyonlarca kişi aynı işaretle karşılık veriyor.';
        }
      }
    ]
  };
}

export function getTourScene(state, stopIndex) {
  const stops = [
    {
      eyebrow: 'ZAFER TURU · 1/6',
      title: 'Galipler Köyü’ndeki ev',
      text: `Mıntıka ${state.sector.id}’e döndün. Artık büyük, sıcak bir evin ve ömür boyu yetecek erzağın var. Ama kapının dışındaki sokaklar hâlâ aç.`,
      choices: [
        {
          label: 'Erzağının bir kısmını gizlice komşularla paylaş',
          hint: 'Kıvılcım +1',
          run: (s) => {
            s.kivilcim += 1;
            return 'Kapının önüne bırakılan paketler sessizce el değiştiriyor. Kimse adını söylemiyor ama herkes biliyor.';
          }
        },
        {
          label: 'Kapını kapat ve yalnızca aileni koru',
          hint: 'Başkent şüphesi azalır',
          run: (s) => {
            s.baskentSuphesi = Math.max(0, s.baskentSuphesi - 1);
            return 'Barış muhafızları evinin önünden sorunsuz geçiyor. Güvenlik sessizlikle satın alınır.';
          }
        }
      ]
    },
    {
      eyebrow: 'ZAFER TURU · 2/6',
      title: 'Başkanın ziyareti',
      text: 'Tur başlamadan bir gün önce Başkan bizzat çalışma odana geliyor. Beyaz gül kokusu odayı dolduruyor. “Mıntıkalar seni izliyor,” diyor yumuşak bir sesle. “Onları yatıştır.”',
      choices: [
        {
          label: '“Emrinizdeyim,” de ve itaat sözü ver',
          hint: 'İtaat · Başkent şüphesi -1',
          run: (s) => {
            s.baskentSuphesi = Math.max(0, s.baskentSuphesi - 1);
            return 'Başkan gülümsüyor. “Akıllı bir galip uzun yaşar.” Ama odadan çıktığında hava hâlâ soğuk.';
          }
        },
        {
          label: '“Onlara yalnızca gerçeği söyleyeceğim,” diye yanıtla',
          hint: 'Meydan okuma · Kıvılcım +2 · Şüphe +2',
          run: (s) => {
            s.kivilcim += 2;
            s.baskentSuphesi += 2;
            return 'Başkan’ın gözleri kısılıyor. “Unutma, evinin etrafında çok fazla muhafız var.”';
          }
        },
        {
          label: '“Kimseyi kışkırtmayacağım ama yalan da söylemeyeceğim.”',
          hint: 'Denge · Kıvılcım +1 · Şüphe +1',
          run: (s) => {
            s.kivilcim += 1;
            s.baskentSuphesi += 1;
            return 'Ne boyun eğiyorsun ne de açık savaş ilan ediyorsun. Başkan dikkatle seni süzüp ayrılıyor.';
          }
        }
      ]
    },
    {
      eyebrow: 'ZAFER TURU · 3/6',
      title: 'Düşenlerin mıntıkası',
      text: `Zafer treni ilk büyük durağa yanaşıyor. Meydanda arenada düşen bir yarışmacının ailesi ön sırada bekliyor. Eline Başkent’in hazırladığı kâğıt tutuşturuldu.`,
      choices: [
        {
          label: 'Kâğıdı bırak ve kendi kelimelerinle onları onurlandır',
          hint: 'Kıvılcım +2 · Şüphe +1',
          run: (s) => {
            s.kivilcim += 2;
            s.baskentSuphesi += 1;
            return 'Meydandan tek bir ıslık yükseliyor, ardından binlerce el havaya kalkıyor. Muhafızlar hemen kalabalığı dağıtmaya başlıyor.';
          }
        },
        {
          label: 'Hazırlanan metni eksiksiz oku',
          hint: 'İtaat · Şüphe -1',
          run: (s) => {
            s.baskentSuphesi = Math.max(0, s.baskentSuphesi - 1);
            return 'Kalabalık sessizce dinliyor. Gözlerdeki hayal kırıklığını görüyorsun ama kimse zarar görmüyor.';
          }
        }
      ]
    },
    {
      eyebrow: 'ZAFER TURU · 4/6',
      title: 'Balkon konuşması',
      text: 'Turun ortasında kameralar her hareketini yakın çekimde yayınlıyor. Meydanın arkasında bir pankart açılıyor ve hızla indiriliyor.',
      choices: [
        {
          label: 'Pankartı görmezden gel, barış ve birlik mesajı ver',
          hint: 'Başkent memnun',
          run: (s) => {
            s.baskentSuphesi = Math.max(0, s.baskentSuphesi - 1);
            return 'Yayın kesintisiz sürüyor. Başkent sunucuları olgunluğuna övgüler diziyor.';
          }
        },
        {
          label: 'Konuşmanı bir dakikalık sessizlikle bitir',
          hint: 'Kıvılcım +1 · Şüphe +1',
          run: (s) => {
            s.kivilcim += 1;
            s.baskentSuphesi += 1;
            return 'Tek bir yasaklı kelime etmeden her şeyi söylüyorsun. Ertesi sabah üç mıntıkada duvarlara senin işaretin çiziliyor.';
          }
        }
      ]
    },
    {
      eyebrow: 'ZAFER TURU · 5/6',
      title: 'Başkent Balosu',
      text: 'Altın avizeler, müzik ve gösteriş. Sponsorların etrafını sarmış, arenadaki en kanlı anlarını eğlenceli bir hikâye gibi soruyorlar.',
      choices: [
        {
          label: 'Gülümse, kadeh kaldır ve oyunu oyna',
          hint: 'İtaat · Şüphe -1',
          run: (s) => {
            s.baskentSuphesi = Math.max(0, s.baskentSuphesi - 1);
            return 'Başkent’in en sevilen galibi olarak anılıyorsun. Kimse senden korkmuyor, bu da seni hayatta tutuyor.';
          }
        },
        {
          label: 'Soğuk bir sessizlikle masadan kalk',
          hint: 'Kıvılcım +1 · Şüphe +1',
          run: (s) => {
            s.kivilcim += 1;
            s.baskentSuphesi += 1;
            return 'Müzik devam ediyor ama salonun yarısı arkandan fısıldaşmaya başlıyor.';
          }
        }
      ]
    },
    {
      eyebrow: 'ZAFER TURU · 6/6',
      title: '62. Oyunlar’ın kurası',
      text: 'Bir yıl geçti. Bu kez sahnede korkuyla bekleyen bir aday değil, yeni yarışmacıların akıl hocası olarak oturuyorsun. Zafer Turu burada bitiyor.',
      choices: [
        {
          label: 'Yeni yarışmacıya yaklaş: “Korkma, oyun değişiyor.”',
          hint: 'Sonu gör · Kıvılcım +1',
          run: (s) => {
            s.kivilcim += 1;
            return 'Gözlerindeki korku yerini küçük bir ışığa bırakıyor.';
          }
        },
        {
          label: 'Yeni yarışmacıya yaklaş: “Sadece hayatta kal, gerisini unut.”',
          hint: 'Sonu gör',
          run: () => 'Aynı cümleleri bir yıl önce sen dinlemiştin. Çark dönmeye devam ediyor.'
        }
      ]
    }
  ];

  return stops[stopIndex];
}

export function getPoliticalEpilogue(state) {
  if (state.kivilcim >= 4 && state.baskentSuphesi >= 3) {
    return {
      key: 'alev',
      title: 'Kıvılcım aleve döndü',
      text: 'Mıntıkalar artık yalnızca izlemiyor; senin jestlerini ve sessizliğini tekrar ediyor. Başkent’in sabrı tükendi ama bu kez fitili söndürecek gücü kalmadı.'
    };
  }
  if (state.baskentSuphesi >= 4) {
    return {
      key: 'bedel',
      title: 'Ağır bedel',
      text: 'Arenadan sağ çıktın ama Başkent seni asla affetmedi. Galipler Köyü’ndeki evin artık bir sığınak değil, altın parmaklıklı bir gözetim odası.'
    };
  }
  if (state.kivilcim >= 2) {
    return {
      key: 'kor',
      title: 'Küllerin altındaki kor',
      text: 'Açık bir isyan çıkmadı ama hiçbir şey eskisi gibi değil. İnsanlar adını hâlâ alçak sesle ve umutla anıyor.'
    };
  }
  return {
    key: 'vitrin',
    title: 'Başkent’in vitrini',
    text: 'Başkent senden memnun. Güvenli, parlak ve sessiz bir hayatın var; ama her yıl kura sabahı pencereden bakarken arenanın sesi kulağından gitmiyor.'
  };
}
