import { character, personalStickers, sticker } from './art.js';
import { drawPosterQr } from './poster-qr.js';

export const posters = {
  a: { name:'年度人格身份证', height:1350, label:'4:5' },
  b: { name:'完整年度报告', height:1920, label:'9:16' },
  c: { name:'跨年角色贴纸卡', height:1080, label:'1:1' }
};

const ink = '#191919';
const paper = '#fff8e7';
const font = '"Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", system-ui, sans-serif';
const display = 'Impact, "Arial Black", "Microsoft YaHei", "PingFang SC", system-ui, sans-serif';
const manualLabels = ['启动方式','充电方式','隐藏技能','注意事项'];

function picture(svg) {
  return new Promise((resolve,reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  });
}

function box(ctx,x,y,width,height,color,shadow=0) {
  if (shadow) {
    ctx.fillStyle = ink;
    ctx.fillRect(x+shadow,y+shadow,width,height);
  }
  ctx.fillStyle = color;
  ctx.fillRect(x,y,width,height);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5;
  ctx.strokeRect(x,y,width,height);
}

function linesOf(ctx, text, width) {
  const lines = [];
  let line = '';
  // Keep Latin words together and allow CJK line breaks between characters.
  const units = text.match(/[A-Za-z0-9]+(?:['.-][A-Za-z0-9]+)*|./gu) ?? [];
  for (const unit of units) {
    const pieces = ctx.measureText(unit).width > width ? Array.from(unit) : [unit];
    for (const char of pieces) {
      if (line && ctx.measureText(line + char).width > width && !/[，。、！？：；）]/.test(char)) {
        lines.push(line.trimEnd());
        line = char.trimStart();
      } else {
        line += char;
      }
    }
  }
  if (line) lines.push(line.trimEnd());
  return lines;
}

function write(ctx,text,x,y,{size=36,width=890,weight=700,color=ink,align='left',family=font,leading=1.31}={}) {
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.textBaseline = 'top';
  ctx.textAlign = align;
  ctx.fillStyle = color;
  const lines = linesOf(ctx,text,width);
  lines.forEach((line,i) => ctx.fillText(line,x,y+i*size*leading));
  return y + lines.length*size*leading;
}

function drawGrid(ctx,x,y,w,h) {
  ctx.beginPath();
  for (let left = x + 24; left < x+w; left += 36) { ctx.moveTo(left,y); ctx.lineTo(left,y+h); }
  for (let top = y + 24; top < y+h; top += 36) { ctx.moveTo(x,top); ctx.lineTo(x+w,top); }
  ctx.strokeStyle = 'rgba(25,25,25,.15)';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function chips(ctx, tags, startY) {
  ctx.font = `700 29px ${font}`;
  let x = 91, y = startY;
  for (const tag of tags) {
    const width = Math.ceil(ctx.measureText(tag).width) + 42;
    if (x + width > 980) { x = 91; y += 62; }
    box(ctx,x,y,width,51,'#fffdf6');
    write(ctx,tag,x+21,y+8,{size:29});
    x += width+17;
  }
  return y + 51;
}

function entry(ctx,height,link) {
  ctx.beginPath();
  ctx.moveTo(88,height-118);
  ctx.lineTo(992,height-118);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 3;
  ctx.stroke();
  write(ctx,'NEW YEAR, SAME ME?',88,height-105,{size:26,family:display});
  if (link) {
    const label = link.replace(/^https?:\/\//,'').replace(/\/$/,'');
    const size = 25;
    ctx.font = `500 ${size}px ${font}`;
    const fitted = Math.min(size,Math.floor(size * 900 / ctx.measureText(label).width));
    write(ctx,label,88,height-71,{size:fitted,width:906,weight:500});
  } else {
    write(ctx,'年底了，你是什么人设？',88,height-71,{size:25,weight:500});
  }
}

function portrait(ctx, art, badge, person, y, height, size) {
  box(ctx,89,y,892,height,person.color,11);
  drawGrid(ctx,91,y+2,888,height-4);
  const left = (1080-size)/2;
  ctx.drawImage(art,left,y+(height-size)/2+3,size,size);
  ctx.drawImage(badge,126,y+42,110,110);
  ctx.drawImage(badge,827,y+height-120,83,83);
  write(ctx,'2026 / 27',959,y+23,{size:31,align:'right',family:display});
}

export async function makePoster(model, variant, url='') {
  const template = posters[variant];
  const { person, tags, badges, ties } = model;
  const index = person.number - 1;
  const [art, badge] = await Promise.all([
    picture(character(person.art)), picture(sticker(personalStickers[index],'#fff8e7'))
  ]);
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = template.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is unavailable.');
  ctx.fillStyle = paper;
  ctx.fillRect(0,0,1080,template.height);
  box(ctx,37,37,1006,template.height-74,paper);
  box(ctx,89,78,610,54,ink);
  write(ctx,`年末纪念册  /  ${template.name}`,109,87,{size:30,color:paper});
  write(ctx,person.name,88,153,{size:69,weight:900,width:675});
  write(ctx,person.english,91,258,{size:36,width:675,family:display});
  write(ctx,'扫码测试',887,52,{size:21,align:'center'});
  drawPosterQr(ctx,784,81);
  const tieNames = model.tieNames ?? [];
  if (ties.length && tieNames.length) {
    write(ctx,'并列倾向 · '+tieNames.join(' / '),91,306,{size:24,width:893});
  }
  if (variant === 'b') {
    portrait(ctx,art,badge,person,378,452,418);
    box(ctx,89,875,892,123,'#ffe34d',6);
    write(ctx,'年度精神状态',110,887,{size:29});
    write(ctx,person.mood,110,931,{size:33,width:842});
    write(ctx,'2026 使用说明书',89,1030,{size:38,weight:900});
    let y = 1094;
    person.manual.forEach((text,index) => {
      write(ctx,manualLabels[index],91,y,{size:30});
      y = write(ctx,text,268,y,{size:30,width:696,weight:500})+18;
    });
    write(ctx,'年度成就贴纸',91,1355,{size:37,weight:900});
    chips(ctx,badges.map(item => item.name),1414);
    box(ctx,89,1584,892,156,person.color,8);
    write(ctx,'2027 开年宣言',109,1601,{size:29});
    write(ctx,person.motto,109,1651,{size:38,width:842,weight:900});
  } else {
    const card = variant === 'c';
    portrait(ctx,art,badge,person,378,card ? 365 : 520,card ? 350 : 489);
    if (!card) chips(ctx,tags,946);
    const y = card ? 781 : 1084;
    box(ctx,89,y,892,128,card ? '#ff559a' : '#ffe34d',7);
    write(ctx,'2027 开年宣言',111,y+12,{size:26});
    write(ctx,person.motto,111,y+53,{size:37,width:838,weight:900});
  }
  entry(ctx,template.height,url);
  return canvas.toDataURL('image/png');
}

