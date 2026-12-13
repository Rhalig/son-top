// ==========================================================================
// SON TOP — Cast: Mentors, Potential Allies, Rival Favorites, Random Names
// ==========================================================================

export const MENTORS = {
  1: { name: 'Aurelia', style: 'Gösterişli, hesapçı. Kameranın neyi sevdiğini ezbere bilir.' },
  2: { name: 'Kassian', style: 'Eski bir kılıç ustası. Acımayı zayıflık sayar.' },
  3: { name: 'Doran', style: 'Sessiz bir mühendis. Arenayı dev bir devre gibi okur.' },
  4: { name: 'Marena', style: 'Tuz kokan bir galip. Sabırla ağ örmeyi öğretir.' },
  5: { name: 'Volkan', style: 'Az konuşur, gözleri hiç sabit durmaz. Karanlıkta yürümeyi bilir.' },
  6: { name: 'Sera', style: 'Hızlı, sinirli, ilaç kokulu. Ayakta kalmanın bedelini iyi tanır.' },
  7: { name: 'Tarik', style: 'Baltasını hâlâ unutmamış. Kısa cümleler, sert tavsiyeler.' },
  8: { name: 'Lina', style: 'İnce hesaplı, ketum. Kimsenin fark etmediği dikişleri görür.' },
  9: { name: 'Ozan', style: 'Yorgun ama şefkatli. Açlığı ve sabrı bir arada taşır.' },
  10: { name: 'Baran', style: 'Sert eller, sakin ses. Hayvanları izler gibi rakipleri okur.' },
  11: { name: 'Zeynep', style: 'Ağaçları, kökleri ve rüzgârı tanır. Başkent’ten nefret eder.' },
  12: { name: 'Baltazar', style: 'Kadehini bırakmaz ama arenaya gelince tek bir sözü hayat kurtarır.' }
};

export const ALLY_SPECIALTIES = {
  su: {
    label: 'her gün su bulur',
    short: 'Su izcisi'
  },
  sifa: {
    label: 'yaralarını sarar',
    short: 'Şifacı'
  },
  dovus: {
    label: 'kavgada büyük destek olur',
    short: 'Dövüşçü'
  },
  nobet: {
    label: 'uykunu korur',
    short: 'Gözcü'
  }
};

export const ALLIES_POOL = [
  { name: 'Defne', sector: 11, age: 14, specialty: 'su', blurb: 'Toprağın kokusundan su damarını seçer. Sessiz ve hızlı.' },
  { name: 'Kaan', sector: 7, age: 17, specialty: 'dovus', blurb: 'Uzun boylu, ağır elli. Bir kez söz verirse geri adım atmaz.' },
  { name: 'Nehir', sector: 4, age: 15, specialty: 'su', blurb: 'Ağ örmeyi ve yağmur suyu biriktirmeyi çocukluğundan beri bilir.' },
  { name: 'Emir', sector: 3, age: 16, specialty: 'nobet', blurb: 'En ufak çıtırtıya uyanır. Kendi uykusundan çok çevreyi dinler.' },
  { name: 'Selin', sector: 8, age: 15, specialty: 'sifa', blurb: 'İnce parmakları yara dikmekte de bez sarmakta da ustadır.' },
  { name: 'Arda', sector: 10, age: 17, specialty: 'dovus', blurb: 'Sürülerin arasında büyümüş. Panik nedir bilmez.' },
  { name: 'İpek', sector: 6, age: 14, specialty: 'nobet', blurb: 'İstasyonların gölgesinde saklanarak büyümüş, keskin gözlü.' },
  { name: 'Yusuf', sector: 9, age: 16, specialty: 'sifa', blurb: 'Tahıl ambarlarındaki kazalardan sonra sargı ve otları öğrenmiş.' },
  { name: 'Mira', sector: 5, age: 16, specialty: 'nobet', blurb: 'Karanlıkta yönünü kaybetmez, iz bırakmadan yürür.' },
  { name: 'Kerem', sector: 12, age: 17, specialty: 'dovus', blurb: 'Maden ocağının tozuyla sertleşmiş, inatçı ve dayanıklı.' },
  { name: 'Ada', sector: 11, age: 13, specialty: 'sifa', blurb: 'Küçük, çevik; hangi yaprağın zehirli hangisinin ilaç olduğunu bilir.' },
  { name: 'Sarp', sector: 4, age: 18, specialty: 'dovus', blurb: 'Mızrak tutuşu düzgün. Favorilerle takılmak yerine tek başına kalmış.' }
];

export const FAVORITE_RIVALS = [
  { name: 'Tito', sector: 2, weapon: 'ağır mızrak', trait: 'acımasız ve doğrudan' },
  { name: 'Opala', sector: 1, weapon: 'ikiz hançer', trait: 'hızlı ve kameraya oynayan' },
  { name: 'Otelo', sector: 2, weapon: 'kısa kılıç', trait: 'soğukkanlı ve disiplinli' },
  { name: 'Oniks', sector: 1, weapon: 'yay ve ok', trait: 'sessiz ve keskin nişancı' }
];

export const PARTNER_NAMES = {
  kadin: ['Ece', 'Duru', 'Ceren', 'Sude', 'Beren', 'Lale', 'Derin', 'Maya', 'Asya', 'Elif'],
  erkek: ['Eren', 'Kuzey', 'Mert', 'Bora', 'Deniz', 'Atlas', 'Tuna', 'Çınar', 'Uras', 'Kaya']
};

export const MOTIVATIONS = [
  'Kimsenin arenada yapayalnız ölmesine izin vermemek için girdin.',
  'Geride bıraktığın eve tek parça dönebilmek için girdin.',
  'Başkent’e boyun eğmeden ayakta kalabileceğini göstermek için girdin.',
  'İsminin gökyüzünde bir top atışıyla silinmemesi için girdin.'
];

export function pickRandomPartnerName(playerSex, rng) {
  const list = playerSex === 'kadin' ? PARTNER_NAMES.erkek : PARTNER_NAMES.kadin;
  return list[Math.floor(rng() * list.length)];
}
