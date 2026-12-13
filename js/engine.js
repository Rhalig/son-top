// ==========================================================================
// SON TOP — Core Game Engine & State Machine
// ==========================================================================

import { SECTORS, KNOWLEDGE_LABELS, ITEM_LABELS } from './data/sectors.js';
import { MENTORS, ALLIES_POOL, FAVORITE_RIVALS, MOTIVATIONS, pickRandomPartnerName } from './data/cast.js';
import {
  getCallSquareScene,
  getThreeMinutesScene,
  getTrainScene,
  getTrainingScene,
  getAllianceScene,
  getAssessmentScene,
  getInterviewScene,
  getLastNightScene
} from './data/preArena.js';
import {
  ARENAS,
  getPlatformScene,
  getBloodbathScene,
  getDayScene,
  getNightScene,
  getFinaleScene
} from './data/arenas.js';
import { getCoronationScene, getTourScene, getPoliticalEpilogue } from './data/tour.js';
import { sound } from './audio.js';

const RUN_STORAGE_KEY = 'son_top_run_v1';
const STATS_STORAGE_KEY = 'son_top_stats_v1';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class GameEngine {
  constructor() {
    this.state = null;
    this._rngFn = Math.random;
  }

  clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  rng() {
    if (!this.state) return Math.random();
    this.state.rngStep = (this.state.rngStep || 0) + 1;
    const gen = mulberry32(this.state.seed + this.state.rngStep * 7919);
    return gen();
  }

  loadStats() {
    try {
      const raw = localStorage.getItem(STATS_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return { games: 0, wins: 0 };
  }

  saveStats(stats) {
    try {
      localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // ignore
    }
  }

  recordRunEnd(won) {
    if (!this.state || this.state.recorded) return;
    this.state.recorded = true;
    const stats = this.loadStats();
    stats.games += 1;
    if (won) stats.wins += 1;
    this.saveStats(stats);
    this.saveRun();
  }

  loadSavedRun() {
    try {
      const raw = localStorage.getItem(RUN_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.name && parsed.sector) {
        this.state = parsed;
        return parsed;
      }
    } catch {
      // ignore
    }
    return null;
  }

  saveRun() {
    if (!this.state) return;
    try {
      localStorage.setItem(RUN_STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // ignore
    }
  }

  clearRun() {
    this.state = null;
    try {
      localStorage.removeItem(RUN_STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  createNewRun(form) {
    const seed = Math.floor(Date.now() % 1000000000);
    const initRng = mulberry32(seed);

    const sectorIndex = form.sector === 'random'
      ? Math.floor(initRng() * SECTORS.length)
      : SECTORS.findIndex((s) => s.id === Number(form.sector));
    const sector = SECTORS[sectorIndex >= 0 ? sectorIndex : 11];

    const age = form.age === 'random'
      ? 12 + Math.floor(initRng() * 7)
      : Number(form.age);

    const builds = ['kucuk', 'orta', 'buyuk'];
    const build = form.build === 'random'
      ? builds[Math.floor(initRng() * builds.length)]
      : form.build;

    const partnerName = form.partnerName && form.partnerName.trim()
      ? form.partnerName.trim().slice(0, 24)
      : pickRandomPartnerName(form.sex, initRng);

    // Base stats = 3 across all 5
    const stats = {
      guc: 3,
      ceviklik: 3,
      hayattaKalma: 3,
      gizlilik: 3,
      karizma: 3
    };

    // Apply sector bonuses
    Object.entries(sector.bonuses).forEach(([k, v]) => {
      stats[k] = this.clamp(stats[k] + v, 1, 10);
    });

    // Apply age adjustments
    if (age >= 17) stats.guc = this.clamp(stats.guc + 1, 1, 10);
    if (age <= 13) stats.gizlilik = this.clamp(stats.gizlilik + 1, 1, 10);

    // Apply build adjustments
    if (build === 'kucuk') {
      stats.gizlilik = this.clamp(stats.gizlilik + 1, 1, 10);
      stats.guc = this.clamp(stats.guc - 1, 1, 10);
    } else if (build === 'buyuk') {
      stats.guc = this.clamp(stats.guc + 1, 1, 10);
      stats.gizlilik = this.clamp(stats.gizlilik - 1, 1, 10);
    }

    // Pick 3 random ally candidates not from player's sector
    const allyPool = ALLIES_POOL.filter((a) => a.sector !== sector.id);
    const shuffledAllies = [...allyPool].sort(() => initRng() - 0.5);
    const allyCandidates = shuffledAllies.slice(0, 3);

    // Pick arena and rival
    const arena = ARENAS[Math.floor(initRng() * ARENAS.length)];
    const rival = FAVORITE_RIVALS[Math.floor(initRng() * FAVORITE_RIVALS.length)];
    const motivation = MOTIVATIONS[Math.floor(initRng() * MOTIVATIONS.length)];

    this.state = {
      seed,
      rngStep: 0,
      name: form.name.trim().slice(0, 24),
      sex: form.sex,
      age,
      build,
      partnerName,
      sector,
      mentor: MENTORS[sector.id],
      arena,
      rival,
      motivation,
      allyCandidates,
      ally: null,
      volunteered: false,
      inArena: false,
      inTour: false,
      day: 0,
      alive: 24,
      can: 100,
      su: 100,
      yemek: 100,
      sponsorluk: sector.sponsorship,
      stats,
      score: null,
      persona: null,
      personaConsistent: true,
      knowledge: [...sector.knowledge],
      items: [],
      diary: [],
      notices: [],
      lastOutcome: null,
      lastDeltas: [],
      phase: 'before_call',
      feastDone: false,
      lastParachuteDay: -9,
      dead: false,
      won: false,
      doubleVictory: false,
      deathCause: '',
      baskentSuphesi: 1,
      kivilcim: 0,
      recorded: false
    };

    this.saveRun();
    return this.state;
  }

  // ---- Helpers for scene callbacks ----

  modStat(key, delta) {
    if (!delta) return;
    const prev = this.state.stats[key];
    this.state.stats[key] = this.clamp(prev + delta, 1, 10);
    const diff = this.state.stats[key] - prev;
    if (diff !== 0) {
      const names = {
        guc: 'Güç',
        ceviklik: 'Çeviklik',
        hayattaKalma: 'Hayatta kalma',
        gizlilik: 'Gizlilik',
        karizma: 'Karizma'
      };
      this._pendingDeltas.push({ label: names[key], diff });
    }
  }

  modMeter(key, delta) {
    if (!delta) return;
    const prev = this.state[key];
    this.state[key] = this.clamp(prev + delta, 0, 100);
    const diff = this.state[key] - prev;
    if (diff !== 0) {
      const names = { can: 'Can', su: 'Su', yemek: 'Yemek', sponsorluk: 'Sponsorluk' };
      this._pendingDeltas.push({ label: names[key], diff });
    }
  }

  addKnowledge(code) {
    if (!this.state.knowledge.includes(code)) {
      this.state.knowledge.push(code);
      this._pendingDeltas.push({ label: `Bilgi: ${KNOWLEDGE_LABELS[code] || code}`, diff: 1, textOnly: true });
    }
  }

  addItem(code) {
    if (!this.state.items.includes(code)) {
      this.state.items.push(code);
      this._pendingDeltas.push({ label: `Eşya: ${ITEM_LABELS[code] || code}`, diff: 1, textOnly: true });
    }
  }

  hasWeapon() {
    return this.state.items.some((i) => ['bicak', 'yay', 'mizrak'].includes(i));
  }

  addDiary(good, text) {
    if (this.state.diary.some((d) => d.text === text)) return;
    this.state.diary.push({ good, text });
  }

  statCheck(statKey, difficulty) {
    const s = this.state;
    const val = s.stats[statKey] || 3;
    let penalty = 0;
    if (s.can <= 45) penalty += 1;
    if (s.inArena && (s.su <= 25 || s.yemek <= 25)) penalty += 1;
    const roll = val - penalty + (this.rng() * 5 - 2.6);
    return roll >= difficulty;
  }

  killOthers(count) {
    const minKeep = this.state.ally && this.state.ally.alive ? 2 : 1;
    const removable = Math.max(0, this.state.alive - minKeep);
    const actual = Math.min(count, removable);
    if (actual > 0) {
      this.state.alive -= actual;
      sound.cannon();
    }
    return actual;
  }

  die(cause) {
    this.state.dead = true;
    this.state.can = 0;
    this.state.deathCause = cause;
    this.state.phase = 'end';
    sound.cannon();
    this.recordRunEnd(false);
    return cause;
  }

  getOddsText() {
    const s = this.state;
    if (!s || s.dead) return 'yok';
    const power =
      s.stats.guc +
      s.stats.ceviklik +
      s.stats.hayattaKalma +
      s.stats.gizlilik +
      s.stats.karizma +
      (s.score ? s.score * 1.4 : 0) +
      s.sponsorluk * 0.2 +
      (s.volunteered ? 5 : 0) -
      (100 - s.can) * 0.15;

    if (power >= 44) return 'favori';
    const ratio = this.clamp(Math.round(48 - power * 0.9), 2, Math.max(2, s.alive + 6));
    return `1 / ${ratio}`;
  }

  getBuildLabel(build) {
    const map = { kucuk: 'küçük yapı', orta: 'orta yapı', buyuk: 'iri yapı' };
    return map[build] || 'orta yapı';
  }

  getSexLabel(sex) {
    return sex === 'kadin' ? 'kadın' : 'erkek';
  }

  getAllyLoyaltyText(loyalty) {
    if (loyalty >= 82) return 'senin için ölür';
    if (loyalty >= 60) return 'sana güveniyor';
    if (loyalty >= 38) return 'sana mesafeli';
    return 'sana güvenmiyor';
  }

  getPoliticalLabels() {
    const s = this.state;
    const citadel = s.baskentSuphesi >= 4
      ? 'sabrı tükendi'
      : s.baskentSuphesi >= 3
        ? 'seni yakından izliyor'
        : s.baskentSuphesi >= 2
          ? 'unutmadı'
          : 'memnun';
    const sectors = s.kivilcim >= 4
      ? 'işaretlerini tekrarlıyor'
      : s.kivilcim >= 2
        ? 'dikkat kesilmeye başladı'
        : 'yalnızca izliyor';
    return { citadel, sectors };
  }

  // ---- Current Scene Resolver ----

  getCurrentScene() {
    const s = this.state;
    if (!s) return null;

    if (s.phase === 'before_call') {
      const v = s.sector.beforeScene;
      return {
        eyebrow: `MINTIKA ${s.sector.id} · KURA ÖNCESİ`,
        title: v.title,
        text: v.text,
        choices: v.choices.map((c) => ({
          label: c.label,
          hint: c.hint,
          run: (_st, eng) => {
            if (c.effects.guc) eng.modStat('guc', c.effects.guc);
            if (c.effects.ceviklik) eng.modStat('ceviklik', c.effects.ceviklik);
            if (c.effects.hayattaKalma) eng.modStat('hayattaKalma', c.effects.hayattaKalma);
            if (c.effects.gizlilik) eng.modStat('gizlilik', c.effects.gizlilik);
            if (c.effects.karizma) eng.modStat('karizma', c.effects.karizma);
            if (c.effects.sponsorluk) eng.modMeter('sponsorluk', c.effects.sponsorluk);
            if (c.effects.know) eng.addKnowledge(c.effects.know);
            return c.outcome;
          }
        }))
      };
    }

    if (s.phase === 'call_square') return getCallSquareScene(s);
    if (s.phase === 'three_minutes') return getThreeMinutesScene(s);
    if (s.phase === 'train') return getTrainScene(s);
    if (s.phase === 'training_0') return getTrainingScene(s, 0);
    if (s.phase === 'training_1') return getTrainingScene(s, 1);
    if (s.phase === 'training_2') return getTrainingScene(s, 2);
    if (s.phase === 'alliance') return getAllianceScene(s);
    if (s.phase === 'assessment') return getAssessmentScene(s);
    if (s.phase === 'interview_0') return getInterviewScene(s, 0);
    if (s.phase === 'interview_1') return getInterviewScene(s, 1);
    if (s.phase === 'interview_2') return getInterviewScene(s, 2);
    if (s.phase === 'last_night') return getLastNightScene(s);
    if (s.phase === 'arena_60') return getPlatformScene(s);
    if (s.phase === 'bloodbath') return getBloodbathScene(s);
    if (s.phase === 'arena_day') return getDayScene(s, () => this.rng());
    if (s.phase === 'arena_night') return getNightScene(s);
    if (s.phase === 'finale') return getFinaleScene(s);
    if (s.phase === 'coronation') return getCoronationScene(s);
    if (s.phase.startsWith('tour_')) {
      const idx = Number(s.phase.split('_')[1]);
      return getTourScene(s, idx);
    }

    return null;
  }

  // ---- Execute Choice & Advance Phase ----

  choose(choiceIndex) {
    const s = this.state;
    if (!s || s.phase === 'end') return null;

    const scene = this.getCurrentScene();
    if (!scene || !scene.choices[choiceIndex]) return null;

    this._pendingDeltas = [];
    s.notices = [];

    const choice = scene.choices[choiceIndex];
    const outcomeText = choice.run(s, this);

    s.lastOutcome = outcomeText;
    s.lastDeltas = this._pendingDeltas;

    // If the choice killed the player, stay on outcome then button goes to end
    if (s.dead) {
      s.pendingNextPhase = 'end';
      this.saveRun();
      return { outcomeText, deltas: s.lastDeltas, dead: true };
    }

    // Compute next phase
    s.pendingNextPhase = this._computeNextPhase(s.phase);
    this.saveRun();
    return { outcomeText, deltas: s.lastDeltas, dead: false };
  }

  continueAfterOutcome() {
    const s = this.state;
    if (!s) return;

    const next = s.pendingNextPhase || 'end';
    s.lastOutcome = null;
    s.lastDeltas = [];
    s.pendingNextPhase = null;
    s.notices = [];

    if (next === 'end') {
      s.phase = 'end';
      if (s.won) this.recordRunEnd(true);
      this.saveRun();
      return;
    }

    // Phase entry side-effects
    if (next === 'arena_60') {
      s.inArena = true;
    } else if (next === 'bloodbath') {
      sound.gong();
    } else if (next === 'arena_day') {
      s.day += 1;
      if (s.day > 1) {
        this._applyDailySurvivalTick();
      }
    } else if (next === 'coronation') {
      s.inTour = true;
    }

    if (!s.dead) {
      s.phase = next;
    } else {
      s.phase = 'end';
    }
    this.saveRun();
  }

  _computeNextPhase(current) {
    const linear = {
      before_call: 'call_square',
      call_square: 'three_minutes',
      three_minutes: 'train',
      train: 'training_0',
      training_0: 'training_1',
      training_1: 'training_2',
      training_2: 'alliance',
      alliance: 'assessment',
      assessment: 'interview_0',
      interview_0: 'interview_1',
      interview_1: 'interview_2',
      interview_2: 'last_night',
      last_night: 'arena_60',
      arena_60: 'bloodbath',
      bloodbath: 'arena_day',
      finale: 'coronation',
      coronation: 'tour_0',
      tour_0: 'tour_1',
      tour_1: 'tour_2',
      tour_2: 'tour_3',
      tour_3: 'tour_4',
      tour_4: 'tour_5',
      tour_5: 'end'
    };

    if (linear[current]) return linear[current];

    if (current === 'arena_day') {
      if (this.state.alive <= 2) return 'finale';
      return 'arena_night';
    }

    if (current === 'arena_night') {
      if (this.state.alive <= 2 || (this.state.alive <= 3 && this.state.day >= 6) || this.state.day >= 8) {
        return 'finale';
      }
      return 'arena_day';
    }

    return 'end';
  }

  _applyDailySurvivalTick() {
    const s = this.state;
    const mult = s.build === 'kucuk' ? 0.85 : s.build === 'buyuk' ? 1.25 : 1;
    const wDrain = Math.round(s.arena.waterDrain * mult);
    const fDrain = Math.round(s.arena.foodDrain * mult);

    s.su = this.clamp(s.su - wDrain, 0, 100);
    s.yemek = this.clamp(s.yemek - fDrain, 0, 100);

    // Night cannon shots (slower attrition, longer tension)
    const nightDeaths = this.killOthers(1 + Math.floor(this.rng() * 2));
    if (nightDeaths > 0) {
      s.notices.push({
        type: 'cannon',
        kicker: 'GECE TOP ATIŞI',
        text: nightDeaths === 1
          ? 'Gece boyunca gökyüzünde bir top atışı yankılandı.'
          : `Gece boyunca gökyüzünde ${nightDeaths} top atışı yankılandı.`
      });
    }

    // Low-loyalty ally betrayal check
    if (s.ally && s.ally.alive && s.ally.loyalty <= 35 && this.rng() < 0.55) {
      const betrayer = s.ally.name;
      s.ally = null;
      s.can = this.clamp(s.can - 24, 0, 100);
      if (s.items.length) s.items.pop();
      this.addDiary(false, `${betrayer} gece ihanet edip kaçtı`);
      s.notices.push({
        type: 'cannon',
        kicker: 'İHANET',
        text: `${betrayer} sen uyurken erzağından payını alıp seni yaralı bıraktı (-24 Can). Artık yalnızsın.`
      });
      if (s.can <= 0) {
        this.die(`${betrayer} gece karanlığında işini bitirdi.`);
        return;
      }
    }

    // Sponsor silver parachute check (strict & consumes sponsorship)
    if (
      s.sponsorluk >= 65 &&
      s.day - s.lastParachuteDay >= 3 &&
      (s.can <= 48 || s.su <= 32 || s.yemek <= 32)
    ) {
      s.lastParachuteDay = s.day;
      s.sponsorluk = this.clamp(s.sponsorluk - 18, 0, 100);
      sound.parachute();
      let gift = 'Başkent merhemi';
      if (s.can <= 48) {
        s.can = this.clamp(s.can + 22, 0, 100);
        gift = 'Başkent merhemi (+22 Can)';
      } else if (s.su <= 32) {
        s.su = this.clamp(s.su + 32, 0, 100);
        gift = 'gümüş matara (+32 Su)';
      } else {
        s.yemek = this.clamp(s.yemek + 32, 0, 100);
        gift = 'sıcak ekmek paketi (+32 Yemek)';
      }
      this.addDiary(true, 'Bir sponsor gümüş paraşütle imdadına yetişti');
      s.notices.push({
        type: 'sponsor',
        kicker: 'GÜMÜŞ PARAŞÜT',
        text: `Gökyüzünden küçük bir gümüş paraşüt süzüldü: ${gift}. Sponsorların bu hediye için kasayı zorladı.`
      });
    }

    // Severe dehydration / starvation damage
    if (s.su === 0 || s.yemek === 0) {
      s.can = this.clamp(s.can - 28, 0, 100);
      if (s.can <= 0) {
        this.die(s.su === 0 ? 'Susuzluk seni yere serdi.' : 'Açlık seni yere serdi.');
      }
    } else if (s.su <= 18 || s.yemek <= 18) {
      s.can = this.clamp(s.can - 10, 0, 100);
      if (s.can <= 0) {
        this.die('Bitkinlik ve yetersiz beslenme seni yere serdi.');
      }
    }
  }

  getEndSummary() {
    const s = this.state;
    const epilogue = s.won ? getPoliticalEpilogue(s) : null;
    return {
      won: s.won,
      doubleVictory: s.doubleVictory,
      eyebrow: s.won
        ? (s.doubleVictory ? 'ÇİFT ZAFER · 61. OYUNLAR' : 'GALİP · 61. OYUNLAR')
        : (s.day > 0 ? `OYUN BİTTİ · ${s.day}. GÜN` : 'OYUN BİTTİ · İLK GÜNDEN ÖNCE'),
      headline: s.won
        ? (s.doubleVictory ? `${s.name} ve ${s.ally.name} 61. Oyunlar’ı kazandı` : `${s.name} 61. Oyunlar’ı kazandı`)
        : `${s.name} için top atıldı`,
      detail: s.won ? epilogue.text : s.deathCause,
      epilogueTitle: epilogue ? epilogue.title : null
    };
  }
}
