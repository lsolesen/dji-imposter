const KEY_STATE = 'dji1944_game_state_v3';
const KEY_LANG = 'dji1944_lang_v3';

export function loadLang() {
  try {
    return localStorage.getItem(KEY_LANG) === 'en' ? 'en' : 'da';
  } catch {
    return 'da';
  }
}

export function saveLang(lang) {
  try {
    localStorage.setItem(KEY_LANG, lang);
  } catch {}
}

export function loadSavedState() {
  try {
    const raw = localStorage.getItem(KEY_STATE);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY_STATE, JSON.stringify(state));
  } catch {}
}

export function loadSeatNotes(roomCode, seat) {
  try {
    return localStorage.getItem(`dji1944_note_${roomCode}_${seat}`) || '';
  } catch {
    return '';
  }
}

export function saveSeatNotes(roomCode, seat, text) {
  try {
    localStorage.setItem(`dji1944_note_${roomCode}_${seat}`, text);
  } catch {}
}

export function loadPhoneHandProgress(roomCode, seat) {
  try {
    const raw = localStorage.getItem(`dji1944_hand_${roomCode}_${seat}`);
    return raw ? JSON.parse(raw) : { roundIdx: 0, unlocked: false };
  } catch {
    return { roundIdx: 0, unlocked: false };
  }
}

export function savePhoneHandProgress(roomCode, seat, data) {
  try {
    localStorage.setItem(`dji1944_hand_${roomCode}_${seat}`, JSON.stringify(data));
  } catch {}
}
