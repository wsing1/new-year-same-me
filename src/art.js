const defs = {
  cone: ['<path fill="#ff7ab4" d="m34 126 31-98 66 88Q95 138 34 126Z"/><path fill="#ffe34d" d="m46 89 15-43 48 58-11 26-17-42-19 38-14 1 18-51z"/><path fill="#fff8e7" d="m59 26 4-13 8 12 15-2-8 12 7 11-15-2-11 8 1-14-10-8z"/>',79,91],
  clock: ['<path fill="#ff643d" d="m31 54 29-31Q33 10 21 31q-4 14 10 23Zm98 0-29-31q27-13 39 8 4 14-10 23Z"/><path d="m49 119-9 15m70-15 9 15"/><circle fill="#ffe34d" cx="80" cy="81" r="47"/><path d="M80 47v5m0 56v5M46 81h6m56 0h5"/>',80,77],
  vortex: ['<path fill="#a88bff" d="M113 33Q143 27 133 56q23 9 7 32 10 28-22 33-10 25-37 12-24 12-40-8-31-2-24-25-20-19 5-40-6-29 22-31 19-23 38-2 20-12 31 6Z"/><path d="M33 102q-9-23 12-35m54-21q26 2 25 20m-7 29q-7 21-31 22"/>',80,79],
  ticket: ['<path fill="#b4f347" d="m23 56 104-24 5 22q-18 7-13 19 4 13 21 10l5 23-103 27-6-23q15-5 12-18-3-13-19-9Z"/><path stroke-dasharray="3 7" d="m103 44 18 67"/><path d="m38 63 12-3m-7 60 10-2"/>',80,78],
  flag: ['<path d="m49 37-13 101"/><path fill="#ff643d" d="M51 30q18-19 48-7t39 3l-7 64q-18 13-43 0t-43 3Z"/><path fill="#ffe34d" d="m62 95 10 13-13 9-9-12z"/>',93,55],
  checklist: ['<rect fill="#ffe34d" x="37" y="28" width="88" height="104" rx="9"/><path fill="#a88bff" d="M67 22h28l5 17H62Z"/><path d="m48 88 4 5 7-10m-11 26 4 5 7-10m7-12h46m-46 22h37"/>',83,64],
  bulb: ['<path fill="#ffe34d" d="M80 22q39 0 39 36 0 20-18 36l-4 14H62l-5-14Q41 79 40 59 38 23 80 22Z"/><path fill="#a88bff" d="M65 107h30v17l-8 8H73l-8-8z"/><path d="M68 117h22M24 64l-13 2m121-2 13 2M32 30l-9-8m103 8 9-8M80 12V4"/>',80,63],
  blob: ['<path fill="#ff559a" d="M44 30q19-16 41 1 16 10 29 4 23-4 24 20 1 18-9 29-10 21-2 33-10 24-33 16-16-10-38-2-29 7-35-19-2-16 9-31 3-11-3-25-3-16 17-26Z"/><path d="m34 107 7 4m74-56 8-4m-12 59 8-5"/>',79,77],
  pillow: ['<path fill="#a88bff" d="M34 50q19-14 48-9 23 3 34 0 23-5 20 16 0 21 4 43 8 22-18 22-20-5-43-2-27 5-43 4-22 4-18-18 6-21 5-43-3-16 11-13Z"/><path d="m32 58 8 11m78-17-7 9m-79 48 12-5m79 5-10-7"/><path d="M115 17h14l-13 13h15m15-22h7l-7 7h8"/>',80,84],
  orange: ['<path fill="#ff9b32" d="M79 43q33-12 50 17t-1 55q-20 30-54 22-37 1-48-35-17-51 53-59Z"/><path fill="#b4f347" d="M79 43q3-29 39-28-6 26-39 28Z"/><path d="M79 43q-5-13-15-21m-21 53h1m2-11h1m72 43h1m-10 10h1"/>',80,83],
  bubble: ['<path fill="#ff559a" d="M21 43Q23 31 46 30h73q19 0 20 18v41q0 14-16 15h-20l-25 25 4-25H40q-20 0-20-18Z"/><path d="M32 92h15m-11-8h7m75-42h9"/>',80,67],
  camera: ['<path fill="#b4f347" d="M25 58h24l8-15h43l9 15h18q12 0 12 12v50q0 11-15 11H34q-14 0-14-13V73q0-15 5-15Z"/><path fill="#ffe34d" d="M26 49h21v9H26z"/><circle fill="#a88bff" cx="79" cy="91" r="27"/><path fill="#fff8e7" d="M110 70h17v10h-17z"/><path d="m108 23 7-12m2 24 14-4"/>',79,89],
  pot: ['<path fill="#ff643d" d="M20 73q0 52 29 59h64q25-11 27-59Z"/><path d="M20 81H8v14h21m109-14h12v14h-20"/><ellipse fill="#ffe34d" cx="80" cy="73" rx="60" ry="17"/><path d="M64 57q38 9 18 18-16 9 13 13m-58-11 9-5m63 2 9-2M54 48q-13-8-4-19t1-16m32 32q-13-11-3-20t2-14m30 38q-8-8 0-17"/>',80,108],
  moon: ['<path fill="#ffe34d" d="M104 18Q67 37 74 73q8 35 51 41-26 27-67 12-39-13-42-55-1-28 19-45 26-24 69-8Z"/><path fill="#ff559a" d="m117 33 4 13 14 1-10 8 3 13-12-7-11 7 3-13-10-8 14-1z"/><path d="m132 81 10-4m-5-7 1 15"/>',48,77],
  battery: ['<path fill="#b4f347" d="M50 40h61q12 0 12 12v69q0 12-12 12H50q-13 0-13-12V52q0-12 13-12Z"/><path fill="#a88bff" d="M63 27h35v13H63z"/><path fill="#ffe34d" d="m82 52-14 20h13l-3 12 16-20H82Z"/><path d="M48 118h10m45 0h10"/>',80,105],
  alarm: ['<path fill="#ff643d" d="M22 102q4-19 25-19h65q22 2 26 19l9 23q1 10-12 10H25q-14 0-12-10Z"/><path fill="#a88bff" d="M43 85V69q1-13 15-13h45q15 0 15 13v16Z"/><path d="M38 117h84M45 30h15L45 45h17m16-29h19L79 34h20m19-24h13l-12 13h13"/>',80,104]
};

const faces = {
  cone:'<path d="M-17-2q5-8 10 0m15 0q5-8 10 0M-8 7q8 17 16 0Z" fill="#191919"/>',
  clock:'<path d="M-15 -4v7m30-7v7"/><ellipse fill="#191919" cy="11" rx="7" ry="6"/>',
  vortex:'<path d="M-14-6v7m27-11v7M-9 9q12 9 20-3"/>',
  ticket:'<path d="M-14-7v6m22-9 4 6m-23 11q9 7 19-2"/>',
  flag:'<path d="M-15-8v8m29-5v8M-7 7q8 10 16 1"/>',
  checklist:'<path d="m-19-8 4 5 5-6m18 1 4 5 5-6M-8 6q8 12 16 0"/>',
  bulb:'<path d="M-15-6v8m29-8v8m-21 4q8 12 16 0"/>',
  blob:'<path d="m-24-4 4 6 6-6m26 1 4-6 5 7M-8 5q7 12 17 1"/>',
  pillow:'<path d="M-24 0q6 6 12 0m21 0q7 6 13 0m-27 7q5 5 11 0"/>',
  orange:'<path d="M-16-4q4-6 8 0m16 0q4-6 8 0M-7 5q7 12 14 0"/>',
  bubble:'<path d="M-18-5v8m35-8v8M-7 5h14q-2 12-7 12t-7-12" fill="#191919"/>',
  camera:'<path d="M-12-6v5m24-5v5m-18 6q6 9 12 0"/>',
  pot:'<path d="M-17-5v5m34-5v5M-8 4q8 10 16 0"/>',
  moon:'<path d="M-8-4q3 4 6 0m11 0q3 4 6 0m-13 8q4 5 8 0"/>',
  battery:'<path d="M-17-6v5m33-5v5M-7 5q7 9 14 0"/>',
  alarm:'<path d="M-19-4q4 5 8 0m22 0q4 5 8 0m-30 7q7 7 15 0"/>'
};

const icons = {
  spark:'<path d="m20 3 3 12 13 5-13 4-3 13-4-13-12-4 12-5z"/>',
  bolt:'<path d="m22 3-13 21h10l-2 13 14-23H20z"/>',
  heart:'<path d="M20 34 6 20C-3 9 12 2 20 12 28 2 43 9 34 20Z"/>',
  spiral:'<path fill="none" d="M20 22c-7-2-3-12 5-8 9 5 4 19-7 18C2 31 1 11 16 6 30 1 41 15 35 26"/>',
  check:'<path d="m4 21 7-6 7 8L31 8l6 5-19 23z"/>',
  moon:'<path d="M26 4Q13 15 22 25q5 5 12 3Q25 44 11 32 1 24 7 12 13 2 26 4Z"/>',
  diamond:'<path d="m20 3 14 17-14 17L6 20z"/>',
  star:'<path d="m20 3 4 12 13 1-10 8 3 13-10-8-11 8 3-13-9-8 13-1z"/>',
  burst:'<path d="m20 9 5-7 2 11 9-3-3 10 6 6-10 1-2 10-8-7-8 6-1-11-9-4 10-5V5z"/>',
  dots:'<path d="M8 21h.1m12 0h.1m12 0h.1" stroke-width="6"/>',
  rays:'<path fill="none" d="m7 18 6 4m3-16 3 10m11-13-2 14m8-1-4 7"/>',
  confetti:'<path fill="none" d="m5 11 7 5m11-10-2 9m16-4-7 7m2 11 4 6M17 27l-1 9m-5-13-8 5"/>',
  cup:'<path d="m5 11 25-3-2 24-17 4z"/><path fill="none" d="M30 12q13 1 6 8l-7 3M5 11l25-3"/>',
  arrow:'<path fill="none" d="M3 11q18-10 28 13m-13-2 14 5 1-15"/>',
  tape:'<path d="m3 12 32-5 3 20-32 8 2-6-5-3 3-5z"/>',
  rainbow:'<path fill="none" d="M3 29Q4 9 20 9t17 20M9 30q0-14 11-14t11 14M15 31q0-8 5-8t5 8"/>',
  flag:'<path d="M9 34V5l24 2-8 9 8 8H9"/>',
  crown:'<path d="m4 10 9 7 7-13 7 13 9-7-4 21-24 2z"/>',
  ring:'<circle cx="20" cy="20" r="14"/><circle fill="#fff8e7" cx="20" cy="20" r="6"/>',
  bubble:'<path d="M5 6h29v22H20L9 35l2-7H5z"/><path fill="none" d="M12 16h15m-15 6h10"/>',
  music:'<path d="M17 29V9l16-5v20m-16 5q-4-6-11-1t1 7q7 2 10-6zm16-5q-4-6-11-1t1 7q7 2 10-6z"/>',
  flower:'<path d="M21 11q12-15 12 1 14 5 1 13 2 15-11 9-12 10-13-4-14-2-6-13-1-11 17-6Z"/><circle cx="21" cy="22" r="5" fill="#fff8e7"/>',
  planet:'<circle cx="20" cy="20" r="12"/><ellipse cx="20" cy="20" rx="19" ry="5" transform="rotate(-30 20 20)" fill="none"/>',
  smile:'<circle cx="20" cy="20" r="16"/><path fill="none" d="M13 13v4m14-4v4m-15 7q8 12 16 0"/>'
};

export function sticker(name, color='#ffe34d', css='') {
  return `<svg class="${css}" aria-hidden="true" viewBox="0 0 40 40" fill="${color}" stroke="#191919" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${icons[name] ?? icons.star}</svg>`;
}

// The question illustrations are ordinary objects. The character artwork appears after the reveal.
const quizObjects = {
  battery:'<rect x="24" y="15" width="32" height="55" rx="5"/><path d="M34 15V9h12v6M43 25l-9 14h11l-7 14"/>',
  checklist:'<rect x="20" y="12" width="41" height="58" rx="3"/><path d="M27 12v58m9-43h16M36 38h16M36 49h16M36 60h10"/>',
  camera:'<rect x="13" y="19" width="47" height="43" rx="3"/><rect x="23" y="25" width="47" height="43" rx="3"/><circle cx="55" cy="37" r="3"/><path d="m27 60 12-14 8 8 6-6 13 12z"/>',
  pillow:'<path d="M19 53V39a21 21 0 0 1 42 0v14M21 58h-5a5 5 0 0 1-5-5v-8a5 5 0 0 1 5-5h5zM59 58h5a5 5 0 0 0 5-5v-8a5 5 0 0 0-5-5h-5z"/><path d="M26 30a16 16 0 0 1 28 0"/>',
  ticket:'<path d="m12 36 39-21 5 9m-42 31 6 11 46-23-4-8"/><path d="m20 43 42-22 5 10a6 6 0 0 0 5 10l5 9-42 22-5-9a6 6 0 0 0-5-10zM51 36l10 19" />',
  bulb:'<path d="m41 13 5 18 18 5-18 5-5 18-5-18-18-5 18-5zM60 54l3 7 7 2-7 3-3 7-2-7-7-3 7-2zM16 18l7 6m43-11-5 8"/>'
};

export function quizObject(name) {
  return `<svg class="quiz-object" viewBox="0 0 80 80" aria-hidden="true" fill="none" stroke="#191919" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path fill="#ffe34d" stroke="none" d="M13 41q2-27 25-30 27-4 31 22 7 29-20 35-34 7-36-27Z"/>${quizObjects[name]}</svg>`;
}

export const mysterySticker = `<svg class="mystery-sticker" viewBox="0 0 132 118" aria-hidden="true">
<path d="m15 27 22-9 12-12 17 10 24-5 9 17 20 10-9 18 8 20-20 12-9 17-24-2-17 11-15-16-22-6 3-20-10-17 16-12Z" fill="#191919" transform="translate(3 4)"/>
<path d="m15 27 22-9 12-12 17 10 24-5 9 17 20 10-9 18 8 20-20 12-9 17-24-2-17 11-15-16-22-6 3-20-10-17 16-12Z" fill="#fff8e7" stroke="#191919" stroke-width="3" stroke-linejoin="round"/>
<path d="M43 45c1-20 37-23 39-5 2 14-21 16-20 28m0 12v1M25 53l6 2m63 8 7 3m-20 21 3 6" fill="none" stroke="#191919" stroke-width="7" stroke-linecap="round"/>
</svg>`;


export function character(name) {
  const [shape, x, y] = defs[name];
  const legs = ['pot','alarm','flag','moon'].includes(name) ? 'M53 126q0 12-11 17m65-17q0 11 10 16' : 'M57 124q5 12-5 19m50-19q-3 13 9 20';
  const arms = {clock:'M43 92q-21 0-25-13m101 14q19-2 22-17', flag:'M91 95q10 9 19 3', vortex:'M30 84Q13 86 9 68m123 12q15-2 19-19', pillow:'M26 98q-15 5-20-6m126 4q14-4 17-13', pot:'M20 83 9 69m129 14 11-17', alarm:'M30 108q-14 4-22-9m122 9q13-1 23-15'};
  return `<svg viewBox="0 0 160 160" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#191919" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="80" cy="147" rx="55" ry="7" fill="#191919" opacity=".16" stroke="none"/><path d="${legs}"/>${shape}<path d="${arms[name] ?? 'M31 89q-14 5-20-9m118 11q14 0 18-12'}"/><g transform="translate(${x} ${y})">${faces[name]}</g><path d="m42 144 7-1m65 1 6 1"/></svg>`;
}

export const personalStickers = ['spark','ring','spiral','planet','flag','check','bolt','dots','moon','flower','bubble','diamond','cup','rainbow','crown','music'];

export const hero = `<svg class="hero-art" viewBox="0 0 560 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="戴着跨年派对帽、举起双手跳舞的手绘星星">
<defs><pattern id="paperdots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#191919" opacity=".22"/></pattern></defs>
<g fill="none" stroke="#fff8e7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
  <path d="M101 148q40-27 63-19m-80 38 22-7m315 31q37-22 64-9m-56 25 28-6M162 369q-11 17-38 25m28-35-27 7m306-26q31 10 42 35m-26-44 19 3"/>
  <path d="M456 99v41m-20-21 39 3m-33-16 27 29m-26 3 25-31M130 238l6 14 15 5-15 5-6 16-5-16-16-5 16-5z"/>
  <path d="m59 246 18 6m-12-29 13 12m409 38 14-12m-5 28 18-1M337 429l14 3m-10-21 12 9"/>
</g>
<g stroke="#191919" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
  <ellipse cx="281" cy="412" rx="116" ry="19" transform="rotate(-6 281 412)" fill="#191919" opacity=".85" stroke="none"/>
  <path d="M214 305q-47 2-77 26-17 15-12 33m223-72q42-4 63-42 9-16 19-23M243 338l-28 49 8 14m80-52 33 25 26-11" fill="none" stroke-width="9"/>
  <path d="M117 328q-19-2-22 15l-3 23q-1 11 9 9l7-12 2 13q4 8 11 2l3-16 5 11q8 7 12-3l-2-18q-4-15-22-24ZM423 232q-12-8-6-18l11-17q9-10 14-3l-3 15 13-12q11-2 10 8l-9 13 14-6q12 2 5 12l-17 13q-13 10-32-5Z" fill="#fff8e7"/>
  <path d="M220 377q-11-8-19 1l-11 13-24 3q-15 3-16 16-1 14 17 14l54-8q13-3 15-13l-3-16Z" fill="#fff8e7"/>
  <path d="M344 370q10 11 22 6l25-14q11-8 3-20-6-11-18-6l-48 24q-8 4-4 12l10 11Z" fill="#fff8e7"/>
  <path d="m168 407 50-7m126-27 38-22m-184 50-6-7m167-25-6-7" fill="none" stroke-width="3.2"/>
  <path d="M292 110q9-11 15 3l26 80 82 11q16 3 4 15l-70 51 2 82q0 16-14 9l-70-47-81 32q-15 6-12-10l22-81-56-56q-11-12 4-17l84-6Z" fill="#191919" transform="translate(7 8)"/>
  <path d="M292 110q9-11 15 3l26 80 82 11q16 3 4 15l-70 51 2 82q0 16-14 9l-70-47-81 32q-15 6-12-10l22-81-56-56q-11-12 4-17l84-6Z" fill="#ffe34d"/>
  <path d="M178 204q34-6 65-6m-33 115 15-36m114 52q0-23-2-38" fill="none" stroke="#fff8e7" stroke-width="5"/>
  <path d="M233 171q24-30 83-26L278 71q-5-10-12 0Z" fill="#ff559a"/>
  <path d="m244 141 53-29m-45 8 35-24m-16-5 15-11" fill="none" stroke="#fff8e7"/>
  <path d="M232 172q35-22 83-23l5 11q-46 2-88 25Z" fill="#fff8e7"/>
  <path d="m269 64-12-13 16 1 8-14 5 15 15 5-14 9-2 15-11-11-15 4z" fill="#b4f347"/>
  <path d="M233 235q4-17 15-16 9 1 8 16m36-9q5-17 15-15 10 2 9 16" fill="none" stroke-width="7"/>
  <path d="M245 249q29 3 61-8-5 34-31 35-23-1-30-27Z" fill="#191919"/>
  <path d="M254 267q17-15 33 5-20 11-33-5Z" fill="#ff559a" stroke-width="2.5"/>
  <ellipse cx="224" cy="247" rx="13" ry="7" transform="rotate(-9 224 247)" stroke="none" fill="#ff7ba9"/>
  <ellipse cx="325" cy="235" rx="13" ry="7" transform="rotate(-9 325 235)" stroke="none" fill="#ff7ba9"/>
  <path d="M292 110q9-11 15 3l26 80 82 11q16 3 4 15l-70 51 2 82q0 16-14 9l-70-47-81 32q-15 6-12-10l22-81-56-56q-11-12 4-17l84-6Z" fill="url(#paperdots)" stroke="none"/>
</g>
</svg>`;

