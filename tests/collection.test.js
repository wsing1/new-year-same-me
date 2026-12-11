import { test } from 'node:test';
import assert from 'node:assert/strict';
import { score } from '../src/scoring.js';
import { deleteReport, history, loadCollection, saveDraft, saveReport } from '../src/storage.js';

const archiveKey = 'yearbook27:v1:history';
const collectionKey = 'yearbook27:v1:collection';
const firstAnswers = Array.from({length:12}, (_, index) => index % 6);
const secondAnswers = Array(12).fill(0);

function localStorage() {
  const data = new Map();
  globalThis.window = { localStorage: {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key,value)
  }};
  return data;
}

test('only completed reports unlock characters and repeated outcomes are counted once', () => {
  localStorage();
  saveDraft({ id:'draft', answers:firstAnswers, index:11 });
  assert.equal(loadCollection().size,0);

  saveReport({ id:'first', answers:firstAnswers });
  saveReport({ id:'repeat', answers:[...firstAnswers] });
  assert.deepEqual([...loadCollection()],[score(firstAnswers).id]);
  assert.equal(history().length,2);

  saveReport({ id:'different', answers:secondAnswers });
  assert.notEqual(score(firstAnswers).id,score(secondAnswers).id);
  assert.deepEqual([...loadCollection()],[score(firstAnswers).id,score(secondAnswers).id]);
});

test('existing history is migrated without changes and collection survives report deletion', () => {
  const data = localStorage();
  const legacy = [{id:'old-report', date:1, answers:firstAnswers}];
  data.set(archiveKey,JSON.stringify(legacy));

  const unlocked = [score(firstAnswers).id];
  assert.deepEqual([...loadCollection()],unlocked);
  assert.deepEqual(JSON.parse(data.get(collectionKey)),unlocked);
  assert.deepEqual(JSON.parse(data.get(archiveKey)),legacy);
  assert.deepEqual(history(),legacy);

  deleteReport('old-report');
  assert.deepEqual(history(),[]);
  assert.deepEqual([...loadCollection()],unlocked);
});

test('invalid saved roles never count toward the collection', () => {
  const data = localStorage();
  const id = score(firstAnswers).id;
  data.set(collectionKey,JSON.stringify([id,id,'unknown-person',null]));
  assert.deepEqual([...loadCollection()],[id]);
});
