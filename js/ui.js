// ==========================================================================
// SON TOP — Gamemaker Console UI Controller (Single-Column + Slide Drawer)
// ==========================================================================

import { SECTORS, KNOWLEDGE_LABELS, ITEM_LABELS } from './data/sectors.js';
import { ALLY_SPECIALTIES } from './data/cast.js';
import { downloadShareCard } from './shareCard.js';
import { sound } from './audio.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatTurkishPhase(eyebrow) {
  return String(eyebrow || '')
    .replace(/MINTIKA/g, 'Mıntıka')
    .toLocaleLowerCase('tr-TR')
    .replace(/(^|\s|·\s)\S/g, (m) => m.toLocaleUpperCase('tr-TR'));
}

// 12 Sectors x 2 Tributes = 24 Tactical Matrix
function renderTributeMatrix(alive, playerSectorId = null) {
  const cols = [];
  let remaining = alive;
  const playerSlot = playerSectorId ? (playerSectorId - 1) * 2 : -1;

  // Build deterministic 24-slot alive array (always keeping playerSlot alive if alive > 0)
  const slots = new Array(24).fill(false);
  if (playerSlot >= 0 && alive > 0) {
    slots[playerSlot] = true;
    remaining -= 1;
  }
  for (let i = 0; i < 24 && remaining > 0; i++) {
    if (!slots[i]) {
      slots[i] = true;
      remaining -= 1;
    }
  }

  for (let s = 0; s < 12; s++) {
    const i1 = s * 2;
    const i2 = s * 2 + 1;
    const c1 = i1 === playerSlot ? 'player' : (slots[i1] ? 'alive' : 'fallen');
    const c2 = i2 === playerSlot ? 'player' : (slots[i2] ? 'alive' : 'fallen');
    cols.push(`
      <div class="matrix-col" title="Mıntıka ${s + 1}">
        <span class="matrix-sector-tag">${s + 1 < 10 ? `0${s + 1}` : s + 1}</span>
        <span class="matrix-slot ${c1}"></span>
        <span class="matrix-slot ${c2}"></span>
      </div>
    `);
  }

  return `<div class="matrix-24" aria-label="24 yarışmacı durum matrisi (${alive} hayatta)">${cols.join('')}</div>`;
}

// Compact 24-pip life bar right above scene title
function renderLifeStrip(alive, playerSectorId) {
  const playerIdx = Math.max(0, Math.min(23, (playerSectorId - 1) * 2));
  const pips = [];
  let rem = alive;
  const arr = new Array(24).fill(false);
  if (alive > 0) {
    arr[playerIdx] = true;
    rem -= 1;
  }
  for (let i = 0; i < 24 && rem > 0; i++) {
    if (!arr[i]) {
      arr[i] = true;
      rem -= 1;
    }
  }
  for (let i = 0; i < 24; i++) {
    const cls = i === playerIdx && alive > 0 ? 'player' : (arr[i] ? 'alive' : '');
    pips.push(`<span class="life-pip ${cls}"></span>`);
  }
  return `<div class="life-strip" aria-hidden="true">${pips.join('')}</div>`;
}

function renderDrawerMeter(label, value, max = 100, dangerCheck = false) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const cls = dangerCheck && value <= 30 ? 'm-fill danger' : 'm-fill';
  return `
    <div class="m-row">
      <span>${esc(label)}</span>
      <div class="m-track" role="progressbar" aria-label="${esc(label)}" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="${max}">
        <div class="${cls}" style="width: ${pct}%"></div>
      </div>
      <span>${value}</span>
    </div>
  `;
}

export class UIController {
  constructor(engine, els) {
    this.engine = engine;
    this.root = els.app;
    this.headerPhase = els.headerPhase;
    this.navHomeBtn = els.navHomeBtn;
    this.navRulesBtn = els.navRulesBtn;

    this.screen = 'home';
    this.shareOpen = false;
    this.copied = false;

    this.setupState = {
      name: '',
      partnerName: '',
      sector: 'random',
      sex: 'kadin',
      age: 'random',
      build: 'random'
    };

    this._bindEvents();
  }

  _bindEvents() {
    window.addEventListener('keydown', (e) => {
      if (this.screen !== 'game') return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const s = this.engine.state;
      if (!s) return;

      if (s.lastOutcome) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          sound.click();
          this.engine.continueAfterOutcome();
          this.render();
        }
        return;
      }

      const num = Number(e.key);
      if (num >= 1 && num <= 5) {
        const btn = this.root.querySelector(`[data-choice="${num - 1}"]`);
        if (btn) {
          e.preventDefault();
          btn.click();
        }
      }
    });
  }

  goHome() {
    this.screen = 'home';
    this.shareOpen = false;
    this.render();
  }

  goRules() {
    this.screen = 'rules';
    this.render();
  }

  render() {
    const s = this.engine.state;
    if (this.screen === 'game' && s && s.phase === 'end') {
      this.screen = 'end';
    }

    const isHome = this.screen === 'home';
    document.body.classList.toggle('mode-game', this.screen === 'game');
    this.navHomeBtn.classList.toggle('hidden', isHome);
    this.navRulesBtn.classList.toggle('hidden', this.screen === 'rules');

    if (isHome) {
      this.headerPhase.textContent = '61. Oyunlar';
      this._renderHome();
    } else if (this.screen === 'rules') {
      this.headerPhase.textContent = 'Nasıl Çalışır';
      this._renderRules();
    } else if (this.screen === 'setup') {
      this.headerPhase.textContent = 'Kura Kaydı';
      this._renderSetup();
    } else if (this.screen === 'game') {
      this._renderGame();
    } else if (this.screen === 'end') {
      this.headerPhase.textContent = '61. Oyunlar · Sonuç';
      this._renderEnd();
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ---- HOME SCREEN ----
  _renderHome() {
    const saved = this.engine.loadSavedRun();
    const stats = this.engine.loadStats();

    const resumeHtml = saved
      ? `
        <div class="resume-strip">
          <div class="resume-info">
            <span>${saved.phase === 'end' ? 'SON KAYIT' : 'DEVAM EDEN YARIŞMACI'}</span>
            ${esc(saved.name)} · Mıntıka ${saved.sector.id} (${saved.alive}/24)
          </div>
          <button type="button" class="btn-secondary" id="btn-resume">
            ${saved.phase === 'end' ? 'Sonucu Gör' : 'Devam Et'}
          </button>
        </div>
      `
      : '';

    const statsText = stats.games > 0
      ? `${stats.games} oyun · ${stats.wins} zafer`
      : '12 mıntıka · 7 arena · tek galip';

    this.root.innerHTML = `
      <section class="stage-enter">
        ${renderTributeMatrix(24, null)}

        <h1 class="home-title">Son <span>Top</span></h1>
        <p class="home-lead">Yirmi dört kişi arenaya girer, yalnızca biri çıkar. Gong çalmadan önce verdiğin her karar bahis oranını değiştirir; içeride tek bir yanlış adım her şeyi bitirebilir.</p>

        ${resumeHtml}

        <div class="btn-row">
          <button type="button" class="btn-primary" id="btn-start">Kuraya Katıl →</button>
          <button type="button" class="btn-secondary" id="btn-rules">Nasıl Çalışır</button>
        </div>

        <div class="home-meta-row">
          <span>61. Oyunlar · Başkent Yayını</span>
          <span>${esc(statsText)}</span>
        </div>
      </section>
    `;

    this.root.querySelector('#btn-start').addEventListener('click', () => {
      sound.click();
      this.screen = 'setup';
      this.render();
    });

    this.root.querySelector('#btn-rules').addEventListener('click', () => {
      sound.click();
      this.screen = 'rules';
      this.render();
    });

    const resumeBtn = this.root.querySelector('#btn-resume');
    if (resumeBtn) {
      resumeBtn.addEventListener('click', () => {
        sound.click();
        this.screen = saved.phase === 'end' ? 'end' : 'game';
        this.render();
      });
    }
  }

  // ---- RULES ----
  _renderRules() {
    this.root.innerHTML = `
      <section class="stage-enter">
        <h1 class="page-title">Nasıl çalışır?</h1>
        <p class="page-sub">61. Oyunlar’da kura, gong öncesi hazırlık ve arena kuralları.</p>

        <div class="rules-list">
          <article class="rule-row">
            <h2>Kura</h2>
            <p>12 mıntıkadan toplam 24 yarışmacı seçilir. Gönüllü olmak büyük sponsorluk ve karizma kazandırır ama seni ilk günden hedef haline getirebilir.</p>
          </article>
          <article class="rule-row">
            <h2>Gong öncesi</h2>
            <p>Akıl hocan, 3 günlük eğitim istasyonları, ittifak seçimi, 1–12 arası Oyun Kurucular değerlendirmesi ve Valentim Lume canlı röportajı bahis oranını belirler.</p>
          </article>
          <article class="rule-row">
            <h2>7 farklı arena</h2>
            <p>Göl Ormanı, Donmuş Zirveler, Sisli Bataklık, Volkanik Ada, Harabe Şehir, Sular Kanyonu veya Tuz Çölü. Her haritanın su tüketimi ve tehlikesi farklıdır.</p>
          </article>
          <article class="rule-row">
            <h2>Gümüş paraşüt</h2>
            <p>Röportajda tutarlı bir persona koruyup sponsorluğunu yükseltirsen, arenada canın veya suyun kritik seviyeye düştüğünde gökyüzünden paraşüt inebilir.</p>
          </article>
          <article class="rule-row">
            <h2>İttifak ve çift zafer</h2>
            <p>Bir müttefik su bulur, yara sarar ya da gece nöbet tutar. Son ikiye sadık müttefikinle kalırsan Oyun Kuruculara meydan okuyup Çift Zafer kazanabilirsin.</p>
          </article>
          <article class="rule-row">
            <h2>Zafer Turu</h2>
            <p>Arenadan çıkmak son değil. Taç Giyme ve 6 duraklı Zafer Turu’nda Başkent’e itaat etmek ile mıntıkalarda kıvılcım yakmak arasında karar verirsin.</p>
          </article>
        </div>

        <div class="btn-row">
          <button type="button" class="btn-primary" id="btn-create">Yarışmacı Oluştur →</button>
          <button type="button" class="btn-ghost" id="btn-back-home">Geri dön</button>
        </div>
      </section>
    `;

    this.root.querySelector('#btn-create').addEventListener('click', () => {
      sound.click();
      this.screen = 'setup';
      this.render();
    });

    this.root.querySelector('#btn-back-home').addEventListener('click', () => {
      sound.click();
      this.goHome();
    });
  }

  // ---- CHARACTER SETUP ----
  _renderSetup() {
    const st = this.setupState;

    const sectorBtns = [
      `<button type="button" class="sector-btn" data-sector="random" aria-pressed="${st.sector === 'random'}">
        <span class="sector-btn-id">??</span>
        <span class="sector-btn-name">Rastgele</span>
      </button>`,
      ...SECTORS.map(
        (sec) => `
          <button type="button" class="sector-btn" data-sector="${sec.id}" aria-pressed="${String(st.sector) === String(sec.id)}">
            <span class="sector-btn-id">M${sec.id < 10 ? `0${sec.id}` : sec.id}</span>
            <span class="sector-btn-name">${esc(sec.name)}</span>
          </button>
        `
      )
    ].join('');

    const ageBtns = ['random', '12', '13', '14', '15', '16', '17', '18']
      .map(
        (a) => `<button type="button" class="seg-btn" data-age="${a}" aria-pressed="${st.age === a}">${a === 'random' ? 'Rastgele' : a}</button>`
      )
      .join('');

    const builds = [
      { id: 'random', label: 'Rastgele' },
      { id: 'kucuk', label: 'Küçük (gizlilik +)' },
      { id: 'orta', label: 'Orta (dengeli)' },
      { id: 'buyuk', label: 'İri (güç +)' }
    ];
    const buildBtns = builds
      .map(
        (b) => `<button type="button" class="seg-btn" data-build="${b.id}" aria-pressed="${st.build === b.id}">${esc(b.label)}</button>`
      )
      .join('');

    this.root.innerHTML = `
      <section class="stage-enter">
        <h1 class="page-title">Sen kimsin?</h1>
        <p class="page-sub">Yarışmacı kaydını tamamla. Mıntıkan yeteneklerini, akıl hocanı ve ilk sponsorluk ilgisini belirler.</p>

        <form class="console-form" id="setup-form" novalidate>
          <div class="form-2col">
            <div class="field-group">
              <label class="field-label" for="inp-name">Yarışmacı Adı</label>
              <input class="console-input" id="inp-name" name="name" type="text" maxlength="24" autocomplete="off" spellcheck="false" placeholder="Yarışmacının adı…" value="${esc(st.name)}" required>
              <p class="err-msg hidden" id="err-name"></p>
            </div>
            <div class="field-group">
              <label class="field-label" for="inp-partner">Mıntıka Ortağı (İsteğe Bağlı)</label>
              <input class="console-input" id="inp-partner" name="partnerName" type="text" maxlength="24" autocomplete="off" spellcheck="false" placeholder="Rastgele isim için boş bırak…" value="${esc(st.partnerName)}">
            </div>
          </div>

          <div class="field-group">
            <span class="field-label">Mıntıka</span>
            <div class="sector-grid" role="group" aria-label="Mıntıka seçimi">
              ${sectorBtns}
            </div>
            <div class="sector-inline-brief" id="sector-brief" aria-live="polite">
              ${this._renderSectorInlineHTML(st.sector)}
            </div>
          </div>

          <div class="form-2col">
            <div class="field-group">
              <span class="field-label">Cinsiyet</span>
              <div class="seg-group" role="group" aria-label="Cinsiyet">
                <button type="button" class="seg-btn" data-sex="kadin" aria-pressed="${st.sex === 'kadin'}">Kadın</button>
                <button type="button" class="seg-btn" data-sex="erkek" aria-pressed="${st.sex === 'erkek'}">Erkek</button>
              </div>
            </div>
            <div class="field-group">
              <span class="field-label">Yaş</span>
              <div class="seg-group" role="group" aria-label="Yaş">
                ${ageBtns}
              </div>
            </div>
          </div>

          <div class="field-group">
            <span class="field-label">Fiziksel Yapı</span>
            <div class="seg-group" role="group" aria-label="Fiziksel yapı">
              ${buildBtns}
            </div>
          </div>

          <div class="btn-row">
            <button type="submit" class="btn-primary">Kuraya Git →</button>
            <button type="button" class="btn-ghost" id="btn-setup-back">Geri dön</button>
          </div>
        </form>
      </section>
    `;

    const nameInput = this.root.querySelector('#inp-name');
    const partnerInput = this.root.querySelector('#inp-partner');
    const briefEl = this.root.querySelector('#sector-brief');

    nameInput.addEventListener('input', () => { this.setupState.name = nameInput.value; });
    partnerInput.addEventListener('input', () => { this.setupState.partnerName = partnerInput.value; });

    this.root.querySelectorAll('[data-sector]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.click();
        this.setupState.sector = btn.getAttribute('data-sector');
        this.root.querySelectorAll('[data-sector]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        briefEl.innerHTML = this._renderSectorInlineHTML(this.setupState.sector);
      });
    });

    this.root.querySelectorAll('[data-sex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.click();
        this.setupState.sex = btn.getAttribute('data-sex');
        this.root.querySelectorAll('[data-sex]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      });
    });

    this.root.querySelectorAll('[data-age]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.click();
        this.setupState.age = btn.getAttribute('data-age');
        this.root.querySelectorAll('[data-age]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      });
    });

    this.root.querySelectorAll('[data-build]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.click();
        this.setupState.build = btn.getAttribute('data-build');
        this.root.querySelectorAll('[data-build]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      });
    });

    this.root.querySelector('#btn-setup-back').addEventListener('click', () => {
      sound.click();
      this.goHome();
    });

    this.root.querySelector('#setup-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const errName = this.root.querySelector('#err-name');
      if (!nameInput.value.trim()) {
        errName.textContent = 'Devam etmek için yarışmacıya bir ad ver.';
        errName.classList.remove('hidden');
        nameInput.focus();
        return;
      }
      errName.classList.add('hidden');
      sound.click();
      this.engine.createNewRun({
        name: nameInput.value,
        sector: this.setupState.sector,
        sex: this.setupState.sex,
        age: this.setupState.age,
        build: this.setupState.build,
        partnerName: partnerInput.value
      });
      this.screen = 'game';
      this.render();
    });
  }

  _renderSectorInlineHTML(sectorVal) {
    if (sectorVal === 'random') {
      return `
        <strong>Rastgele Mıntıka</strong> — Kura seni 12 mıntıkadan birine yerleştirecek. İç mıntıkalar yüksek sponsorlukla, dış mıntıkalar hayatta kalma ve gizlilikle başlar.
        <div class="sector-inline-meta">
          <span>Başlangıç: +3 Yetenek</span>
          <span>Sponsorluk: 0–14</span>
        </div>
      `;
    }
    const sec = SECTORS.find((x) => x.id === Number(sectorVal));
    if (!sec) return '';
    return `
      <strong>Mıntıka ${sec.id} · ${esc(sec.name)}</strong> — ${esc(sec.shortDesc)}
      <div class="sector-inline-meta">
        <span>Güçlü yön: ${esc(sec.strongPoint)}</span>
        <span>İlk sponsorluk: ${sec.sponsorship}/100</span>
      </div>
    `;
  }

  // ---- GAMEPLAY (Single-Column Focused Flow) ----
  _renderGame() {
    const s = this.engine.state;
    if (!s) {
      this.goHome();
      return;
    }

    const scene = this.engine.getCurrentScene();
    if (!scene) {
      this.screen = 'end';
      this.render();
      return;
    }

    const phaseLabel = formatTurkishPhase(scene.eyebrow);
    this.headerPhase.textContent = phaseLabel;

    const noticesHtml = (s.notices || [])
      .map(
        (n) => `
          <div class="console-notice ${n.type === 'cannon' ? 'cannon' : ''}" role="status">
            <strong>${esc(n.kicker)}</strong>
            ${esc(n.text)}
          </div>
        `
      )
      .join('');

    let interactionHtml = '';
    if (s.lastOutcome) {
      const deltasHtml = (s.lastDeltas || []).length
        ? `<div class="delta-bar">${s.lastDeltas
            .map((d) => {
              if (d.textOnly) return `<span class="delta-tag">${esc(d.label)}</span>`;
              const sign = d.diff > 0 ? '+' : '';
              return `<span class="delta-tag ${d.diff < 0 ? 'neg' : ''}">${sign}${d.diff} ${esc(d.label)}</span>`;
            })
            .join('')}</div>`
        : '';

      const btnLabel = s.dead || s.pendingNextPhase === 'end' ? 'Sonucu Gör →' : 'Devam Et →';
      interactionHtml = `
        <div class="outcome-card">
          <p>${esc(s.lastOutcome)}</p>
          ${deltasHtml}
        </div>
        <button type="button" class="btn-primary" id="btn-continue">${btnLabel}</button>
        <p class="kbd-tip">Enter tuşuyla devam edebilirsin.</p>
      `;
    } else {
      const choicesHtml = scene.choices
        .map(
          (c, idx) => `
            <button type="button" class="choice-btn" data-choice="${idx}">
              <span class="choice-key">${idx + 1}</span>
              <span>
                <span class="choice-text">${esc(c.label)}</span>
                ${c.hint ? `<span class="choice-hint">${esc(c.hint)}</span>` : ''}
              </span>
              <span class="choice-arrow" aria-hidden="true">→</span>
            </button>
          `
        )
        .join('');

      interactionHtml = `
        <div class="choice-stack">${choicesHtml}</div>
        <p class="kbd-tip">Seçim yapmak için 1–${scene.choices.length} tuşlarını kullanabilirsin.</p>
      `;
    }

    this.root.innerHTML = `
      <div class="mobile-summary-bar" aria-label="Özet durum">
        <span><strong>${esc(s.name)}</strong> M${s.sector.id}</span>
        <span>Sağ <strong>${s.alive}/24</strong></span>
        <span>Can <strong class="${s.can <= 30 ? 'danger-val' : ''}">${s.can}</strong></span>
        ${s.inArena ? `<span>Su <strong class="${s.su <= 30 ? 'danger-val' : ''}">${s.su}</strong></span>` : ''}
        ${s.inArena ? `<span>Yemek <strong class="${s.yemek <= 30 ? 'danger-val' : ''}">${s.yemek}</strong></span>` : ''}
        <span>Bahis <strong class="gold-val">${esc(this.engine.getOddsText())}</strong></span>
      </div>

      <div class="console-game-grid">
        <section class="console-stage-col stage-enter">
          ${renderLifeStrip(s.alive, s.sector.id)}

          <h1 class="scene-title">${esc(scene.title)}</h1>
          <p class="scene-location">${esc(phaseLabel)}</p>

          ${noticesHtml}
          <div class="scene-prose"><p>${esc(scene.text)}</p></div>
          ${interactionHtml}
        </section>

        <aside class="dossier-panel" aria-label="Yarışmacı Dosyası">
          ${this._renderDossierHTML(s)}
        </aside>
      </div>
    `;

    const contBtn = this.root.querySelector('#btn-continue');
    if (contBtn) {
      contBtn.addEventListener('click', () => {
        sound.click();
        this.engine.continueAfterOutcome();
        this.render();
      });
    }

    this.root.querySelectorAll('[data-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sound.click();
        const idx = Number(btn.getAttribute('data-choice'));
        this.engine.choose(idx);
        this.render();
      });
    });
  }

  _renderDossierHTML(s) {
    const allyHtml = s.ally
      ? `
        <div class="dossier-section">
          <h3>İttifak</h3>
          <div class="drawer-kv">
            <div><span>Müttefik</span><span>${esc(s.ally.name)} (M${s.ally.sector})</span></div>
            <div><span>Durum</span><span>${s.ally.alive ? esc(this.engine.getAllyLoyaltyText(s.ally.loyalty)) : 'arenada düştü'}</span></div>
            ${s.ally.alive && s.ally.revealed ? `<div><span>Uzmanlık</span><span>${esc(ALLY_SPECIALTIES[s.ally.specialty].label)}</span></div>` : ''}
          </div>
        </div>
      `
      : '';

    const itemsHtml = s.items.length
      ? `
        <div class="dossier-section">
          <h3>Eşyalar</h3>
          <p class="dossier-sub" style="color: var(--ink-soft);">${s.items.map((i) => esc(ITEM_LABELS[i] || i)).join(', ')}</p>
        </div>
      `
      : '';

    const knowHtml = s.knowledge.length
      ? `
        <div class="dossier-section">
          <h3>Bildiklerin</h3>
          <p class="dossier-sub" style="color: var(--ink-soft);">${s.knowledge.map((k) => esc(KNOWLEDGE_LABELS[k] || k)).join(', ')}</p>
        </div>
      `
      : '';

    const tourHtml = s.inTour
      ? `
        <div class="dossier-section">
          <h3>Siyasi Denge</h3>
          <div class="drawer-kv">
            <div><span>Başkent</span><span>${esc(this.engine.getPoliticalLabels().citadel)}</span></div>
            <div><span>Mıntıkalar</span><span>${esc(this.engine.getPoliticalLabels().sectors)}</span></div>
          </div>
        </div>
      `
      : '';

    return `
      <div class="dossier-section">
        <div class="dossier-name-row">
          <h2 class="dossier-name">${esc(s.name)}</h2>
          <span class="dossier-odds">Bahis ${esc(this.engine.getOddsText())}</span>
        </div>
        <p class="dossier-sub">Mıntıka ${s.sector.id} · ${s.age} yaş · ${esc(this.engine.getSexLabel(s.sex))} · ${esc(this.engine.getBuildLabel(s.build))}</p>
      </div>

      <div class="dossier-section">
        <h3>24 Haraç Matrisi (${s.alive} hayatta)</h3>
        ${renderTributeMatrix(s.alive, s.sector.id)}
      </div>

      <div class="dossier-section">
        <h3>Hayati Değerler</h3>
        <div class="meter-stack">
          ${renderDrawerMeter('Can', s.can, 100, true)}
          ${s.inArena ? renderDrawerMeter('Su', s.su, 100, true) : ''}
          ${s.inArena ? renderDrawerMeter('Yemek', s.yemek, 100, true) : ''}
          ${renderDrawerMeter('Sponsorluk', s.sponsorluk, 100, false)}
        </div>
      </div>

      <div class="dossier-section">
        <h3>Yetenekler</h3>
        <div class="meter-stack">
          ${renderDrawerMeter('Güç', s.stats.guc, 10)}
          ${renderDrawerMeter('Çeviklik', s.stats.ceviklik, 10)}
          ${renderDrawerMeter('Hayatta kalma', s.stats.hayattaKalma, 10)}
          ${renderDrawerMeter('Gizlilik', s.stats.gizlilik, 10)}
          ${renderDrawerMeter('Karizma', s.stats.karizma, 10)}
        </div>
      </div>

      <div class="dossier-section">
        <h3>Kayıt Bilgileri</h3>
        <div class="drawer-kv">
          <div><span>Güçlü yön</span><span>${esc(s.sector.strongPoint)}</span></div>
          ${s.phase !== 'before_call' && s.phase !== 'call_square' && s.phase !== 'three_minutes' ? `<div><span>Akıl hocası</span><span>${esc(s.mentor.name)}</span></div>` : ''}
          ${s.inArena ? `<div><span>Arena</span><span>${esc(s.arena.name)}</span></div>` : ''}
          ${s.score !== null ? `<div><span>Değerlendirme</span><span>${s.score} / 12</span></div>` : ''}
          ${s.volunteered ? '<div><span>Kura</span><span style="color: var(--gold);">Gönüllü</span></div>' : ''}
        </div>
      </div>

      ${allyHtml}
      ${itemsHtml}
      ${knowHtml}
      ${tourHtml}
    `;
  }

  // ---- END SCREEN ----
  _renderEnd() {
    const s = this.engine.state;
    if (!s) {
      this.goHome();
      return;
    }

    const summary = this.engine.getEndSummary();

    const shareHtml = this.shareOpen
      ? `
        <div class="share-box">
          <button type="button" class="btn-primary" id="btn-dl-png">Görsel İndir (PNG)</button>
          <button type="button" class="btn-secondary" id="btn-share-x">X’te Paylaş</button>
          <button type="button" class="btn-secondary" id="btn-share-wa">WhatsApp</button>
          <button type="button" class="btn-secondary" id="btn-copy-text">${this.copied ? 'Kopyalandı' : 'Metni Kopyala'}</button>
        </div>
      `
      : '';

    const diaryHtml = s.diary.length
      ? `
        <div class="diary-box">
          <h2>Farkı yaratanlar</h2>
          <ul class="diary-ul">
            ${s.diary
              .map(
                (d) => `
                  <li class="diary-li">
                    <span class="diary-mark ${d.good ? '' : 'bad'}" aria-hidden="true">${d.good ? '✓' : '✕'}</span>
                    <span>${esc(d.text)}</span>
                  </li>
                `
              )
              .join('')}
          </ul>
        </div>
      `
      : '';

    this.root.innerHTML = `
      <section class="stage-enter">
        ${renderTributeMatrix(s.alive, s.sector.id)}

        <h1 class="page-title" style="${summary.won ? 'color: var(--gold);' : ''}">${esc(summary.headline)}</h1>
        <p class="scene-location">${esc(summary.epilogueTitle || formatTurkishPhase(summary.eyebrow))} · Mıntıka ${s.sector.id} · ${s.age} yaş · ${esc(s.arena.name)}</p>

        <p class="scene-prose">${esc(summary.detail)}</p>
        <p style="font-family: var(--font-prose); font-style: italic; color: var(--ink-muted); margin: -16px 0 24px;">${esc(s.motivation)}</p>

        <div class="end-summary-grid">
          <div class="end-stat">
            <div class="end-stat-val">${s.alive}/24</div>
            <div class="end-stat-lbl">Kalan</div>
          </div>
          <div class="end-stat">
            <div class="end-stat-val">${s.sponsorluk}</div>
            <div class="end-stat-lbl">Sponsor</div>
          </div>
          <div class="end-stat">
            <div class="end-stat-val">${s.score ?? '—'}</div>
            <div class="end-stat-lbl">Puan</div>
          </div>
          <div class="end-stat">
            <div class="end-stat-val">${s.day}</div>
            <div class="end-stat-lbl">Gün</div>
          </div>
        </div>

        <div class="btn-row">
          <button type="button" class="btn-primary" id="btn-new-run">Yeni Yarışmacı →</button>
          <button type="button" class="btn-secondary" id="btn-toggle-share" aria-expanded="${this.shareOpen}">Paylaş</button>
          <button type="button" class="btn-ghost" id="btn-end-home">Ana Sayfa</button>
        </div>

        ${shareHtml}
        ${diaryHtml}
      </section>
    `;

    const shareText = `Son Top (61. Oyunlar) — ${summary.headline}. Mıntıka ${s.sector.id} · ${s.arena.name} · Sponsorluk: ${s.sponsorluk}.`;

    this.root.querySelector('#btn-toggle-share').addEventListener('click', () => {
      sound.click();
      this.shareOpen = !this.shareOpen;
      this.copied = false;
      this.render();
    });

    if (this.shareOpen) {
      this.root.querySelector('#btn-dl-png').addEventListener('click', () => {
        sound.click();
        downloadShareCard(s, summary);
      });
      this.root.querySelector('#btn-share-x').addEventListener('click', () => {
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener');
      });
      this.root.querySelector('#btn-share-wa').addEventListener('click', () => {
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener');
      });
      this.root.querySelector('#btn-copy-text').addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(shareText);
          this.copied = true;
          this.render();
        } catch {
          // ignore
        }
      });
    }

    this.root.querySelector('#btn-new-run').addEventListener('click', () => {
      sound.click();
      this.engine.clearRun();
      this.screen = 'setup';
      this.shareOpen = false;
      this.render();
    });

    this.root.querySelector('#btn-end-home').addEventListener('click', () => {
      sound.click();
      this.goHome();
    });
  }
}
