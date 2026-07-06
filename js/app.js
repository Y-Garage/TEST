// ── サイト設定（デプロイ後に書き換える） ───────────────────────────────────
const CONFIG = {
  siteUrl: 'https://asaichi-tarot.vercel.app',
  noteUrl: 'https://note.com/your_account/n/xxxxxxxxxx',
  journalName: '月刊タロットジャーナル ◯月号',
  xAccount: 'your_account'
};

// ── State ────────────────────────────────────────────────────────────────────
const STORAGE_KEY = 'asaichi_tarot_v1';

function todayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function isDebug() {
  return new URLSearchParams(location.search).get('debug') === '1';
}

function loadRecord() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)); }
  catch { return null; }
}

function saveRecord(rec) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rec));
}

// ── Elements ─────────────────────────────────────────────────────────────────
const el = {
  drawScreen: document.getElementById('draw-screen'),
  resultScreen: document.getElementById('result-screen'),
  cardFace: document.getElementById('card-face'),
  cardGlyph: document.getElementById('card-glyph'),
  drawBtn: document.getElementById('draw-btn'),
  resultEmoji: document.getElementById('result-emoji'),
  resultName: document.getElementById('result-name'),
  resultNameEn: document.getElementById('result-name-en'),
  keywords: document.getElementById('keywords'),
  resultMessage: document.getElementById('result-message'),
  resultAdvice: document.getElementById('result-advice'),
  shareBtn: document.getElementById('share-btn'),
  journalTag: document.getElementById('journal-tag'),
  journalName: document.getElementById('journal-name'),
  journalBtn: document.getElementById('journal-btn'),
  debugBadge: document.getElementById('debug-badge'),
};

// ── Init ─────────────────────────────────────────────────────────────────────
function init() {
  if (isDebug()) {
    const rec = loadRecord();
    if (rec && rec.date === todayKey()) localStorage.removeItem(STORAGE_KEY);
    if (el.debugBadge) el.debugBadge.style.display = 'block';
  }

  el.journalName.textContent = CONFIG.journalName;
  el.journalBtn.href = CONFIG.noteUrl;

  const rec = loadRecord();
  if (rec && rec.date === todayKey()) {
    renderResult(rec);
    showScreen('result');
  } else {
    showScreen('draw');
  }

  el.drawBtn.addEventListener('click', handleDraw);
}

function showScreen(name) {
  el.drawScreen.classList.toggle('active', name === 'draw');
  el.resultScreen.classList.toggle('active', name === 'result');
}

// ── Draw ─────────────────────────────────────────────────────────────────────
function handleDraw() {
  el.drawBtn.disabled = true;
  el.cardFace.classList.add('drawing');

  setTimeout(() => {
    const card = CARDS[Math.floor(Math.random() * CARDS.length)];
    const reversed = Math.random() < 0.35;
    const rec = { date: todayKey(), cardId: card.id, reversed };
    saveRecord(rec);

    el.cardFace.classList.remove('drawing');
    renderResult(rec);
    showScreen('result');
    el.drawBtn.disabled = false;
  }, 900);
}

function renderResult(rec) {
  const card = CARDS.find(c => c.id === rec.cardId);
  const variant = rec.reversed ? card.reversed : card.upright;

  el.resultEmoji.textContent = card.emoji;
  el.resultName.textContent = card.name;
  if (rec.reversed) {
    const tag = document.createElement('span');
    tag.className = 'reversed-tag';
    tag.textContent = '逆位置';
    el.resultName.appendChild(tag);
  }
  el.resultNameEn.textContent = card.nameEn + (rec.reversed ? ' (Reversed)' : '');
  el.keywords.innerHTML = card.keywords
    .map(k => `<span class="keyword-chip">${k}</span>`).join('');
  el.resultMessage.textContent = variant.message;
  el.resultAdvice.textContent = variant.advice;

  setupShare(card, variant, rec.reversed);
}

function setupShare(card, variant, reversed) {
  const text =
    `${todayKey()}の1枚は「${card.name}${reversed ? '（逆位置）' : ''}」${card.emoji}\n\n` +
    `${variant.message}\n\n#あさいちタロット`;
  const url = 'https://twitter.com/intent/tweet?' +
    `text=${encodeURIComponent(text)}&url=${encodeURIComponent(CONFIG.siteUrl)}`;
  el.shareBtn.href = url;
}

init();
