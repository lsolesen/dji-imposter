import { UI_TEXT, MOTIVES_1944, ROUNDS, PEOPLE_1944 } from './data.js';
import { renderQrSvg } from './qr.js';
import { registerPwa } from './pwa-register.js';

const STORAGE_KEY = 'hvem_er_med_dji_1944_v8';

const MALE_PORTRAIT_POOL = [
  './images/portraits/male-1a.jpg',
  './images/portraits/male-2a.jpg',
  './images/portraits/male-3a.jpg',
  './images/portraits/male-4a.jpg',
  './images/portraits/male-5a.jpg',
  './images/portraits/male-6a.jpg',
  './images/portraits/male-7a.jpg',
  './images/portraits/male-8a.jpg',
  './images/portraits/male-9a.jpg',
  './images/portraits/male-1b.jpg',
  './images/portraits/male-5b.jpg',
  './images/portraits/male-8b.jpg'
];

const FEMALE_PORTRAIT_POOL = [
  './images/portraits/female-1.jpg',
  './images/portraits/female-2.jpg'
];

function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildRoster(seed, playerCount, imposterCount, assignmentMode) {
  const rng = mulberry32(hashSeed(`${seed.toUpperCase()}|${playerCount}|${imposterCount}|${assignmentMode}`));
  let seatRoles = [];

  if (assignmentMode === 'historical') {
    const resPool = seededShuffle(PEOPLE_1944.filter((p) => p.isResistance), rng);
    const civPool = seededShuffle(PEOPLE_1944.filter((p) => !p.isResistance), rng);
    const pickedRes = resPool.slice(0, imposterCount).map((person) => ({ person, roleIsResistance: true }));
    const pickedCiv = civPool.slice(0, playerCount - imposterCount).map((person) => ({ person, roleIsResistance: false }));
    seatRoles = seededShuffle([...pickedRes, ...pickedCiv], rng);
  } else {
    const chosenPeople = seededShuffle(PEOPLE_1944, rng).slice(0, playerCount);
    const impIndices = new Set(
      seededShuffle(
        Array.from({ length: playerCount }, (_, idx) => idx),
        rng
      ).slice(0, imposterCount)
    );
    seatRoles = chosenPeople.map((person, idx) => ({
      person,
      roleIsResistance: impIndices.has(idx)
    }));
  }

  const usedPortraits = new Set();
  let fIdx = 0;

  return seatRoles.map((entry, idx) => {
    let avatarUrl = entry.person.portrait;
    if (entry.person.isFemale) {
      avatarUrl = FEMALE_PORTRAIT_POOL[fIdx % FEMALE_PORTRAIT_POOL.length];
      fIdx++;
    } else if (usedPortraits.has(avatarUrl)) {
      const free = MALE_PORTRAIT_POOL.find((u) => !usedPortraits.has(u));
      if (free) avatarUrl = free;
    }
    usedPortraits.add(avatarUrl);

    return {
      seat: idx + 1,
      person: entry.person,
      avatarUrl,
      roleIsResistance: entry.roleIsResistance
    };
  });
}

function getMysteryAvatarUrl(seat) {
  const idx = ((seat - 1) % 8) + 1;
  return `./images/mystery/doe-${idx}.jpg`;
}

function randomSeed() {
  const chars = 'ABCDEFGHKLMNPQRSTUVWXYZ23456789';
  let out = 'DJI';
  for (let i = 0; i < 3; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function defaultState() {
  return {
    lang: 'da',
    view: 'poster',
    returnBoardView: 'board',
    gameStarted: false,
    hostClaimedSeat: null,
    playMode: 'multi',
    playerCount: 4,
    imposterCount: 1,
    assignmentMode: 'historical',
    seed: randomSeed(),
    playerNames: {},
    deliveredSeats: [],
    currentRound: 1,
    selectedSuspects: [],
    revealed: false,
    mobileTab: 1,
    mobileUnlocked: false, // Altid skjult ved åbning
    mobileSuspects: [],
    savedMobileGuess: null
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return { ...defaultState(), ...JSON.parse(raw), mobileUnlocked: false };
  } catch {
    return defaultState();
  }
}

let state = loadState();
let activePassSeat = null;
let activeModalSeat = null;
let activeModalUrl = '';

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

const $ = (id) => document.getElementById(id);

function applyPortrait(el, avatarUrl, person) {
  if (!person) {
    el.style.backgroundImage = `url('${avatarUrl}')`;
    el.style.backgroundSize = 'cover';
    el.style.backgroundPosition = 'center 18%';
    return;
  }
  const col = person.spriteIdx % 4;
  const row = Math.floor(person.spriteIdx / 4);
  const posX = (col / 3) * 100;
  const posY = row * 100;

  const img = new Image();
  img.onload = () => {
    el.style.backgroundImage = `url('${avatarUrl}')`;
    el.style.backgroundSize = 'cover';
    el.style.backgroundPosition = 'center 18%';
  };
  img.onerror = () => {
    el.style.backgroundImage = `url('./images/class-photo-1944.jpg')`;
    el.style.backgroundSize = '420% 235%';
    el.style.backgroundPosition = `${posX}% ${posY}%`;
  };
  img.src = avatarUrl;
}

function getSeatTitle(seat, namesMap = state.playerNames) {
  const custom = (namesMap[seat] || '').trim();
  if (custom) return custom;
  return state.lang === 'da' ? `Spiller #${seat}` : `Player #${seat}`;
}

function getBaseUrl() {
  return window.location.href.split('?')[0].split('#')[0];
}

function getSetupUrl() {
  return `${getBaseUrl()}?setup=1`;
}

function getPlayerHandUrl(seat) {
  const compactNames = {};
  for (let s = 1; s <= state.playerCount; s++) {
    const v = (state.playerNames[s] || '').trim();
    if (v) compactNames[s] = v.slice(0, 14);
  }
  const payload = {
    s: state.seed,
    n: state.playerCount,
    k: state.imposterCount,
    m: state.assignmentMode === 'historical' ? 'h' : 'r',
    i: seat,
    nm: compactNames
  };
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
  return `${getBaseUrl()}#p=${encoded}`;
}

function parseMobileHash() {
  const hash = window.location.hash || '';
  if (!hash.startsWith('#p=')) return null;
  try {
    const json = decodeURIComponent(escape(atob(hash.slice(3))));
    const p = JSON.parse(json);
    const namesMap = typeof p.nm === 'object' && p.nm !== null ? p.nm : (p.nm ? { [Number(p.i || 1)]: String(p.nm) } : {});
    return {
      seed: String(p.s || 'DJI44'),
      playerCount: Number(p.n || 4),
      imposterCount: Number(p.k || 1),
      assignmentMode: p.m === 'r' ? 'random' : 'historical',
      seat: Number(p.i || 1),
      namesMap
    };
  } catch {
    return null;
  }
}

function applyTranslations() {
  const t = UI_TEXT[state.lang];
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (t[key]) node.textContent = t[key];
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });
}

function getActiveResumeLabel() {
  if (state.returnBoardView === 'vote') {
    return state.lang === 'da' ? 'Afstemning' : 'Final Vote';
  }
  return state.lang === 'da' ? `Runde ${state.currentRound}` : `Round ${state.currentRound}`;
}

function resumeSavedGame() {
  state.view = state.gameStarted ? (state.returnBoardView === 'vote' ? 'vote' : 'board') : 'distribute';
  saveState();
  syncView();
}

function renderPoster() {
  $('posterQrMount').innerHTML = renderQrSvg(getSetupUrl());
  const hasSaved = state.gameStarted || state.deliveredSeats.length > 0 || Boolean(state.hostClaimedSeat);
  const banner = $('posterResumeBanner');
  banner.classList.toggle('hidden', !hasSaved);
  if (hasSaved) {
    $('posterResumeText').textContent =
      state.lang === 'da'
        ? `Aktivt spil gemt ved ${getActiveResumeLabel()}`
        : `Saved game at ${getActiveResumeLabel()}`;
    $('posterResumeBtn').textContent =
      state.lang === 'da'
        ? `FORTSÆT SPILLET (${getActiveResumeLabel().toUpperCase()}) →`
        : `RESUME GAME (${getActiveResumeLabel().toUpperCase()}) →`;
  }
}

function renderSelectOptions() {
  const hasSaved = state.gameStarted || state.deliveredSeats.length > 0;
  const topResume = $('setupResumeTopBtn');
  topResume.classList.toggle('hidden', !hasSaved);
  if (hasSaved) {
    topResume.textContent =
      state.lang === 'da'
        ? `Fortsæt (${getActiveResumeLabel()}) →`
        : `Resume (${getActiveResumeLabel()}) →`;
  }

  const pSel = $('playerCountSelect');
  pSel.innerHTML = '';
  for (let n = 3; n <= 12; n++) {
    const opt = document.createElement('option');
    opt.value = String(n);
    opt.textContent = state.lang === 'da' ? `${n} spillere` : `${n} players`;
    if (n === state.playerCount) opt.selected = true;
    pSel.appendChild(opt);
  }

  const maxImp = Math.min(4, Math.max(1, Math.floor(state.playerCount / 2)));
  if (state.imposterCount > maxImp) state.imposterCount = maxImp;
  const iSel = $('imposterCountSelect');
  iSel.innerHTML = '';
  for (let k = 1; k <= maxImp; k++) {
    const opt = document.createElement('option');
    opt.value = String(k);
    opt.textContent = state.lang === 'da' ? `${k} aktiv(e) modstandsfolk` : `${k} active resistance`;
    if (k === state.imposterCount) opt.selected = true;
    iSel.appendChild(opt);
  }

  $('assignmentModeSelect').value = state.assignmentMode;
  $('modeMultiBtn').classList.toggle('active', state.playMode === 'multi');
  $('modePassBtn').classList.toggle('active', state.playMode === 'pass');

  const namesGrid = $('playerNamesGrid');
  namesGrid.innerHTML = '';
  for (let s = 1; s <= state.playerCount; s++) {
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.placeholder = state.lang === 'da' ? `Spiller #${s} fornavn` : `Player #${s} name`;
    inp.value = state.playerNames[s] || '';
    inp.addEventListener('input', () => {
      state.playerNames[s] = inp.value;
      saveState();
    });
    namesGrid.appendChild(inp);
  }
}

// 3. ROLLEFORDELING (KUN NAVN UNDER PORTRÆT + STARTKNAP UNDER PORTRÆTTERNE)
function renderDistribute() {
  const t = UI_TEXT[state.lang];
  $('distSubtext').textContent = state.playMode === 'multi' ? t.distSubMulti : t.distSubPass;

  const backOrResetBtn = $('distBackSetupBtn');
  if (state.gameStarted) {
    backOrResetBtn.textContent = state.lang === 'da' ? '↺ Start et nyt spil' : '↺ Start a new game';
  } else {
    backOrResetBtn.textContent = t.backSetupBtnLabel;
  }

  const contBtn = $('continueToBoardBtn');
  if (state.gameStarted) {
    contBtn.textContent =
      state.returnBoardView === 'vote'
        ? (state.lang === 'da' ? '← TILBAGE TIL AFSTEMNING' : '← BACK TO VOTE')
        : (state.lang === 'da' ? `← TILBAGE TIL RUNDE ${state.currentRound}` : `← BACK TO ROUND ${state.currentRound}`);
  } else {
    contBtn.textContent =
      state.lang === 'da' ? 'START SPILLET (RUNDE 1) →' : 'START GAME (ROUND 1) →';
  }

  const myRoleBtn = $('distMyRoleBtn');
  myRoleBtn.classList.toggle('hidden', !state.hostClaimedSeat);
  if (state.hostClaimedSeat) {
    myRoleBtn.textContent = `👤 ${getSeatTitle(state.hostClaimedSeat)} →`;
  }

  const grid = $('dossierGrid');
  grid.innerHTML = '';

  for (let seat = 1; seat <= state.playerCount; seat++) {
    const isHostSeat = state.hostClaimedSeat === seat;
    const delivered = state.deliveredSeats.includes(seat) || isHostSeat;
    const doeUrl = getMysteryAvatarUrl(seat);

    const card = document.createElement('button');
    card.type = 'button';
    card.className = `hold-card selectable-card ${delivered ? 'delivered' : ''}`;

    let pillClass = 'pill-unknown';
    let pillText = state.lang === 'da' ? 'UKENDT' : 'UNKNOWN';
    if (isHostSeat) {
      pillClass = 'pill-ready';
      pillText = state.lang === 'da' ? 'DENNE ENHED ★' : 'THIS DEVICE ★';
    } else if (delivered) {
      pillClass = 'pill-ready';
      pillText = state.lang === 'da' ? 'UDLEVERET ✓' : 'DELIVERED ✓';
    }

    const ctaText =
      state.playMode === 'multi'
        ? (delivered
            ? (state.lang === 'da' ? 'Åbn igen' : 'Re-open')
            : (state.lang === 'da' ? 'Vælg spiller →' : 'Select player →'))
        : (state.lang === 'da' ? '👁 Åbn mappe →' : '👁 Open dossier →');

    card.innerHTML = `
      <div class="hold-portrait-wrap">
        <div class="hold-oval" style="background-image:url('${doeUrl}')"></div>
        <span class="portrait-pill ${pillClass}">${pillText}</span>
      </div>
      <div class="hold-name">${getSeatTitle(seat)}</div>
      <span class="hold-card-cta">${ctaText}</span>
    `;

    card.addEventListener('click', () => {
      if (state.playMode === 'multi') {
        openPlayerAssignModal(seat);
      } else {
        if (!state.deliveredSeats.includes(seat)) {
          state.deliveredSeats.push(seat);
          saveState();
        }
        openPassHand(seat, state.gameStarted ? state.currentRound : 1);
      }
    });

    grid.appendChild(card);
  }
}

function openPlayerAssignModal(seat) {
  activeModalSeat = seat;
  activeModalUrl = getPlayerHandUrl(seat);

  const title = getSeatTitle(seat);
  $('qrModalSeat').textContent = state.lang === 'da' ? `SPILLER #${seat}` : `PLAYER #${seat}`;
  $('qrModalHeading').textContent = title.toUpperCase();
  $('modalMysteryOval').style.backgroundImage = `url('${getMysteryAvatarUrl(seat)}')`;
  $('modalQrMount').innerHTML = renderQrSvg(activeModalUrl);
  $('playOnThisDeviceBtn').textContent = UI_TEXT[state.lang].playOnThisDeviceBtn;

  $('qrModal').classList.remove('hidden');
}

// Hjælper til rundeknapper i bunden af herobilledet på både #viewBoard og #viewVote
function renderHeroProgressPills(containerEl, activeStep) {
  containerEl.innerHTML = '';
  ROUNDS.forEach((item) => {
    const isAct = activeStep === item.num;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `hero-r-pill ${isAct ? 'active' : ''}`;
    const fullLabel = state.lang === 'da' ? item.tabDa : item.tabEn;
    b.textContent = isAct ? fullLabel : String(item.num);
    b.title = fullLabel;
    b.addEventListener('click', () => {
      state.currentRound = item.num;
      state.mobileTab = item.num;
      state.view = 'board';
      state.returnBoardView = 'board';
      saveState();
      syncView();
    });
    containerEl.appendChild(b);
  });

  const isVoteActive = activeStep === 6;
  const votePill = document.createElement('button');
  votePill.type = 'button';
  votePill.className = `hero-r-pill ${isVoteActive ? 'active' : ''}`;
  votePill.textContent = isVoteActive
    ? (state.lang === 'da' ? '★ Afstemning' : '★ Vote')
    : '★';
  votePill.title = state.lang === 'da' ? 'Gå til afstemning' : 'Go to vote';
  votePill.addEventListener('click', () => {
    state.view = 'vote';
    state.returnBoardView = 'vote';
    saveState();
    syncView();
  });
  containerEl.appendChild(votePill);
}

// 4. SPILLEBORD / RUNDEFORKLARINGER
function renderBoard() {
  const t = UI_TEXT[state.lang];
  state.gameStarted = true;
  state.returnBoardView = 'board';
  saveState();

  const r = ROUNDS[state.currentRound - 1] || ROUNDS[0];

  const quickMyRole = $('boardMyRoleQuickBtn');
  const hostBanner = $('hostRoleBanner');
  quickMyRole.classList.toggle('hidden', !state.hostClaimedSeat);
  hostBanner.classList.toggle('hidden', !state.hostClaimedSeat);

  if (state.hostClaimedSeat) {
    const myTitle = getSeatTitle(state.hostClaimedSeat);
    quickMyRole.textContent = state.lang === 'da' ? `👤 Min rolle (${myTitle}) →` : `👤 My role (${myTitle}) →`;
    $('hostRoleBannerText').textContent =
      state.lang === 'da'
        ? `Din egen rolle på denne enhed: ${myTitle}`
        : `Your role on this device: ${myTitle}`;
    $('boardOpenHostRoleBtn').textContent =
      state.lang === 'da'
        ? `ÅBN MIN ROLLE (RUNDE ${state.currentRound}) →`
        : `OPEN MY ROLE (ROUND ${state.currentRound}) →`;
  }

  renderHeroProgressPills($('boardRoundTabs'), state.currentRound);

  const imgEl = $('boardSceneImg');
  imgEl.onerror = () => { imgEl.src = './images/mission-1.jpg'; };
  imgEl.src = r.image;

  $('boardLocationTag').textContent = state.lang === 'da' ? r.locDa : r.locEn;
  $('boardRoundTitle').textContent = state.lang === 'da' ? r.titleDa : r.titleEn;
  $('boardHistoryText').textContent = state.lang === 'da' ? r.historyDa : r.historyEn;
  $('boardDiscussionPrompt').textContent = state.lang === 'da' ? r.promptDa : r.promptEn;

  $('prevRoundBtn').disabled = state.currentRound === 1;
  $('nextRoundBtn').textContent = state.currentRound < 5 ? t.nextRoundBtn : t.goToVoteBtn;

  const passDrawer = $('passModeDrawer');
  if (state.playMode === 'pass') {
    passDrawer.classList.remove('hidden');
    const chips = $('passPlayerChips');
    chips.innerHTML = '';
    for (let s = 1; s <= state.playerCount; s++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'secondary-btn';
      btn.style.padding = '8px 14px';
      btn.style.fontSize = '0.84rem';
      btn.textContent = `👁 ${getSeatTitle(s)}`;
      btn.addEventListener('click', () => openPassHand(s, state.currentRound));
      chips.appendChild(btn);
    }
  } else {
    passDrawer.classList.add('hidden');
  }
}

// 5. HOLDBILLEDE-AFSTEMNING & AFSLØRING
function renderHoldbilledeVoteUI({
  gridEl,
  revealPanelEl,
  instructionEl,
  roster,
  namesMap,
  suspects,
  isRevealed,
  imposterCount,
  onToggleSeat
}) {
  const t = UI_TEXT[state.lang];
  instructionEl.textContent = t.voteInstruction.replace('{count}', String(imposterCount));

  gridEl.innerHTML = '';
  roster.forEach((slot) => {
    const selected = suspects.includes(slot.seat);
    const card = document.createElement('button');
    card.type = 'button';

    if (!isRevealed) {
      card.className = `hold-card is-vote-card ${selected ? 'selected' : ''}`;
      const doeUrl = getMysteryAvatarUrl(slot.seat);
      const pillClass = selected ? 'pill-suspect' : 'pill-neutral';
      const pillTxt = selected
        ? (state.lang === 'da' ? 'MISTÆNKT !' : 'SUSPECT !')
        : (state.lang === 'da' ? 'UDPEG ?' : 'SELECT ?');

      card.innerHTML = `
        <div class="hold-portrait-wrap">
          <div class="hold-oval" style="background-image:url('${doeUrl}')"></div>
          <span class="portrait-pill ${pillClass}">${pillTxt}</span>
        </div>
        <div class="hold-name">${getSeatTitle(slot.seat, namesMap)}</div>
      `;
      card.addEventListener('click', () => onToggleSeat(slot.seat));
    } else {
      const isRes = slot.roleIsResistance;
      card.className = `hold-card ${isRes ? 'revealed-res' : 'revealed-civ'}`;
      const pillClass = isRes ? 'pill-res' : 'pill-civ';
      const pillTxt = isRes ? t.stampResistance : t.stampCivilian;

      card.innerHTML = `
        <div class="hold-portrait-wrap">
          <div class="hold-oval"></div>
          <span class="portrait-pill ${pillClass}">${pillTxt}</span>
        </div>
        <div class="hold-name">${getSeatTitle(slot.seat, namesMap)}</div>
        <div class="hold-subname" style="font-weight:700;color:var(--ink);margin-top:2px;">${slot.person.name}</div>
      `;
      applyPortrait(card.querySelector('.hold-oval'), slot.avatarUrl, slot.person);
    }

    gridEl.appendChild(card);
  });

  if (!revealPanelEl) return;
  if (!isRevealed) {
    revealPanelEl.classList.add('hidden');
    return;
  }

  revealPanelEl.classList.remove('hidden');
  const actualSeats = roster.filter((r) => r.roleIsResistance).map((r) => r.seat);
  const exactMatch =
    actualSeats.length === suspects.length &&
    actualSeats.every((s) => suspects.includes(s));

  const verdictTitle = exactMatch
    ? state.lang === 'da'
      ? 'GRUPPEN FANDT ALLE DE RIGTIGE MODSTANDSFOLK!'
      : 'YOUR GROUP IDENTIFIED EVERY RESISTANCE MEMBER!'
    : state.lang === 'da'
      ? 'MODSTANDSFOLKENE HOLDT DÆKHISTORIEN HELT FREM TIL 5. MAJ!'
      : 'THE RESISTANCE KEPT THEIR COVER INTACT UNTIL 5 MAY!';

  revealPanelEl.innerHTML = `<h3 class="comic-heading" style="margin-bottom:12px;">${verdictTitle}</h3>`;
  roster.forEach((slot) => {
    const row = document.createElement('div');
    row.className = 'reveal-row';
    const roleTag = slot.roleIsResistance
      ? `<span style="color:var(--crimson-deep);font-weight:700;">${t.stampResistance}${slot.person.resistanceGroup ? ` · ${slot.person.resistanceGroup}` : ''}</span>`
      : `<span style="color:var(--olive-deep);font-weight:700;">${t.stampCivilian}</span>`;

    row.innerHTML = `
      <div class="reveal-mini-oval"></div>
      <div>
        <div style="font-size:0.78rem;font-family:monospace;color:var(--ink);">${getSeatTitle(slot.seat, namesMap)} — ${roleTag}</div>
        <strong style="font-size:1.02rem;color:var(--ink);">${slot.person.name}</strong>
        <p style="margin:3px 0 0;font-size:0.88rem;color:var(--ink-muted);">
          ${state.lang === 'da' ? slot.person.factDa : slot.person.factEn}
        </p>
      </div>
    `;
    applyPortrait(row.querySelector('.reveal-mini-oval'), slot.avatarUrl, slot.person);
    revealPanelEl.appendChild(row);
  });

  const archiveDetails = document.createElement('details');
  archiveDetails.className = 'archive-photo-details';
  archiveDetails.innerHTML = `
    <summary>${state.lang === 'da' ? '📷 Se det originale holdbillede fra Vinterholdet 1944–45' : '📷 View the original 1944–45 Winter Cohort photograph'}</summary>
    <img src="./images/class-photo-full-1944.jpg" alt="Vinterholdet 1944-1945" loading="lazy" />
  `;
  revealPanelEl.appendChild(archiveDetails);
}

function renderVote() {
  state.gameStarted = true;
  state.returnBoardView = 'vote';
  saveState();

  const voteMyRoleBtn = $('voteMyRoleBtn');
  voteMyRoleBtn.classList.toggle('hidden', !state.hostClaimedSeat);
  if (state.hostClaimedSeat) {
    const myTitle = getSeatTitle(state.hostClaimedSeat);
    voteMyRoleBtn.textContent = state.lang === 'da' ? `👤 Min rolle (${myTitle}) →` : `👤 My role (${myTitle}) →`;
  }

  renderHeroProgressPills($('voteRoundTabs'), 6);

  // Skjul Tilbage/Afslør-knapperne når modstandsfolkene er afsløret, og vis stor grøn 'Start et nyt spil'-knap nederst
  $('votePreRevealActions').classList.toggle('hidden', state.revealed);
  $('votePostRevealFooter').classList.toggle('hidden', !state.revealed);

  const roster = buildRoster(state.seed, state.playerCount, state.imposterCount, state.assignmentMode);

  renderHoldbilledeVoteUI({
    gridEl: $('voteGrid'),
    revealPanelEl: $('revealPanel'),
    instructionEl: $('voteInstruction'),
    roster,
    namesMap: state.playerNames,
    suspects: state.selectedSuspects,
    isRevealed: state.revealed,
    imposterCount: state.imposterCount,
    onToggleSeat: (seat) => {
      if (state.revealed) return;
      if (state.selectedSuspects.includes(seat)) {
        state.selectedSuspects = state.selectedSuspects.filter((x) => x !== seat);
      } else if (state.selectedSuspects.length < state.imposterCount) {
        state.selectedSuspects.push(seat);
      }
      saveState();
      renderVote();
    }
  });
}

// 6. SPILLERSKÆRM (KOMPAKT MOBIL-TOPBAR, ENS HØJDE SKJULT/VIST, SMART RUNDELAYOUT)
function renderPlayerCard(params, modeType = 'hash') {
  const t = UI_TEXT[state.lang];
  const roster = buildRoster(params.seed, params.playerCount, params.imposterCount, params.assignmentMode);
  const slot = roster[params.seat - 1] || roster[0];
  const person = slot.person;
  const isRes = slot.roleIsResistance;
  const namesMap = params.namesMap || {};

  const seatTitle = getSeatTitle(slot.seat, namesMap);
  $('playerSeatBadge').textContent = seatTitle;

  const isHostMode = modeType === 'host';
  const showRole = Boolean(state.mobileUnlocked);

  // Menu under Spiller-knappen øverst til venstre
  $('playerToHostBoardMenuBtn').classList.toggle('hidden', !isHostMode);

  // SAMME 2-kolonne identitetskort i både skjult og åben tilstand -> ingen hop i højden!
  const ovalEl = $('playerAvatarOval');
  const stamp = $('playerRoleStamp');

  if (!showRole) {
    applyPortrait(ovalEl, getMysteryAvatarUrl(slot.seat), null);
    stamp.textContent = t.stampClassified;
    stamp.className = 'portrait-pill pill-unknown';
  } else {
    applyPortrait(ovalEl, slot.avatarUrl, person);
    stamp.textContent = isRes ? t.stampResistance : t.stampCivilian;
    stamp.className = `portrait-pill ${isRes ? 'pill-res' : 'pill-civ'}`;
  }

  $('playerMetaHidden').classList.toggle('hidden', showRole);
  $('playerMetaRevealed').classList.toggle('hidden', !showRole);

  $('roleHiddenCaption').textContent =
    state.lang === 'da'
      ? 'Hold skærmen for dig selv, når du åbner rollen.'
      : 'Keep your screen private when opening your role.';
  $('revealRoleInlineBtn').textContent = t.openMyRoleBtn;

  const toggleBtn = $('toggleRoleVisibilityBtn');
  toggleBtn.textContent = showRole
    ? (state.lang === 'da' ? '🔒 Skjul rolle' : '🔒 Hide role')
    : (state.lang === 'da' ? '👁 Åbn min rolle' : '👁 Open my role');

  const groupSuffix = isRes && person.resistanceGroup ? ` · ${person.resistanceGroup}` : '';
  $('playerYearRole').textContent = `${t.yourCharacterLabel}${groupSuffix}`;
  $('playerCharName').textContent = person.name;
  $('playerPublicBio').textContent = state.lang === 'da' ? person.bioDa : person.bioEn;

  // R1..R5 + ★ Gæt faner
  const tabs = $('playerRoundTabs');
  tabs.innerHTML = '';
  tabs.style.gridTemplateColumns = modeType === 'pass' ? 'repeat(5, 1fr)' : 'repeat(6, 1fr)';

  ROUNDS.forEach((rd) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `round-tab ${rd.num === state.mobileTab ? 'active' : ''}`;
    b.textContent = `R${rd.num}`;
    b.addEventListener('click', () => {
      state.mobileTab = rd.num;
      if (isHostMode) state.currentRound = rd.num;
      saveState();
      renderPlayerCard(params, modeType);
    });
    tabs.appendChild(b);
  });

  if (modeType !== 'pass') {
    const voteTab = document.createElement('button');
    voteTab.type = 'button';
    voteTab.className = `round-tab vote-tab ${state.mobileTab === 6 ? 'active' : ''}`;
    voteTab.textContent = state.lang === 'da' ? '★ Gæt' : '★ Guess';
    voteTab.addEventListener('click', () => {
      state.mobileTab = 6;
      saveState();
      renderPlayerCard(params, modeType);
    });
    tabs.appendChild(voteTab);
  }

  const isVoteTab = state.mobileTab === 6 && modeType !== 'pass';
  $('playerRoundContentCard').classList.toggle('hidden', isVoteTab);
  $('playerVoteContentCard').classList.toggle('hidden', !isVoteTab);

  if (!isVoteTab) {
    const rNum = Math.min(5, Math.max(1, state.mobileTab));
    const r = ROUNDS[rNum - 1];

    // Når rollen er SKJULT: vis scenebillede + klappet-ud historisk baggrund + samtale ved bordet.
    // Når rollen er ÅBEN: skjul stort billede & historisk baggrund, og vis kun rundetitel + samtale ved bordet + din rolleinstruks!
    $('playerPublicRoundIntro').classList.toggle('hidden', showRole);
    $('playerCompactRoundTitle').classList.toggle('hidden', !showRole);
    $('playerRoleRoundDetails').classList.toggle('hidden', !showRole);

    const tipsAcc = $('playerTipsAccordion');
    if (tipsAcc && tipsAcc.dataset.round !== String(rNum)) {
      tipsAcc.open = true;
      tipsAcc.dataset.round = String(rNum);
    }

    const thumbEl = $('playerRoundThumb');
    thumbEl.onerror = () => { thumbEl.src = './images/mission-1.jpg'; };
    thumbEl.src = r.image;

    const roundTitle = state.lang === 'da' ? r.titleDa : r.titleEn;
    $('playerRoundLoc').textContent = state.lang === 'da' ? r.locDa : r.locEn;
    $('playerRoundHeading').textContent = roundTitle;
    $('playerCompactRoundTitle').textContent = roundTitle;
    $('playerRoundSceneSummary').textContent = state.lang === 'da' ? r.historyDa : r.historyEn;
    $('playerBoardPromptText').textContent = state.lang === 'da' ? r.promptDa : r.promptEn;

    const motive = MOTIVES_1944[person.motiveKey] || MOTIVES_1944.faellesskab;

    const alibiBlock = $('playerAlibiBlock');
    alibiBlock.className = `guide-block primary-guide ${isRes ? 'guide-res' : 'guide-civ'}`;
    $('playerAlibiTitle').textContent = isRes
      ? state.lang === 'da' ? r.impTitleDa : r.impTitleEn
      : state.lang === 'da' ? r.civTitleDa : r.civTitleEn;

    if (rNum === 1) {
      $('playerAlibiBody').textContent = isRes
        ? (state.lang === 'da'
            ? `Du er med under dække ligesom de øvrige modstandsfolk på skolen. Fortæl roligt din personlige grund til at være på højskolen: ${motive.da}`
            : `You are here undercover just like the school’s other resistance members. Share your personal reason for coming: ${motive.en}`)
        : (state.lang === 'da' ? motive.da : motive.en);
      $('playerSampleQuote').textContent = state.lang === 'da' ? motive.quoteDa : motive.quoteEn;
    } else {
      $('playerAlibiBody').textContent = isRes
        ? (state.lang === 'da' ? r.impBodyDa : r.impBodyEn)
        : (state.lang === 'da' ? r.civBodyDa : r.civBodyEn);
      $('playerSampleQuote').textContent = isRes
        ? (state.lang === 'da' ? r.impSampleDa : r.impSampleEn)
        : (state.lang === 'da' ? r.civSampleDa : r.civSampleEn);
    }

    $('playerTacticBody').textContent = isRes
      ? (state.lang === 'da' ? r.impTacticDa : r.impTacticEn)
      : (state.lang === 'da' ? r.civTacticDa : r.civTacticEn);

    $('playerStepNav').classList.toggle('hidden', modeType === 'pass');
    $('playerPrevRoundBtn').disabled = rNum === 1;
    $('playerPrevRoundBtn').textContent = state.lang === 'da' ? '← Forrige runde' : '← Previous round';
    $('playerNextRoundBtn').textContent =
      rNum < 5
        ? (state.lang === 'da' ? `Næste: Runde ${rNum + 1} →` : `Next: Round ${rNum + 1} →`)
        : (state.lang === 'da' ? 'Gå til gæt (★) →' : 'Go to Guess (★) →');

    $('playerPrevRoundBtn').onclick = () => {
      if (state.mobileTab > 1) {
        state.mobileTab--;
        if (isHostMode) state.currentRound = state.mobileTab;
        saveState();
        renderPlayerCard(params, modeType);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    $('playerNextRoundBtn').onclick = () => {
      state.mobileTab = rNum < 5 ? rNum + 1 : 6;
      if (isHostMode && state.mobileTab <= 5) state.currentRound = state.mobileTab;
      saveState();
      renderPlayerCard(params, modeType);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  } else {
    renderHoldbilledeVoteUI({
      gridEl: $('playerVoteGrid'),
      revealPanelEl: null,
      instructionEl: $('playerVoteInstruction'),
      roster,
      namesMap,
      suspects: state.mobileSuspects,
      isRevealed: false,
      imposterCount: params.imposterCount,
      onToggleSeat: (seat) => {
        if (state.mobileSuspects.includes(seat)) {
          state.mobileSuspects = state.mobileSuspects.filter((x) => x !== seat);
        } else if (state.mobileSuspects.length < params.imposterCount) {
          state.mobileSuspects.push(seat);
        }
        saveState();
        renderPlayerCard(params, modeType);
      }
    });

    const saveBtn = $('savePlayerGuessBtn');
    const groupVoteBtn = $('goToGroupVoteFromPlayerBtn');
    const finishBtn = $('finishPlayerGameBtn');

    const hasValidSavedGuess =
      Array.isArray(state.savedMobileGuess) && state.savedMobileGuess.length === params.imposterCount;
    const matchesCurrentSelection =
      hasValidSavedGuess &&
      state.mobileSuspects.length === state.savedMobileGuess.length &&
      state.mobileSuspects.every((s) => state.savedMobileGuess.includes(s));

    saveBtn.classList.toggle('is-saved', matchesCurrentSelection);
    if (matchesCurrentSelection) {
      saveBtn.textContent = state.lang === 'da' ? '✓ GÆT GEMT' : '✓ GUESS SAVED';
    } else {
      saveBtn.textContent = state.lang === 'da' ? 'GEM MIT GÆT' : 'SAVE MY GUESS';
    }

    if (hasValidSavedGuess) {
      groupVoteBtn.classList.toggle('hidden', !isHostMode);
      groupVoteBtn.textContent =
        state.lang === 'da' ? '★ Fælles afstemning →' : '★ Group vote →';

      finishBtn.classList.toggle('hidden', isHostMode);
      finishBtn.textContent =
        state.lang === 'da' ? '↺ Afslut spil' : '↺ End game';
    } else {
      groupVoteBtn.classList.add('hidden');
      finishBtn.classList.add('hidden');
    }

    saveBtn.onclick = () => {
      if (state.mobileSuspects.length !== params.imposterCount) {
        alert(
          state.lang === 'da'
            ? `Vælg præcis ${params.imposterCount} spiller(e), før du gemmer dit gæt.`
            : `Select exactly ${params.imposterCount} player(s) before saving your guess.`
        );
        return;
      }
      state.savedMobileGuess = [...state.mobileSuspects];
      saveState();
      renderPlayerCard(params, modeType);
    };

    groupVoteBtn.onclick = () => {
      state.mobileUnlocked = false;
      state.view = 'vote';
      state.returnBoardView = 'vote';
      saveState();
      syncView();
    };

    finishBtn.onclick = leaveOrStopPlayerSession;

    $('playerBackToR5Btn').textContent = state.lang === 'da' ? '← Runde 5' : '← Round 5';
    $('playerBackToR5Btn').onclick = () => {
      state.mobileTab = 5;
      if (isHostMode) state.currentRound = 5;
      saveState();
      renderPlayerCard(params, modeType);
    };
  }

  $('donePassHandBtn').classList.toggle('hidden', modeType !== 'pass');
}

function openPassHand(seat, roundNum) {
  activePassSeat = seat;
  state.mobileTab = roundNum;
  state.mobileUnlocked = false;
  saveState();
  showOnlyView('viewPlayer');
  renderPlayerCard(
    {
      seed: state.seed,
      playerCount: state.playerCount,
      imposterCount: state.imposterCount,
      assignmentMode: state.assignmentMode,
      seat,
      namesMap: state.playerNames
    },
    'pass'
  );
}

function showOnlyView(viewId) {
  ['viewPoster', 'viewSetup', 'viewDistribute', 'viewBoard', 'viewVote', 'viewPlayer'].forEach((id) => {
    $(id).classList.toggle('hidden', id !== viewId);
  });
}

function getCurrentPlayerParamsAndMode() {
  const mobileParams = parseMobileHash();
  if (mobileParams) return { params: mobileParams, mode: 'hash' };
  if (activePassSeat) {
    return {
      params: {
        seed: state.seed,
        playerCount: state.playerCount,
        imposterCount: state.imposterCount,
        assignmentMode: state.assignmentMode,
        seat: activePassSeat,
        namesMap: state.playerNames
      },
      mode: 'pass'
    };
  }
  if (state.view === 'hostPlayer' && state.hostClaimedSeat) {
    return {
      params: {
        seed: state.seed,
        playerCount: state.playerCount,
        imposterCount: state.imposterCount,
        assignmentMode: state.assignmentMode,
        seat: state.hostClaimedSeat,
        namesMap: state.playerNames
      },
      mode: 'host'
    };
  }
  return null;
}

function closeAllMenus() {
  ['boardDropdownMenu', 'voteDropdownMenu', 'playerSeatDropdown'].forEach((id) => {
    if ($(id)) $(id).classList.add('hidden');
  });
}

function syncView() {
  applyTranslations();
  closeAllMenus();

  const playerCtx = getCurrentPlayerParamsAndMode();
  if (playerCtx) {
    showOnlyView('viewPlayer');
    renderPlayerCard(playerCtx.params, playerCtx.mode);
    return;
  }

  if (state.view === 'poster') {
    showOnlyView('viewPoster');
    renderPoster();
  } else if (state.view === 'setup') {
    showOnlyView('viewSetup');
    renderSelectOptions();
  } else if (state.view === 'distribute') {
    showOnlyView('viewDistribute');
    renderDistribute();
  } else if (state.view === 'board') {
    showOnlyView('viewBoard');
    renderBoard();
  } else if (state.view === 'vote') {
    showOnlyView('viewVote');
    renderVote();
  } else {
    state.view = 'poster';
    showOnlyView('viewPoster');
    renderPoster();
  }
}

function startFreshGameWithoutPrompt() {
  const keepLang = state.lang;
  const keepNames = state.playerNames;
  const keepCount = state.playerCount;
  const keepImp = state.imposterCount;
  const keepMode = state.playMode;
  const keepAssign = state.assignmentMode;
  state = {
    ...defaultState(),
    lang: keepLang,
    playerNames: keepNames,
    playerCount: keepCount,
    imposterCount: keepImp,
    playMode: keepMode,
    assignmentMode: keepAssign,
    view: 'setup',
    seed: randomSeed()
  };
  activePassSeat = null;
  saveState();
  syncView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function triggerResetGame() {
  if (!confirm(UI_TEXT[state.lang].newGameConfirm)) return;
  startFreshGameWithoutPrompt();
}

function leaveOrStopPlayerSession() {
  if (!confirm(UI_TEXT[state.lang].leavePlayerConfirm)) return;
  state.mobileUnlocked = false;
  state.mobileTab = 1;
  state.mobileSuspects = [];
  state.savedMobileGuess = null;
  activePassSeat = null;

  if (window.location.hash.startsWith('#p=')) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
    state.view = 'poster';
  } else if (state.view === 'hostPlayer') {
    state.hostClaimedSeat = null;
    state.view = state.gameStarted ? 'board' : 'setup';
  } else {
    state.view = 'setup';
  }
  saveState();
  syncView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goPoster() {
  state.view = 'poster';
  activePassSeat = null;
  saveState();
  syncView();
}

function init() {
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('setup') === '1' && state.view === 'poster' && !state.gameStarted) {
    state.view = 'setup';
    saveState();
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      saveState();
      syncView();
    });
  });

  document.addEventListener('click', (e) => {
    if ($('boardMenuWrap') && !$('boardMenuWrap').contains(e.target)) {
      $('boardDropdownMenu').classList.add('hidden');
    }
    if ($('voteMenuWrap') && !$('voteMenuWrap').contains(e.target)) {
      $('voteDropdownMenu').classList.add('hidden');
    }
    if ($('playerMenuWrap') && !$('playerMenuWrap').contains(e.target)) {
      $('playerSeatDropdown').classList.add('hidden');
    }
  });

  const toggleRoleNow = () => {
    state.mobileUnlocked = !state.mobileUnlocked;
    saveState();
    syncView();
  };
  $('toggleRoleVisibilityBtn').addEventListener('click', toggleRoleNow);
  $('revealRoleInlineBtn').addEventListener('click', toggleRoleNow);

  // Spiller-menu øverst til venstre på spillerkortet
  $('playerSeatMenuBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    $('playerSeatDropdown').classList.toggle('hidden');
  });

  $('playerToHostBoardMenuBtn').addEventListener('click', () => {
    state.mobileUnlocked = false;
    state.gameStarted = true;
    if (state.mobileTab >= 1 && state.mobileTab <= 5) {
      state.currentRound = state.mobileTab;
    }
    state.view = state.mobileTab === 6 ? 'vote' : 'board';
    saveState();
    syncView();
  });

  $('playerStopGameMenuBtn').addEventListener('click', leaveOrStopPlayerSession);

  // Modal luk
  $('qrModal').addEventListener('click', (e) => {
    if (e.target === $('qrModal')) $('qrModal').classList.add('hidden');
  });
  $('closeQrModalXBtn').addEventListener('click', () => $('qrModal').classList.add('hidden'));

  // Spilmenu på Rundeforklaringer & Afstemning
  $('boardMenuBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    $('boardDropdownMenu').classList.toggle('hidden');
  });

  $('voteMenuBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    $('voteDropdownMenu').classList.toggle('hidden');
  });

  $('menuShowQrBtn').addEventListener('click', () => {
    state.returnBoardView = 'board';
    state.view = 'distribute';
    saveState();
    syncView();
  });

  $('voteQrBtn').addEventListener('click', () => {
    state.returnBoardView = 'vote';
    state.view = 'distribute';
    saveState();
    syncView();
  });

  $('menuResetBtn').addEventListener('click', triggerResetGame);
  $('voteResetBtn').addEventListener('click', triggerResetGame);
  $('postRevealNewGameBtn').addEventListener('click', startFreshGameWithoutPrompt);

  $('posterResumeBtn').addEventListener('click', resumeSavedGame);
  $('setupResumeTopBtn').addEventListener('click', resumeSavedGame);

  // Hurtigt 1-til-1 skift mellem QR-forside og Start/Opsætning i øverste venstre hjørne
  $('posterTopStartBtn').addEventListener('click', () => {
    state.view = 'setup';
    saveState();
    syncView();
  });
  $('setupBackPosterBtn').addEventListener('click', goPoster);

  $('distBackSetupBtn').addEventListener('click', () => {
    if (state.gameStarted) {
      triggerResetGame();
    } else {
      state.view = 'setup';
      saveState();
      syncView();
    }
  });

  // Genveje til værtens egen rolle
  const openHostOwnRole = () => {
    if (!state.hostClaimedSeat) return;
    state.mobileTab = state.view === 'vote' ? 6 : state.currentRound;
    state.mobileUnlocked = false;
    state.view = 'hostPlayer';
    saveState();
    syncView();
  };
  $('distMyRoleBtn').addEventListener('click', openHostOwnRole);
  $('boardMyRoleQuickBtn').addEventListener('click', openHostOwnRole);
  $('boardOpenHostRoleBtn').addEventListener('click', openHostOwnRole);
  $('voteMyRoleBtn').addEventListener('click', openHostOwnRole);

  $('voteBackR5TopBtn').addEventListener('click', () => {
    state.view = 'board';
    state.returnBoardView = 'board';
    saveState();
    syncView();
  });

  $('goToSetupBtn').addEventListener('click', () => {
    state.view = 'setup';
    saveState();
    syncView();
  });

  $('modeMultiBtn').addEventListener('click', () => {
    state.playMode = 'multi';
    saveState();
    renderSelectOptions();
  });

  $('modePassBtn').addEventListener('click', () => {
    state.playMode = 'pass';
    saveState();
    renderSelectOptions();
  });

  $('playerCountSelect').addEventListener('change', (e) => {
    state.playerCount = Number(e.target.value);
    saveState();
    renderSelectOptions();
  });

  $('imposterCountSelect').addEventListener('change', (e) => {
    state.imposterCount = Number(e.target.value);
    saveState();
  });

  $('assignmentModeSelect').addEventListener('change', (e) => {
    state.assignmentMode = e.target.value;
    saveState();
  });

  $('dealRolesBtn').addEventListener('click', () => {
    state.seed = randomSeed();
    state.deliveredSeats = [];
    state.hostClaimedSeat = null;
    state.gameStarted = false;
    state.returnBoardView = 'board';
    state.currentRound = 1;
    state.mobileTab = 1;
    state.selectedSuspects = [];
    state.mobileSuspects = [];
    state.savedMobileGuess = null;
    state.revealed = false;
    state.mobileUnlocked = false;
    state.view = 'distribute';
    saveState();
    syncView();
  });

  $('continueToBoardBtn').addEventListener('click', () => {
    if (!state.gameStarted) {
      state.gameStarted = true;
      state.currentRound = 1;
      state.view = 'board';
    } else {
      state.view = state.returnBoardView === 'vote' ? 'vote' : 'board';
    }
    saveState();
    syncView();
  });

  $('prevRoundBtn').addEventListener('click', () => {
    if (state.currentRound > 1) {
      state.currentRound--;
      state.mobileTab = state.currentRound;
      saveState();
      renderBoard();
    }
  });

  $('nextRoundBtn').addEventListener('click', () => {
    if (state.currentRound < 5) {
      state.currentRound++;
      state.mobileTab = state.currentRound;
      saveState();
      renderBoard();
    } else {
      state.view = 'vote';
      state.returnBoardView = 'vote';
      saveState();
      syncView();
    }
  });

  $('backToBoardBtn').addEventListener('click', () => {
    state.view = 'board';
    state.returnBoardView = 'board';
    saveState();
    syncView();
  });

  $('revealTruthBtn').addEventListener('click', () => {
    if (state.revealed) return;
    const warnText =
      state.lang === 'da'
        ? 'Er I sikre på, at alle er færdige med at gætte? Når modstandsfolkene afsløres, vises alles roller.'
        : 'Are you sure everyone has finished guessing? Revealing the resistance shows all roles.';
    if (!confirm(warnText)) return;
    state.revealed = true;
    saveState();
    renderVote();
  });

  $('donePassHandBtn').addEventListener('click', () => {
    state.mobileUnlocked = false;
    activePassSeat = null;
    state.gameStarted = true;
    state.view = 'board';
    saveState();
    syncView();
  });

  $('closeQrModalBtn').addEventListener('click', () => {
    if (activeModalSeat && !state.deliveredSeats.includes(activeModalSeat)) {
      state.deliveredSeats.push(activeModalSeat);
      saveState();
      renderDistribute();
    }
    $('qrModal').classList.add('hidden');
  });

  $('playOnThisDeviceBtn').addEventListener('click', () => {
    if (!activeModalSeat) return;
    state.hostClaimedSeat = activeModalSeat;
    if (!state.deliveredSeats.includes(activeModalSeat)) {
      state.deliveredSeats.push(activeModalSeat);
    }
    state.gameStarted = true;
    state.mobileTab = state.currentRound;
    state.mobileUnlocked = false;
    state.view = 'hostPlayer';
    $('qrModal').classList.add('hidden');
    saveState();
    syncView();
  });

  $('copyRoleLinkBtn').addEventListener('click', async () => {
    if (activeModalSeat && !state.deliveredSeats.includes(activeModalSeat)) {
      state.deliveredSeats.push(activeModalSeat);
      saveState();
      renderDistribute();
    }
    try {
      await navigator.clipboard.writeText(activeModalUrl);
      $('copyRoleLinkBtn').textContent = UI_TEXT[state.lang].copiedToast;
      setTimeout(() => {
        $('copyRoleLinkBtn').textContent = UI_TEXT[state.lang].copyLinkBtn;
      }, 1500);
    } catch {
      prompt('Kopiér link:', activeModalUrl);
    }
  });

  window.addEventListener('hashchange', syncView);
  syncView();
}

init();
registerPwa();
