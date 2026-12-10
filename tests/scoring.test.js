import { test } from 'node:test';
import assert from 'node:assert/strict';
import { questions,reserveQuestions } from '../src/questions.js';
import { dimensions, weights,reserveWeights } from '../src/weights.js';
import { prototypes } from '../src/prototypes.js';
import { people } from '../src/people.js';
import { score, describe, countdown, isComplete, maximum } from '../src/scoring.js';

test('formal and reserve items have balanced weights and equal maximums',()=>{
  assert.equal(questions.length,12);
  assert.equal(reserveQuestions.length,6);
  assert.equal(maximum,24);
  for (const [bank,table] of [[questions,weights],[reserveQuestions,reserveWeights]]) {
    assert.equal(bank.length,table.length);
    bank.forEach((question,index)=>{
      const mapping = table[index];
      const axes = dimensions.map((_,i)=>i);
      assert.equal(question.options.length,6);
      assert.equal(question.options.length,mapping.length);
      for (const column of [0,1]) assert.deepEqual(mapping.map(pair=>pair[column]).sort(),axes);
      assert.ok(mapping.every(([a,b])=>a!==b));
    });
  }
});

test('representative responses reach all sixteen without ties',()=>{
  let seed = 2027;
  const answer = () => {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    return Math.floor(seed/4294967296 * 6);
  };
  const paths = new Map();
  let tie;
  for (let n=0; n<30000; n++) {
    const answers = Array.from({length:12},answer);
    const outcome = score(answers);
    if (!outcome.ties.length && !paths.has(outcome.id)) paths.set(outcome.id,answers);
    if (outcome.ties.length && !tie) tie = answers;
    if (paths.size === people.length && tie) break;
  }
  assert.deepEqual([...paths.keys()].sort(),people.map(p=>p.id).sort());
  assert.ok(tie,'a reproducible exact tie is exercised');
  assert.ok(score(tie).ties.length);
  const different = new Set();
  for (const [id,answers] of paths) {
    const result = describe(answers);
    assert.deepEqual(result,describe([...answers]));
    assert.equal(result.id,id);
    assert.equal(result.raw.reduce((a,b)=>a+b,0),36);
    assert.ok(result.normalized.every(x=>x>=0 && x<=1));
    assert.ok(result.badges.length>=2 && result.badges.length<=4);
    assert.equal(new Set(result.tags).size,4);
    assert.ok([result.person.intro,result.person.object,result.person.mood,result.person.motto,result.person.wish,...result.person.manual].every(Boolean));
    assert.equal(prototypes[id].length,6);
    different.add(result.person.art);
  }
  assert.equal(different.size,16);
  assert.ok([...paths.values()].some(a=>a[11] === paths.values().next().value[11] && score(a).id !== score(paths.values().next().value).id));
});

test('missing and out-of-range answers are rejected',()=>{
  for (const answers of [null,[],Array(12),Array(12).fill(null),Array(12).fill(6),Array(12).fill(1.25)]) {
    assert.equal(isComplete(answers),false);
    assert.throws(()=>score(answers),TypeError);
  }
  assert.equal(score(Array(12).fill(0)).raw.reduce((a,b)=>a+b,0),36);
});

test('countdown uses local midnight and remains at zero after new year',()=>{
  assert.deepEqual(countdown(new Date(2026,11,31,23,59,59)),{expired:false,values:[0,0,0,1]});
  assert.deepEqual(countdown(new Date(2027,0,1)),{expired:true,values:[0,0,0,0]});
  assert.equal(countdown(new Date(2028,0,1)).expired,true);
});

