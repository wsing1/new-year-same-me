import { dimensions, weights } from './weights.js';
import { prototypes } from './prototypes.js';
import { people, achievements, specificBadges } from './people.js';

const prototypeList = people.map(({id}) => {
  const vector = prototypes[id];
  return {id, vector, norm: vector.reduce((sum, value) => sum + value * value, 0)};
});

export const maximum = weights.length * 2;

export function isAnswer(value) {
  return Number.isInteger(value) && value >= 0 && value < 6;
}

export function isComplete(answers) {
  return Array.isArray(answers) && answers.length === weights.length && Array.from(answers).every(isAnswer);
}

export function score(answers) {
  if (!isComplete(answers)) throw new TypeError('Expected twelve valid answers.');
  const raw = dimensions.map(() => 0);
  answers.forEach((answer, index) => {
    const [primary, secondary] = weights[index][answer];
    raw[primary] += 2;
    raw[secondary] += 1;
  });
  const normalized = raw.map(value => value / maximum);
  // Equal dimension ceilings cancel when comparing cosine similarities.
  // Compare the squares using integers so exact ties survive floating-point rounding.
  const ranked = prototypeList.map(({id, vector, norm}, index) => {
    const dot = vector.reduce((sum, value, axis) => sum + value * raw[axis], 0);
    return {id, square: dot * dot, norm, index};
  });
  const difference = (a,b) => b.square * a.norm - a.square * b.norm;
  ranked.sort((a,b) => difference(a,b) || a.index - b.index);
  const leaders = ranked.filter(candidate => difference(candidate,ranked[0]) === 0);
  return {raw, normalized, id: leaders[0].id, ties:leaders.slice(1).map(({id}) => id)};
}

export function describe(answers) {
  const outcome = score(answers);
  const person = people.find(item => item.id === outcome.id);
  const top = dimensions.map((_, index) => index).sort((a,b) => outcome.raw[b] - outcome.raw[a] || a - b);
  const badges = top.slice(0,2).map(index => achievements[index]);
  const conditional = [
    answers[3] === 0 && specificBadges.spontaneous,
    answers[8] === 5 && specificBadges.reset,
    answers[2] === 2 && specificBadges.bedtime,
    answers[9] === 2 && specificBadges.documentary,
    answers[6] === 2 && specificBadges.cozy
  ].filter(Boolean);
  badges.push(...conditional.slice(0,2));
  return { ...outcome, person, badges, tags: [...person.tags, ...top.slice(0,2).map(index => dimensions[index].tag)] };
}

export function countdown(now = new Date()) {
  const target = new Date(2027, 0, 1, 0, 0, 0, 0);
  const total = Math.max(0, Math.ceil((target.getTime() - now.getTime()) / 1000));
  return { expired: total === 0, values: [Math.floor(total / 86400), Math.floor(total / 3600) % 24, Math.floor(total / 60) % 60, total % 60] };
}

