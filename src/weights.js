export const dimensions = [
  { id:'SOCIAL', name:'社交与联结', color:'#ff559a', tag:'有人一起就好' },
  { id:'ADVENTURE', name:'探索与自由', color:'#305cff', tag:'热衷支线' },
  { id:'EXECUTION', name:'目标与行动', color:'#ffe34d', tag:'说干就干' },
  { id:'CREATIVITY', name:'创造与幽默', color:'#a88bff', tag:'脑洞在线' },
  { id:'COMFORT', name:'舒适与日常幸福', color:'#b4f347', tag:'快乐慢充' },
  { id:'REFLECTION', name:'观察与自我理解', color:'#ff643d', tag:'细节雷达' }
];

const S=0, A=1, E=2, C=3, O=4, R=5;

// One primary (+2) and one secondary (+1) appearance per dimension per question.
export const weights = [
  [[E,O],[C,A],[O,R],[A,E],[S,C],[R,S]],
  [[S,C],[A,S],[O,R],[E,A],[R,O],[C,E]],
  [[A,S],[E,R],[O,E],[C,A],[R,C],[S,O]],
  [[A,C],[S,R],[E,O],[C,E],[O,S],[R,A]],
  [[E,A],[R,E],[S,R],[O,S],[A,C],[C,O]],
  [[S,O],[E,R],[O,E],[C,S],[A,C],[R,A]],
  [[S,C],[E,R],[O,S],[A,E],[C,A],[R,O]],
  [[S,R],[A,E],[C,A],[E,O],[O,S],[R,C]],
  [[E,R],[A,C],[S,O],[C,E],[O,A],[R,S]],
  [[S,A],[C,E],[R,C],[E,O],[O,S],[A,R]],
  [[A,C],[E,R],[S,O],[C,E],[O,S],[R,A]],
  [[A,C],[E,A],[S,R],[C,S],[O,E],[R,O]]
];

export const reserveWeights = [
  [[S,O],[A,C],[E,R],[C,S],[O,E],[R,A]],
  [[S,C],[A,E],[E,A],[C,O],[O,R],[R,S]],
  [[S,C],[A,S],[E,R],[C,A],[O,E],[R,O]],
  [[S,R],[A,C],[E,A],[C,E],[O,S],[R,O]],
  [[S,O],[A,S],[E,R],[C,A],[O,E],[R,C]],
  [[S,C],[A,E],[E,R],[C,A],[O,S],[R,O]]
];

