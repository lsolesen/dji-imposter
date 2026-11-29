import { SCENE_FILES, CHARACTERS, ROUNDS, I18N } from './data.js';
import { renderQrSvg } from './qr.js';
import { mountSceneGraphic, mountPortraitGraphic } from './illustrations.js';
import {
  loadLang,
  saveLang,
  loadSavedState,
  saveState,
  loadSeatNotes,
  saveSeatNotes,
  loadPhoneHandProgress,
  savePhoneHandProgress
} from './storage.js';

function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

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

function shuffleWithRng(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randomRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'DJI';
  for (let i = 0; i < 3; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

// Deterministisk fordeling ud fra (roomCode, playerCount, imposterCount, roleMode)
// roleMode === 'historical' (standard): kun de 11 markerede modstandsfolk bliver modstandsfolk; øvrige trækkes blandt de 52 ikke-aktive.
function computeDeal(roomCode, playerCount, imposterCount, roleMode = 'historical') {
  const code = (roomCode || 'DJI44').trim().toUpperCase();
  const mode = roleMode === 'random' ? 'random' : 'historical';
  const rng = mulberry32(hashSeed(`${code}:${playerCount}:${imposterCount}:${mode}`));

  const seatIndices = shuffleWithRng(
    Array.from({ length: playerCount }, (_, idx) => idx),
    rng
  );
  const imposterSet = new Set(seatIndices.slice(0, imposterCount));

  let seats;
  if (mode === 'historical') {
    const activePool = shuffleWithRng(CHARACTERS.filter((c) => c.activeResistance), rng);
    const regularPool = shuffleWithRng(CHARACTERS.filter((c) => !c.activeResistance), rng);
    let aIdx = 0;
    let rIdx = 0;
    seats = Array.from({ length: playerCount }, (_, idx) => {
      const isRes = imposterSet.has(idx);
      const char = isRes
        ? activePool[aIdx++ % activePool.length]
        : regularPool[rIdx++ % regularPool.length];
      return {
        seatNumber: idx + 1,
        char,
        isResistance: isRes
      };
    });
  } else {
    const chosen = shuffleWithRng(CHARACTERS, rng).slice(0, playerCount);
    seats = chosen.map((char, idx) => ({
      seatNumber: idx + 1,
      char,
      isResistance: imposterSet.has(idx)
    }));
  }

  const roundAlibiIndex = ROUNDS.map((r) => Math.floor(rng() * r.alibis.length));
  return { seats, roundAlibiIndex };
}

const VALID_VIEWS = ['poster', 'setup', 'distribute', 'board', 'hand', 'vote'];
const saved = loadSavedState();

const state = {
  lang: loadLang(),
  view: VALID_VIEWS.includes(saved?.view) ? saved.view : 'poster',
  deviceMode: saved?.deviceMode || 'multi',
  roleMode: saved?.roleMode === 'random' ? 'random' : 'historical', // STANDARD: historisk korrekt!
  roomCode: saved?.roomCode || 'DJI44',
  playerCount: saved?.playerCount || 4,
  imposterCount: saved?.imposterCount || 1,
  seatNames: saved?.seatNames || {},
  openedSeats: saved?.openedSeats || {},
  roundIdx: typeof saved?.roundIdx === 'number' ? Math.min(ROUNDS.length - 1, Math.max(0, saved.roundIdx)) : 0,
  handSeat: saved?.handSeat || 1,
  handRoundIdx: typeof saved?.handRoundIdx === 'number' ? Math.min(ROUNDS.length - 1, Math.max(0, saved.handRoundIdx)) : 0,
  handStandalonePhone: false,
  handUnlocked: false,
  accusedSeats: Array.isArray(saved?.accusedSeats) ? saved.accusedSeats : [],
  revealed: Boolean(saved?.revealed),
  modalSeatLink: ''
};

const $ = (id) => document.getElementById(id);

function showToast(msg) {
  const el = $('toastBanner');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2400);
}

function baseUrlClean() {
  return window.location.href.split('#')[0];
}

function seatLabel(seatNum) {
  const custom = (state.seatNames[seatNum] || '').trim();
  const base = state.lang === 'da' ? `Spiller #${seatNum}` : `Player #${seatNum}`;
  return custom ? `${base} (${custom})` : base;
}

function persistProgress() {
  if (state.handStandalonePhone) {
    savePhoneHandProgress(state.roomCode, state.handSeat, {
      roundIdx: state.handRoundIdx,
      unlocked: state.handUnlocked
    });
    return;
  }
  saveState({
    view: state.view,
    deviceMode: state.deviceMode,
    roleMode: state.roleMode,
    roomCode: state.roomCode,
    playerCount: state.playerCount,
    imposterCount: state.imposterCount,
    seatNames: state.seatNames,
    openedSeats: state.openedSeats,
    roundIdx: state.roundIdx,
    handSeat: state.handSeat,
    handRoundIdx: state.handRoundIdx,
    accusedSeats: state.accusedSeats,
    revealed: state.revealed
  });
}

function parseUrlHash() {
  const h = window.location.hash || '';
  if (h === '#setup') {
    state.handStandalonePhone = false;
    state.view = 'setup';
    history.replaceState(null, '', baseUrlClean());
    persistProgress();
    return;
  }
  if (h.startsWith('#p=')) {
    const raw = decodeURIComponent(h.slice(3));
    const [code, pCnt, iCnt, seatNum, lang, rMode] = raw.split('.');
    if (code && Number(pCnt) >= 3 && Number(seatNum) >= 1) {
      state.roomCode = code.toUpperCase();
      state.playerCount = Math.min(12, Math.max(3, Number(pCnt)));
      state.imposterCount = Math.min(4, Math.max(1, Number(iCnt) || 1));
      state.handSeat = Math.min(state.playerCount, Math.max(1, Number(seatNum)));
      if (lang === 'en' || lang === 'da') state.lang = lang;
      state.roleMode = rMode === 'rand' ? 'random' : 'historical';
      const phoneSaved = loadPhoneHandProgress(state.roomCode, state.handSeat);
      state.handRoundIdx = Math.min(ROUNDS.length - 1, Math.max(0, Number(phoneSaved.roundIdx) || 0));
      state.handUnlocked = Boolean(phoneSaved.unlocked);
      state.handStandalonePhone = true;
      state.view = 'hand';
    }
  }
}

function currentSceneKey() {
  if (state.view === 'board') return ROUNDS[state.roundIdx].scene;
  if (state.view === 'hand') return ROUNDS[state.handRoundIdx].scene;
  if (state.view === 'vote') return 'tirsbaek';
  if (state.view === 'distribute') return 'ankomst';
  return 'livingroom';
}

function renderAll() {
  persistProgress();

  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;

  $('langDaBtn').classList.toggle('active', state.lang === 'da');
  $('langEnBtn').classList.toggle('active', state.lang === 'en');

  $('topPosterText').textContent = t.qrPoster;
  $('topPosterBtn').classList.toggle('hidden', state.view === 'poster' || state.handStandalonePhone);

  $('heroKicker').textContent = t.heroKicker;
  $('heroTitle').textContent = t.heroTitle;
  const sc = currentSceneKey();
  mountSceneGraphic($('heroArtMount'), sc, SCENE_FILES[sc]);

  for (const id of ['posterView', 'setupView', 'distributeView', 'boardView', 'handView', 'voteView']) {
    $(id).classList.add('hidden');
  }
  $(`${state.view}View`).classList.remove('hidden');

  if (state.view === 'poster') renderPoster(t);
  else if (state.view === 'setup') renderSetup(t);
  else if (state.view === 'distribute') renderDistribute(t);
  else if (state.view === 'board') renderBoard(t);
  else if (state.view === 'hand') renderHand(t);
  else if (state.view === 'vote') renderVote(t);
}

function renderPoster(t) {
  $('posterSubline').textContent = t.posterSub;
  $('posterDesc').textContent = t.posterDesc;
  $('posterStartBtn').textContent = t.posterStart;
  const setupUrl = `${baseUrlClean()}#setup`;
  $('posterQrBox').innerHTML = renderQrSvg(setupUrl, 180);

  const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  $('localhostNote').textContent = t.localWarn;
  $('localhostNote').classList.toggle('hidden', !isLocal);
}

function renderSetup(t) {
  $('setupKicker').textContent = t.setupKicker;
  $('setupTitle').textContent = t.setupTitle;
  $('fieldCodeBadge').textContent = `${t.codeLbl}: ${state.roomCode}`;
  $('setupIntro').textContent = t.setupIntro;
  $('deviceModeLabel').textContent = t.deviceLabel;

  $('modeMultiTitle').textContent = t.multiTitle;
  $('modeMultiDesc').textContent = t.multiDesc;
  $('modeSingleTitle').textContent = t.singleTitle;
  $('modeSingleDesc').textContent = t.singleDesc;
  $('modeMultiBtn').classList.toggle('active', state.deviceMode === 'multi');
  $('modeSingleBtn').classList.toggle('active', state.deviceMode === 'single');

  $('playerCountLabel').textContent = t.playersLbl;
  $('imposterCountLabel').textContent = t.impostersLbl;
  $('roleModeLabel').textContent = t.roleModeLbl;
  $('roleModeHistOpt').textContent = t.roleModeHist;
  $('roleModeRandOpt').textContent = t.roleModeRand;
  $('roleModeSel').value = state.roleMode;
  $('roleModeExplain').textContent = state.roleMode === 'historical' ? t.roleModeHistExplain : t.roleModeRandExplain;

  $('roomCodeLabel').textContent = t.codeLbl;
  $('roomCodeInp').value = state.roomCode;

  const pSel = $('playerCountSel');
  pSel.innerHTML = '';
  for (let n = 3; n <= 12; n++) {
    const opt = document.createElement('option');
    opt.value = String(n);
    opt.textContent = state.lang === 'da' ? `${n} spillere` : `${n} players`;
    if (n === state.playerCount) opt.selected = true;
    pSel.appendChild(opt);
  }

  const maxImp = Math.min(4, Math.max(1, Math.floor((state.playerCount - 1) / 2)));
  if (state.imposterCount > maxImp) state.imposterCount = maxImp;
  const iSel = $('imposterCountSel');
  iSel.innerHTML = '';
  for (let k = 1; k <= maxImp; k++) {
    const opt = document.createElement('option');
    opt.value = String(k);
    opt.textContent = state.lang === 'da' ? `${k} modstandsfolk` : `${k} Resistance`;
    if (k === state.imposterCount) opt.selected = true;
    iSel.appendChild(opt);
  }

  $('seatNamesLabel').textContent = t.namesLbl;
  $('seatNamesHint').textContent = t.namesHint;
  const namesMount = $('seatNamesMount');
  namesMount.innerHTML = '';
  for (let s = 1; s <= state.playerCount; s++) {
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'chip-inp';
    inp.placeholder = state.lang === 'da' ? `Spiller #${s} navn` : `Player #${s} name`;
    inp.value = state.seatNames[s] || '';
    inp.addEventListener('input', (e) => {
      state.seatNames[s] = e.target.value;
      persistProgress();
    });
    namesMount.appendChild(inp);
  }

  $('rulesBtn').textContent = t.rulesBtn;
  $('dealRolesBtn').textContent = t.dealBtn;
}

function renderDistribute(t) {
  $('distKicker').textContent = `${t.distKicker} • ${state.roomCode}`;
  $('distTitle').textContent = t.distTitle;
  $('distDesc').textContent = state.deviceMode === 'multi' ? t.distMultiDesc : t.distSingleDesc;
  $('beginRoundsTopBtn').textContent = t.beginBtn;
  $('beginRoundsBottomBtn').textContent = t.beginBtn;
  $('backSetupBtn').textContent = t.backSetup;

  const grid = $('envelopesMount');
  grid.innerHTML = '';
  for (let s = 1; s <= state.playerCount; s++) {
    const isOpened = Boolean(state.openedSeats[s]);
    const card = document.createElement('div');
    card.className = `env-card${isOpened ? ' opened' : ''}`;
    card.innerHTML = `
      <div class="inline-row">
        <span class="seal-badge">1944</span>
        <div>
          <strong style="font-size:15px">${seatLabel(s)}</strong>
          <p class="small-muted">${isOpened ? '✓ Klar' : (state.lang === 'da' ? 'Forseglet mappe' : 'Sealed dossier')}</p>
        </div>
      </div>
    `;
    const btnRow = document.createElement('div');
    btnRow.className = 'inline-row wrap';

    if (state.deviceMode === 'multi') {
      const qrBtn = document.createElement('button');
      qrBtn.type = 'button';
      qrBtn.className = 'btn-primary';
      qrBtn.textContent = t.scanBtn;
      qrBtn.addEventListener('click', () => {
        state.openedSeats[s] = true;
        persistProgress();
        openSeatQrModal(s);
        renderDistribute(t);
      });
      btnRow.appendChild(qrBtn);
    } else {
      const hereBtn = document.createElement('button');
      hereBtn.type = 'button';
      hereBtn.className = 'btn-primary';
      hereBtn.textContent = t.openHereBtn;
      hereBtn.addEventListener('click', () => {
        state.openedSeats[s] = true;
        state.handSeat = s;
        state.handRoundIdx = state.roundIdx;
        state.handStandalonePhone = false;
        state.handUnlocked = false;
        state.view = 'hand';
        renderAll();
      });
      btnRow.appendChild(hereBtn);
    }

    card.appendChild(btnRow);
    grid.appendChild(card);
  }
}

function renderBoard(t) {
  const round = ROUNDS[state.roundIdx];
  $('boardKicker').textContent = `${t.boardKicker} ${state.roomCode}`;
  $('boardTitle').textContent = round.title[state.lang];
  $('toEnvelopesBtn').textContent = t.toEnvelopes;
  $('toVoteBtn').textContent = t.toVote;

  const tabs = $('roundTabsMount');
  tabs.innerHTML = '';
  ROUNDS.forEach((r, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `tab-btn${idx === state.roundIdx ? ' active' : ''}`;
    b.textContent = r.place[state.lang];
    b.addEventListener('click', () => {
      state.roundIdx = idx;
      renderAll();
    });
    tabs.appendChild(b);
  });

  $('roundPlaceBadge').textContent = state.lang === 'da'
    ? `RUNDE ${state.roundIdx + 1} AF ${ROUNDS.length} • ${round.place.da.slice(3).toUpperCase()}`
    : `ROUND ${state.roundIdx + 1} OF ${ROUNDS.length} • ${round.place.en.slice(3).toUpperCase()}`;
  $('roundDateTag').textContent = round.date[state.lang];
  $('roundQuote').textContent = `"${round.quote[state.lang]}"`;
  $('roundLoreNote').textContent = round.lore[state.lang];
  $('calloutTitle').textContent = t.calloutTitle;
  $('calloutBody').textContent = state.deviceMode === 'multi' ? t.calloutMulti : t.calloutSingle;
  $('questionKicker').textContent = t.qKicker;
  $('questionMain').textContent = round.question[state.lang];
  $('questionSub').textContent = round.sub[state.lang];

  $('prevRoundBtn').textContent = t.prevRound;
  $('prevRoundBtn').disabled = state.roundIdx === 0;
  $('nextRoundBtn').textContent = state.roundIdx === ROUNDS.length - 1 ? t.goVoteBtn : t.nextRound;

  $('seatsSideTitle').textContent = t.seatsSideTitle;
  $('seatsSideHint').textContent = t.seatsSideHint;
  const side = $('boardSeatsMount');
  side.innerHTML = '';
  for (let s = 1; s <= state.playerCount; s++) {
    const row = document.createElement('div');
    row.className = 'seat-row';
    row.innerHTML = `<span style="font-size:13.5px;font-weight:600">${seatLabel(s)}</span>`;
    const act = document.createElement('button');
    act.type = 'button';
    act.className = 'btn-secondary';
    act.style.padding = '5px 9px';
    act.style.fontSize = '12px';
    if (state.deviceMode === 'multi') {
      act.textContent = '📱 QR';
      act.addEventListener('click', () => openSeatQrModal(s));
    } else {
      act.textContent = '👁️';
      act.addEventListener('click', () => {
        state.handSeat = s;
        state.handRoundIdx = state.roundIdx;
        state.handStandalonePhone = false;
        state.handUnlocked = false;
        state.view = 'hand';
        renderAll();
      });
    }
    row.appendChild(act);
    side.appendChild(row);
  }
}

function renderHand(t) {
  const deal = computeDeal(state.roomCode, state.playerCount, state.imposterCount, state.roleMode);
  const mySeat = deal.seats[state.handSeat - 1];
  const round = ROUNDS[state.handRoundIdx];
  const alibiVariant = round.alibis[deal.roundAlibiIndex[state.handRoundIdx]];

  $('handSeatTag').textContent = `${seatLabel(state.handSeat)} • ${state.roomCode}`;
  $('handBackBtn').textContent = t.handBack;
  $('handBackBtn').classList.toggle('hidden', state.handStandalonePhone);

  $('sealedTitle').textContent = `${t.sealedTitle} — ${seatLabel(state.handSeat)}`;
  $('sealedHint').textContent = t.sealedHint;
  $('openSealBtn').textContent = t.openSeal;
  $('lockSealBtn').textContent = t.lockSeal;

  $('sealedCover').classList.toggle('hidden', state.handUnlocked);
  $('openDossier').classList.toggle('hidden', !state.handUnlocked);

  mountPortraitGraphic($('handAvatarMount'), mySeat.char);
  $('handIdKicker').textContent = t.idKicker;
  $('handCharName').textContent = mySeat.char.name;
  $('handCharCover').textContent = mySeat.char.cover1944[state.lang];

  const banner = $('roleBanner');
  banner.className = `role-banner ${mySeat.isResistance ? 'resistance' : 'student'}`;
  $('roleBannerTitle').textContent = mySeat.isResistance ? t.roleResTitle : t.roleStudentTitle;
  $('roleBannerSub').textContent = mySeat.isResistance ? t.roleResSub : t.roleStudentSub;

  $('introLineLabel').textContent = t.introLabel;
  $('introLineText').textContent = `"${mySeat.char.introCue[state.lang]}"`;
  $('introCueCard').classList.toggle('intro-highlight', state.handRoundIdx === 0);

  $('handRoundLabel').textContent = t.roundPickLbl;
  const rBtns = $('handRoundBtns');
  rBtns.innerHTML = '';
  ROUNDS.forEach((r, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `tab-btn${idx === state.handRoundIdx ? ' active' : ''}`;
    b.textContent = `R${idx + 1}`;
    b.title = r.place[state.lang];
    b.addEventListener('click', () => {
      state.handRoundIdx = idx;
      renderAll();
    });
    rBtns.appendChild(b);
  });

  $('briefLabel').textContent = `${t.briefLabel} (${round.place[state.lang]})`;
  $('briefBody').textContent = mySeat.isResistance ? round.imposter[state.lang] : alibiVariant[state.lang];

  $('notesLabel').textContent = t.notesLbl;
  $('notesArea').value = loadSeatNotes(state.roomCode, state.handSeat);
}

function renderVote(t) {
  const deal = computeDeal(state.roomCode, state.playerCount, state.imposterCount, state.roleMode);
  $('voteKicker').textContent = `${t.voteKicker} • ${state.roomCode}`;
  $('voteTitle').textContent = t.voteTitle;
  $('voteDesc').textContent = t.voteDesc;
  $('voteBackBoardBtn').textContent = t.backBoard;
  $('revealTruthBtn').textContent = t.revealBtn;
  $('voteCountTag').textContent = `${state.accusedSeats.length} / ${state.imposterCount}`;

  const grid = $('voteSeatsMount');
  grid.innerHTML = '';
  for (let s = 1; s <= state.playerCount; s++) {
    const accused = state.accusedSeats.includes(s);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `env-card${accused ? ' accused' : ''}`;
    btn.style.textAlign = 'left';
    btn.style.cursor = 'pointer';
    btn.innerHTML = `
      <div class="inline-row">
        <span class="seal-badge">${accused ? '!' : '#' + s}</span>
        <div>
          <strong style="font-size:15px">${seatLabel(s)}</strong>
          <p class="small-muted">${accused ? (state.lang === 'da' ? 'Mistænkt af gruppen' : 'Suspected by group') : (state.lang === 'da' ? 'Klik for at mistænke' : 'Click to suspect')}</p>
        </div>
      </div>
    `;
    btn.addEventListener('click', () => {
      if (accused) {
        state.accusedSeats = state.accusedSeats.filter((x) => x !== s);
      } else {
        state.accusedSeats.push(s);
      }
      persistProgress();
      renderVote(t);
    });
    grid.appendChild(btn);
  }

  const debrief = $('debriefBox');
  debrief.classList.toggle('hidden', !state.revealed);
  if (state.revealed) {
    const actual = deal.seats.filter((x) => x.isResistance).map((x) => x.seatNumber);
    const exactMatch = actual.length === state.accusedSeats.length && actual.every((n) => state.accusedSeats.includes(n));
    $('debriefKicker').textContent = t.debriefKicker;
    $('debriefTitle').textContent = exactMatch ? t.winGroup : t.winRes;
    $('debriefSummary').textContent = state.lang === 'da'
      ? `Aktive modstandsfolk i dette spil: ${actual.map(seatLabel).join(', ')}.`
      : `Active Resistance members in this game: ${actual.map(seatLabel).join(', ')}.`;

    const dGrid = $('debriefGrid');
    dGrid.innerHTML = '';
    for (const item of deal.seats) {
      const box = document.createElement('div');
      box.className = `subcard debrief-item ${item.isResistance ? 'resistance' : ''}`;
      const avWrap = document.createElement('div');
      avWrap.className = 'avatar-sm';
      mountPortraitGraphic(avWrap, item.char);

      const textCol = document.createElement('div');
      textCol.innerHTML = `
        <div class="kicker ${item.isResistance ? 'crimson' : 'forest'}">
          ${seatLabel(item.seatNumber)} • ${item.isResistance ? (state.lang === 'da' ? 'AKTIV MODSTANDSMAND' : 'ACTIVE RESISTANCE') : (state.lang === 'da' ? 'IKKE AKTIV MODSTAND' : 'NON-ACTIVE / REGULAR')}
        </div>
        <strong style="display:block;font-size:15.5px;margin-top:3px">${item.char.name}</strong>
        <p class="muted-p">${item.char.real1945[state.lang]}</p>
      `;
      box.appendChild(avWrap);
      box.appendChild(textCol);
      dGrid.appendChild(box);
    }

    $('historyNoteTitle').textContent = t.histTitle;
    $('historyNoteBody').textContent = t.histBody;
    $('newGameBtn').textContent = t.newGame;
    $('toPosterEndBtn').textContent = t.toPoster;
  }
}

function openSeatQrModal(seatNum) {
  const t = I18N[state.lang];
  const modeShort = state.roleMode === 'random' ? 'rand' : 'hist';
  const payload = `${state.roomCode}.${state.playerCount}.${state.imposterCount}.${seatNum}.${state.lang}.${modeShort}`;
  const url = `${baseUrlClean()}#p=${encodeURIComponent(payload)}`;
  state.modalSeatLink = url;

  $('qrModalKicker').textContent = t.qrModalKicker;
  $('qrModalSeatTitle').textContent = seatLabel(seatNum);
  $('seatQrMount').innerHTML = renderQrSvg(url, 196);
  $('qrModalDesc').textContent = t.qrModalDesc;
  $('copySeatLinkBtn').textContent = t.copyLink;
  $('qrModal').classList.remove('hidden');
}

function wireEvents() {
  $('langDaBtn').addEventListener('click', () => { state.lang = 'da'; saveLang('da'); renderAll(); });
  $('langEnBtn').addEventListener('click', () => { state.lang = 'en'; saveLang('en'); renderAll(); });

  $('topPosterBtn').addEventListener('click', () => {
    history.replaceState(null, '', baseUrlClean());
    state.view = 'poster';
    renderAll();
  });

  $('posterStartBtn').addEventListener('click', () => {
    state.view = 'setup';
    renderAll();
  });

  $('modeMultiBtn').addEventListener('click', () => { state.deviceMode = 'multi'; renderAll(); });
  $('modeSingleBtn').addEventListener('click', () => { state.deviceMode = 'single'; renderAll(); });

  $('playerCountSel').addEventListener('change', (e) => {
    state.playerCount = Number(e.target.value);
    renderAll();
  });
  $('imposterCountSel').addEventListener('change', (e) => {
    state.imposterCount = Number(e.target.value);
    renderAll();
  });
  $('roleModeSel').addEventListener('change', (e) => {
    state.roleMode = e.target.value === 'random' ? 'random' : 'historical';
    state.openedSeats = {};
    renderAll();
  });
  $('roomCodeInp').addEventListener('input', (e) => {
    state.roomCode = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '') || 'DJI44';
    persistProgress();
    $('fieldCodeBadge').textContent = `${I18N[state.lang].codeLbl}: ${state.roomCode}`;
  });
  $('rerollCodeBtn').addEventListener('click', () => {
    state.roomCode = randomRoomCode();
    state.openedSeats = {};
    renderAll();
  });

  $('rulesBtn').addEventListener('click', () => {
    const t = I18N[state.lang];
    $('infoModalTitle').textContent = t.rulesTitle;
    $('infoModalBody').innerHTML = t.rulesHtml;
    $('infoModal').classList.remove('hidden');
  });

  $('dealRolesBtn').addEventListener('click', () => {
    state.openedSeats = {};
    state.roundIdx = 0;
    state.accusedSeats = [];
    state.revealed = false;
    state.view = 'distribute';
    renderAll();
  });

  $('backSetupBtn').addEventListener('click', () => { state.view = 'setup'; renderAll(); });
  const goBoard = () => { state.view = 'board'; renderAll(); };
  $('beginRoundsTopBtn').addEventListener('click', goBoard);
  $('beginRoundsBottomBtn').addEventListener('click', goBoard);

  $('toEnvelopesBtn').addEventListener('click', () => { state.view = 'distribute'; renderAll(); });
  $('toVoteBtn').addEventListener('click', () => { state.view = 'vote'; renderAll(); });

  $('prevRoundBtn').addEventListener('click', () => {
    if (state.roundIdx > 0) { state.roundIdx--; renderAll(); }
  });
  $('nextRoundBtn').addEventListener('click', () => {
    if (state.roundIdx < ROUNDS.length - 1) { state.roundIdx++; renderAll(); }
    else { state.view = 'vote'; renderAll(); }
  });

  $('openSealBtn').addEventListener('click', () => { state.handUnlocked = true; renderAll(); });
  $('lockSealBtn').addEventListener('click', () => { state.handUnlocked = false; renderAll(); });
  $('handBackBtn').addEventListener('click', () => {
    state.handUnlocked = false;
    state.view = state.roundIdx > 0 || Object.keys(state.openedSeats).length >= state.playerCount ? 'board' : 'distribute';
    renderAll();
  });
  $('notesArea').addEventListener('input', (e) => {
    saveSeatNotes(state.roomCode, state.handSeat, e.target.value);
  });

  $('voteBackBoardBtn').addEventListener('click', () => { state.view = 'board'; renderAll(); });
  $('revealTruthBtn').addEventListener('click', () => { state.revealed = true; renderAll(); });
  $('newGameBtn').addEventListener('click', () => {
    state.roomCode = randomRoomCode();
    state.openedSeats = {};
    state.roundIdx = 0;
    state.accusedSeats = [];
    state.revealed = false;
    state.view = 'setup';
    renderAll();
  });
  $('toPosterEndBtn').addEventListener('click', () => {
    state.view = 'poster';
    renderAll();
  });

  $('closeQrModalBtn').addEventListener('click', () => $('qrModal').classList.add('hidden'));
  $('copySeatLinkBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(state.modalSeatLink);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = state.modalSeatLink;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(I18N[state.lang].copied);
  });

  $('closeInfoModalBtn').addEventListener('click', () => $('infoModal').classList.add('hidden'));
  window.addEventListener('hashchange', () => {
    parseUrlHash();
    renderAll();
  });
}

parseUrlHash();
wireEvents();
renderAll();
