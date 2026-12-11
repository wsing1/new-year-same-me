import { questions } from './questions.js';
import { isAnswer, isComplete, score } from './scoring.js';
import { people } from './people.js';

const draftKey = 'yearbook27:v1:draft';
const historyKey = 'yearbook27:v1:history';
const collectionKey = 'yearbook27:v1:collection';
const soundKey = 'yearbook27:v1:sound';
const memory = new Map();
const personIds = new Set(people.map(({id}) => id));

function read(key) {
  if (memory.has(key)) return memory.get(key);
  try { return JSON.parse(window.localStorage.getItem(key)); }
  catch { return null; }
}

function write(key, data) {
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
    memory.delete(key);
    return true;
  } catch {
    memory.set(key, data);
    return false;
  }
}

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

export function freshDraft() {
  return { id: makeId(), answers: Array(questions.length).fill(null), index:0 };
}

export function loadDraft() {
  const draft = read(draftKey);
  if (!draft || typeof draft.id !== 'string' || draft.answers?.length !== questions.length) return null;
  const answers = Array.from(draft.answers, answer => isAnswer(answer) ? answer : null);
  const firstEmpty = answers.indexOf(null);
  const limit = firstEmpty < 0 ? questions.length - 1 : firstEmpty;
  const index = Number.isInteger(draft.index) ? Math.max(0, Math.min(draft.index,limit)) : 0;
  return { id:draft.id, answers, index };
}

export const saveDraft = data => write(draftKey, data);
export const clearDraft = () => write(draftKey, null);
export const loadSound = () => read(soundKey) === true;
export const saveSound = value => write(soundKey, value);

export function history() {
  const entries = read(historyKey);
  if (!Array.isArray(entries)) return [];
  return entries.filter(item => typeof item?.id === 'string' && /^[a-z0-9-]+$/i.test(item.id) && Number.isFinite(item.date) && isComplete(item.answers));
}

export function loadCollection() {
  const saved = read(collectionKey);
  const unlocked = new Set(Array.isArray(saved) ? saved.filter(id => personIds.has(id)) : []);
  const previousCount = unlocked.size;
  for (const entry of history().reverse()) unlocked.add(score(entry.answers).id);
  if (unlocked.size > previousCount) write(collectionKey, [...unlocked]);
  return unlocked;
}

export function saveReport(draft) {
  const entries = history();
  if (entries.some(entry => entry.id === draft.id)) return true;
  const persisted = write(historyKey, [{id:draft.id, date:Date.now(), answers:[...draft.answers]}, ...entries]);
  loadCollection();
  return persisted;
}

export function deleteReport(id) {
  loadCollection();
  return write(historyKey, history().filter(entry => entry.id !== id));
}

