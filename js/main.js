// ==========================================================================
// SON TOP — Gamemaker Console Entry Point
// ==========================================================================

import { GameEngine } from './engine.js';
import { UIController } from './ui.js';
import { sound } from './audio.js';

const els = {
  app: document.getElementById('app'),
  headerPhase: document.getElementById('header-phase'),
  navHomeBtn: document.getElementById('btn-nav-home'),
  navRulesBtn: document.getElementById('btn-nav-rules')
};

const brandHomeBtn = document.getElementById('btn-brand-home');
const soundBtn = document.getElementById('btn-sound');
const soundLabel = document.getElementById('sound-label');

const engine = new GameEngine();
const ui = new UIController(engine, els);

function syncSoundUI() {
  const on = sound.isEnabled();
  soundBtn.setAttribute('aria-pressed', String(on));
  soundLabel.textContent = on ? 'Ses: Açık' : 'Ses: Kapalı';
}

soundBtn.addEventListener('click', () => {
  sound.toggle();
  syncSoundUI();
});

els.navHomeBtn.addEventListener('click', () => {
  sound.click();
  ui.goHome();
});

els.navRulesBtn.addEventListener('click', () => {
  sound.click();
  ui.goRules();
});

brandHomeBtn.addEventListener('click', () => {
  sound.click();
  ui.goHome();
});

syncSoundUI();
ui.render();
