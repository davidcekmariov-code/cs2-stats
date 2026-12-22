(()=>{
'use strict';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const mem={},store={
  get(k,d){try{const v=localStorage.getItem(k);if(v!==null)return JSON.parse(v)}catch{}return k in mem?mem[k]:d},
  set(k,v){mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch{}},
  del(k){delete mem[k];try{localStorage.removeItem(k)}catch{}}
};

const IC={
  crosshair:'<circle cx="12" cy="12" r="8"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5a3.5 3.5 0 0 1 0 6.5M18.5 14.5A6 6 0 0 1 21.5 20"/>',
  map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',
  flag:'<path d="M5 21V4h11l-2 4 2 4H5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  check:'<path d="M5 12l5 5 9-10"/>',
  form:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  mode:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  goal:'<path d="M12 3v18M12 4l7 3-7 3"/>'
};
const ico=(n,s=18)=>`<svg class="ico" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

const MAP_IMG={'mirage': "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 360'><linearGradient id='g' x2='1' y2='1'><stop stop-color='%23e5b365'/><stop offset='1' stop-color='%234d2912'/></linearGradient><rect width='600' height='360' fill='url(%23g)'/><circle cx='465' cy='76' r='38' fill='%23fff2cf' opacity='.5'/><path d='M0 208h90v-84h80v44h60v-60h110v76h80v-48h98v64h82v160H0z' fill='%235e3315'/><path d='M110 208v-48a20 20 0 0 1 40 0v48zm145-24v-45a22 22 0 0 1 44 0v45zm185 16v-40a18 18 0 0 1 36 0v40z' fill='%23c98940'/><path d='M206 72h16v100h-16zm-2 0l10-22 10 22z' fill='%233d1f0b'/><polygon points='0,252 600,228 600,360 0,360' fill='%239c5c26'/></svg>", 'inferno': "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 360'><linearGradient id='g' x2='1' y2='1'><stop stop-color='%23df7c47'/><stop offset='1' stop-color='%232c110d'/></linearGradient><rect width='600' height='360' fill='url(%23g)'/><path d='M0 192l75-42 78 36v174H0zm410-16l86-42 104 48v178H410z' fill='%234c1e15'/><path d='M262 64h56v168h-56zm-6 0l34-35 34 35z' fill='%236b2c1d'/><path d='M278 124v-30a12 12 0 0 1 24 0v30z' fill='%23e69156'/><path d='M146 360q86-116 184-142l50 11q-70 48-100 131z' fill='%23b85b35'/></svg>", 'dust2': "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 360'><linearGradient id='g' y2='1'><stop stop-color='%23f0cf8e'/><stop offset='1' stop-color='%236e4f23'/></linearGradient><rect width='600' height='360' fill='url(%23g)'/><circle cx='440' cy='68' r='44' fill='%23fff7db' opacity='.55'/><polygon points='0,128 214,176 214,360 0,360' fill='%23876331'/><polygon points='600,112 364,172 364,360 600,360' fill='%23755427'/><rect x='234' y='180' width='105' height='92' fill='%23543a18'/><path d='M244 188h38v84h-38zm48 0h38v84h-38z' fill='%233a5e4c'/><polygon points='120,360 234,272 339,272 488,360' fill='%23dfb974'/></svg>", 'nuke': "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 360'><linearGradient id='g' x2='1' y2='1'><stop stop-color='%237eb1cc'/><stop offset='1' stop-color='%23152633'/></linearGradient><rect width='600' height='360' fill='url(%23g)'/><path d='M86 244q16-96 9-176h64q-7 80 9 176zm94 0q15-84 9-156h56q-6 72 9 156z' fill='%234f7891'/><rect x='264' y='116' width='280' height='144' fill='%23274254'/><rect x='264' y='116' width='280' height='14' fill='%23e09c3e'/><rect x='390' y='80' width='64' height='180' rx='10' fill='%235e89a3'/><rect y='244' width='600' height='116' fill='%231b303e'/></svg>", 'ancient': "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 360'><linearGradient id='g' x2='1' y2='1'><stop stop-color='%2374b57e'/><stop offset='1' stop-color='%23132b1d'/></linearGradient><rect width='600' height='360' fill='url(%23g)'/><polygon points='168,244 432,244 405,202 195,202' fill='%232d593b'/><polygon points='204,202 396,202 372,162 228,162' fill='%23386e49'/><polygon points='240,162 360,162 339,125 261,125' fill='%23468559'/><rect x='273' y='92' width='54' height='33' fill='%23274d33'/><rect x='282' y='180' width='36' height='64' fill='%23102418'/><circle cx='70' cy='128' r='75' fill='%231c4028' opacity='.85'/><circle cx='530' cy='118' r='84' fill='%23183823' opacity='.85'/><rect y='244' width='600' height='116' fill='%23193d2b'/></svg>", 'anubis': "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 360'><linearGradient id='g' x2='1' y2='1'><stop stop-color='%2364c4be'/><stop offset='1' stop-color='%23102e2e'/></linearGradient><rect width='600' height='360' fill='url(%23g)'/><polygon points='0,122 184,154 184,272 0,272' fill='%239c7a49'/><polygon points='600,112 405,154 405,272 600,272' fill='%2387673b'/><polygon points='219,245 230,80 241,245' fill='%23b8935c'/><polygon points='358,245 369,80 380,245' fill='%23b8935c'/><rect x='175' y='208' width='250' height='29' fill='%23cfa96e'/><path d='M235 237a65 40 0 0 1 130 0z' fill='%23143d3d'/><polygon points='120,360 214,237 386,237 480,360' fill='%232b9691'/></svg>", 'overpass': "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 360'><linearGradient id='g' x2='1' y2='1'><stop stop-color='%239ec470'/><stop offset='1' stop-color='%231b2b14'/></linearGradient><rect width='600' height='360' fill='url(%23g)'/><line x1='435' y1='28' x2='435' y2='192' stroke='%232d4220' stroke-width='5'/><circle cx='435' cy='76' r='14' fill='%233a5429'/><path d='M0 170q300-29 600 6v32q-300-32-600-3z' fill='%23596952'/><path d='M114 188h21v100h-21zm190-8h23v108h-23zm176 8h21v100h-21z' fill='%2343523d'/><circle cx='66' cy='228' r='55' fill='%23334f23'/><circle cx='544' cy='234' r='60' fill='%232c451e'/><rect y='280' width='600' height='80' fill='%2323381b'/></svg>"};

const MAPS=[
  ['mirage','Mirage',142,47,21,'#d19a4a','#5c3416','Класична карта з трьома лініями: точка A, мід і точка B.'],
  ['inferno','Inferno',128,46,18,'#c0603a','#3d1b16','Вузькі проходи, «банан» біля B та щільні бої за кожен метр.'],
  ['dust2','Dust II',119,51,16,'#dcb978','#7a5a2c','Дві точки закладки та довгі дальні дуелі на A.'],
  ['nuke','Nuke',96,44,11,'#6a9ab4','#1d3342','Двоповерхова карта: точки закладки розташовані одна над одною.'],
  ['ancient','Ancient',88,45,12,'#5fa06a','#1c3d2a','Руїни, вода та вузькі проходи до обох точок.'],
  ['anubis','Anubis',74,49,10,'#4aa8a4','#143a3a','Єгипетський сеттинг, широкий мід і канал між зонами.'],
  ['overpass','Overpass',61,48,12,'#86a85f','#26391f','Міський парк із довгими лініями на A та тунелями до B.']
].map(([id,name,played,t,pick,c1,c2,desc])=>({id,name,played,t,ct:100-t,pick,c1,c2,desc,img:`data:image/svg+xml,${MAP_IMG[id]}`,matches:0}));
const MAPBY=Object.fromEntries(MAPS.map(m=>[m.id,m]));

const PLAYERS=[
  ['kvasar','Дмитро Коваль','UA','Steppe Kings','AWPer',23,27450,1.34,1.42,88.4,38,76,68,412],
  ['frostbyte','Ларс Хольм','SE','Polar Storm','Entry',21,25980,1.28,1.31,84.9,52,73,64,388],
  ['nova7','Матеуш Вуйцик','PL','Iron Wolves','Rifler',24,24610,1.24,1.22,82.1,49,74,59,451],
  ['viperr','Руї Соуза','PT','Neon Vipers','Lurker',25,23870,1.21,1.25,79.6,44,72,61,397],
  ['mamba','Томаш Рихтар','CZ','Black Mamba','AWPer',22,22940,1.19,1.27,78.3,33,71,57,365],
  ['northwind','Нілс Лааксонен','FI','Polar Storm','Support',26,21330,1.12,1.10,74.8,46,76,63,420],
  ['cipher','Хав’єр Мільян','ES','Neon Vipers','Entry',20,20780,1.10,1.14,77.2,51,70,58,301],
  ['brick','Якуб Бондар','PL','Iron Wolves','Anchor',27,19640,1.07,1.04,70.9,43,75,54,502],
  ['ashen','Ітан Брукс','US','Crimson Tide','Support',24,18950,1.06,1.03,69.5,41,74,52,333],
  ['kobza','Андрій Мельник','UA','Steppe Kings','IGL',28,18210,1.04,0.99,68.2,39,77,66,478],
  ['ricochet','Джейк Морроу','US','Crimson Tide','Rifler',22,17430,1.03,1.05,72.4,47,69,50,290],
  ['driftt','Ондржей Ружичка','CZ','Black Mamba','Lurker',23,16720,1.01,0.98,67.7,42,70,53,344]
].map(([nick,name,cc,team,role,age,cs,rating,kd,adr,hs,kast,wr,m])=>({nick,name,cc,team,role,age,cs,rating,kd,adr,hs,kast,wr,m}));

const MATCHES=[
  [1,0,'2026-12-15','20:00','Winter Open 2026','dust2','Steppe Kings','Neon Vipers'],
  [2,1,'2026-12-14','','Winter Open 2026','mirage','Steppe Kings','Polar Storm',13,9,'kvasar'],
  [3,1,'2026-12-14','','Winter Open 2026','inferno','Iron Wolves','Neon Vipers',10,13,'viperr'],
  [4,1,'2026-12-13','','Winter Open 2026','ancient','Black Mamba','Crimson Tide',13,7,'mamba'],
  [5,1,'2026-12-13','','Winter Open 2026','dust2','Polar Storm','Iron Wolves',16,14,'frostbyte'],
  [6,1,'2026-12-12','','Winter Open 2026','nuke','Crimson Tide','Steppe Kings',8,13,'kobza'],
  [7,1,'2026-12-12','','Winter Open 2026','anubis','Neon Vipers','Black Mamba',13,11,'cipher'],
  [8,1,'2026-12-11','','Winter Open 2026','overpass','Steppe Kings','Iron Wolves',13,5,'kvasar'],
  [9,1,'2026-12-11','','Winter Open 2026','mirage','Black Mamba','Polar Storm',9,13,'northwind'],
  [10,1,'2026-12-10','','Winter Open 2026','inferno','Crimson Tide','Neon Vipers',13,10,'ricochet'],
  [11,1,'2026-12-10','','Winter Open 2026','ancient','Iron Wolves','Crimson Tide',13,8,'nova7']
].map(([id,done,date,time,event,map,a,b,sa,sb,mvp])=>({id,done:!!done,date,time,event,map,a,b,sa,sb,mvp}));
MAPS.forEach(m=>m.matches=MATCHES.filter(x=>x.done&&x.map===m.id).length);

const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
PLAYERS.forEach(p=>{
  const r=rng([...p.nick].reduce((a,c)=>a*31+c.charCodeAt(0),7));
  p.form=Array.from({length:10},()=>+Math.max(.6,Math.min(1.9,p.rating+(r()-.5)*.55)).toFixed(2));
  p.maps=Object.fromEntries(MAPS.map(m=>[m.id,+(p.rating+(r()-.5)*.36).toFixed(2)]));
  p.best=MAPS.reduce((a,m)=>p.maps[m.id]>p.maps[a.id]?m:a,MAPS[0]);
});
const BYR=[...PLAYERS].sort((a,b)=>b.rating-a.rating);
BYR.forEach((p,i)=>p.rank=i+1);
const PBY=Object.fromEntries(PLAYERS.map(p=>[p.nick,p]));
const KEYS=['rating','kd','adr','hs','kast','wr'],AVG={},MAX={};
KEYS.forEach(k=>{AVG[k]=PLAYERS.reduce((s,p)=>s+p[k],0)/PLAYERS.length;MAX[k]=Math.max(...PLAYERS.map(p=>p[k]))});

const ROLES=['Entry','AWPer','Rifler','Lurker','Support','Anchor','IGL'];
const ROLE_D={Entry:'Першим заходить на точку',AWPer:'Снайперська гвинтівка',Rifler:'Універсальний стрілець',Lurker:'Заходить у тил',Support:'Допомагає гранатами',Anchor:'Тримає точку',IGL:'Керує грою'};
const MODES=[['premier','Premier','Рейтинговий режим 5×5'],['comp','Змагальний','Класичні матчі 5×5'],['wingman','Напарники','Швидкі матчі 2×2'],['dm','Бій на смерть','Розминка та аім'],['casual','Казуальний','Без напруги']].map(([id,n,d])=>({id,n,d}));
const GOALS=[['rating','Підняти рейтинг','Рости в Premier'],['team','Знайти команду','Стабільний стак'],['pro','Кіберспорт','Грати на турнірах'],['aim','Покращити аім','Стрільба та реакція'],['fun','Грати для задоволення','Вечори з друзями']].map(([id,n,d])=>({id,n,d}));
const T={rating:'Узагальнена оцінка внеску гравця. 1.00 означає середній рівень.',kd:'Співвідношення вбивств до смертей.',adr:'Середня шкода за раунд.',hs:'Частка вбивств пострілом у голову.',kast:'Раунди, у яких гравець убив, допоміг, вижив або був обміняний.',wr:'Частка виграних матчів.',cs:'Рейтинг у режимі Premier.'};
const MON=['січ.','лют.','бер.','квіт.','трав.','черв.','лип.','серп.','вер.','жовт.','лист.','груд.'];

const dt=s=>{const[,m,d]=s.split('-');return `${+d} ${MON[+m-1]}`};
const num=(n,d=0)=>n.toLocaleString('uk-UA',{minimumFractionDigits:d,maximumFractionDigits:d});
const ageW=n=>{const a=n%10,b=n%100;return `${n} ${a===1&&b!==11?'рік':a>=2&&a<=4&&(b<12||b>14)?'роки':'років'}`};
const tier=c=>c>=3e4?'#e0b030':c>=25e3?'#e0483f':c>=2e4?'#d04fb0':c>=15e3?'#8a5ad6':c>=1e4?'#4f7de0':c>=5e3?'#7fb6e6':'#8a94a3';
const av=(nick,s=40)=>{const h=[...nick].reduce((a,c)=>(a*31+c.charCodeAt(0))%360,11);return `<div class="av" style="--s:${s}px;background:linear-gradient(135deg,hsl(${h} 55% 40%),hsl(${(h+40)%360} 60% 26%))">${esc(nick.slice(0,2))}</div>`};
const csb=p=>`<span class="cs" style="--tier:${tier(p.cs)}" data-tip="${T.cs}" tabindex="0">${num(p.cs)}</span>`;
const nickLink=p=>`<a class="nick" href="#player-${p.nick}">${p.nick}</a>`;
const tile=(i,l,v,d,u='',tip='',extra='')=>`<div class="tile reveal"><div class="lab">${i?ico(i,18):''}<span class="tipu" ${tip?`data-tip="${tip}"`:''} tabindex="0">${l}</span></div><div class="num"><span data-count="${v}" data-dec="${d}">${v.toFixed(d)}</span>${u}</div>${extra}</div>`;

let pf={q:'',sort:'rating',role:'all'},mf='all',editing=false,confirmDel=false,lastTop='';
const users=()=>store.get('cs2.users',{});
const curUser=()=>{const e=store.get('cs2.session',null),u=users();return e&&u[e]?u[e]:null};
async function hashPw(s){
  try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('cs2stats|'+s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
  catch{return'x'+btoa(unescape(encodeURIComponent(s)))}
}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2600)}

function playersTable(list){
  const mx=Object.fromEntries(KEYS.map(k=>[k,Math.max(...list.map(p=>p[k]))]));
  const b=(p,k)=>p[k]===mx[k]?' best':'';
  const th=(k,l,pos)=>`<th><span class="tipu" data-tip="${T[k]}" ${pos?`data-tip-pos="${pos}"`:''} tabindex="0">${l}</span></th>`;
  return `<div class="tbl-wrap reveal"><table class="tbl"><thead><tr><th>#</th><th>Гравець</th>${th('rating','Рейтинг')}${th('kd','K/D')}${th('adr','ADR')}${th('hs','HS%','end')}${th('wr','Win%','end')}</tr></thead><tbody>${
    list.map(p=>`<tr><td class="mono muted">${p.rank}</td><td><div class="who-cell">${av(p.nick,36)}<div>${nickLink(p)}<div class="sub">${p.team}</div></div></div></td><td><div class="rbar"><span class="mono${b(p,'rating')}">${p.rating.toFixed(2)}</span><div class="bar"><i style="--w:${(p.rating/MAX.rating*100).toFixed(0)}%"></i></div></div></td><td class="mono${b(p,'kd')}">${p.kd.toFixed(2)}</td><td class="mono${b(p,'adr')}">${p.adr.toFixed(1)}</td><td class="mono${b(p,'hs')}">${p.hs}%</td><td class="mono${b(p,'wr')}">${p.wr}%</td></tr>`).join('')
  }</tbody></table></div>`;
}
const pcard=(p,anim)=>`<a class="pcard${anim?' reveal':''}" href="#player-${p.nick}"><div class="pc-top">${av(p.nick,46)}<div><span class="nick">${p.nick}</span><div class="sub">${p.team} · ${p.role}</div></div><span class="pc-rank">#${p.rank}</span></div><div class="pc-rate"><span class="big">${p.rating.toFixed(2)}</span>${csb(p)}</div><div class="bar"><i style="--w:${(p.rating/MAX.rating*100).toFixed(0)}%"></i></div><div class="mini"><span>K/D<b>${p.kd.toFixed(2)}</b></span><span>ADR<b>${p.adr.toFixed(1)}</b></span><span>HS<b>${p.hs}%</b></span></div></a>`;
const mapCard=m=>`<a class="mc reveal" href="#map-${m.id}" style="--c1:${m.c1};--c2:${m.c2};--img:url('${m.img}')" aria-label="Карта ${m.name}"><span class="mc-bg"></span><span class="mc-in"><span class="mc-name">${m.name}</span><span class="mc-desc">${m.desc}</span><span class="mc-meta">Pick ${m.pick}% · T ${m.t}% / CT ${m.ct}%</span><span class="split"><i style="width:${m.t}%"></i></span></span></a>`;
function matchCard(m,anim=true){
  const mp=MAPBY[m.map],win=m.done?(m.sa>m.sb?'a':'b'):'';
  const mid=m.done?`<span class="sc"><b class="${win==='a'?'win':''}">${m.sa}</b><span class="colon">:</span><b class="${win==='b'?'win':''}">${m.sb}</b></span>`:`<span class="sc soon"><span class="pulse"></span>Сьогодні, ${m.time}</span>`;
  const mvp=m.done&&m.mvp?`<span class="muted">MVP <a class="nick" href="#player-${m.mvp}">${m.mvp}</a></span>`:'<span class="muted">Ще не зіграно</span>';
  return `<article class="card match${anim?' reveal':''}"><div class="m-meta"><span class="mono">${dt(m.date)}</span><span class="muted">${m.event}</span></div><div class="mscore"><span class="team l${win==='b'?' lose':''}">${m.a}</span>${mid}<span class="team${win==='a'?' lose':''}">${m.b}</span></div><div class="m-side"><a class="mapchip" href="#map-${mp.id}" style="--c1:${mp.c1};--c2:${mp.c2}">${mp.name}</a>${mvp}</div></article>`;
}
function lineChart(vals){
  const W=640,H=220,L=48,R=16,Tp=16,B=34,lo=Math.floor(Math.min(...vals)*10)/10,hi=Math.ceil(Math.max(...vals)*10)/10;
  const x=i=>L+i*(W-L-R)/(vals.length-1),y=v=>Tp+(hi-v)/((hi-lo)||1)*(H-Tp-B);
  const grid=[lo,+((lo+hi)/2).toFixed(2),hi].map(t=>`<line class="gl" x1="${L}" x2="${W-R}" y1="${y(t).toFixed(1)}" y2="${y(t).toFixed(1)}"/><text class="gt" x="${L-8}" y="${(y(t)+4).toFixed(1)}" text-anchor="end">${t.toFixed(2)}</text>`).join('');
  const d=vals.map((v,i)=>`${i?'L':'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
  const pts=vals.map((v,i)=>`<circle class="pt${i===vals.length-1?' last':''}" cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="${i===vals.length-1?6:4}"><title>${v.toFixed(2)}</title></circle>`).join('');
  return `<div class="chart-scroll"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Рейтинг за останні 10 матчів">${grid}<path class="ar" d="${d} L${x(vals.length-1).toFixed(1)} ${H-B} L${x(0).toFixed(1)} ${H-B} Z"/><path class="ln" pathLength="1" d="${d}"/>${pts}<text class="gt" x="${L}" y="${H-8}">10 матчів тому</text><text class="gt" x="${W-R}" y="${H-8}" text-anchor="end">останній матч</text></svg></div>`;
}

function home(){
  const top=BYR.slice(0,5),pos=[[64,26],[30,38],[74,62],[46,76],[22,64]];
  const dots=top.map((p,i)=>`<a class="dot${i%2?' ct':''}" href="#player-${p.nick}" style="left:${pos[i][0]}%;top:${pos[i][1]}%;--d:${i*.45}s" data-tip="${p.nick} · ${p.rating.toFixed(2)}"><span class="sr">${p.nick}</span></a>`).join('');
  return `<section class="wrap hero"><div class="hero-copy"><p class="eyebrow reveal"><i></i>Winter Open 2026 · демо-дані</p><h1 class="reveal">Статистика гравців <em>CS2</em></h1><p class="lead reveal">Рейтинги, результати матчів і цифри по кожній карті в одному місці. Відкрийте профіль гравця, порівняйте K/D з ADR або заповніть власну анкету.</p><div class="cta reveal"><a class="btn" href="players.html">${ico('users')}Усі гравці</a><a class="btn btn-ghost" href="survey.html">${ico('form')}Моя анкета</a></div></div><div class="radar reveal" role="group" aria-label="Радар топ-5 гравців за рейтингом">${dots}</div></section>
  <section class="wrap sec" style="padding-top:.5rem"><div class="stats">${tile('users','Гравців',PLAYERS.length,0)}${tile('flag','Матчів зіграно',MATCHES.filter(m=>m.done).length,0)}${tile('map','Карт у пулі',MAPS.length,0)}${tile('chart','Середній рейтинг',AVG.rating,2,'','Середній рейтинг усіх гравців у базі.')}</div></section>
  <section class="wrap sec"><div class="shead reveal"><div><h2>Топ-5 за рейтингом</h2><p>Найкраще значення в кожній колонці підсвічено.</p></div><a class="lnk" href="players.html">Увесь рейтинг →</a></div>${playersTable(top)}</section>
  <section class="wrap sec"><div class="shead reveal"><div><h2>Карти CS2</h2><p>Смуга показує частку перемог за T (помаранчева) і CT (синя).</p></div><a class="lnk" href="maps.html">Усі карти →</a></div><div class="mgrid">${MAPS.map(mapCard).join('')}</div></section>`;
}

const filtered=()=>{const q=pf.q.trim().toLowerCase();return PLAYERS.filter(p=>(pf.role==='all'||p.role===pf.role)&&(!q||(p.nick+' '+p.name+' '+p.team).toLowerCase().includes(q))).sort((a,b)=>b[pf.sort]-a[pf.sort])};
const gridHtml=anim=>{const l=filtered();return l.length?l.map(p=>pcard(p,anim)).join(''):'<p class="empty">Нікого не знайдено. Спробуйте інший запит.</p>'};
function updPlayers(){const l=filtered();$('#pgrid').innerHTML=gridHtml(false);$('#pcount').textContent=`Показано ${l.length} з ${PLAYERS.length}`;$$('#proles .chip').forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.role===pf.role)))}
function playersPage(){
  const sorts=[['rating','За рейтингом'],['kd','За K/D'],['adr','За ADR'],['hs','За HS%'],['wr','За Win%'],['cs','За Premier']];
  return `<section class="wrap sec" style="padding-top:2.5rem"><div class="shead reveal"><div><h1 style="font-size:clamp(2rem,5vw,3rem)">Гравці</h1><p id="pcount"></p></div></div><div class="tools reveal"><input class="in" id="pq" type="search" placeholder="Пошук за ніком, ім'ям або командою" aria-label="Пошук гравців" value="${esc(pf.q)}"><select class="in" id="psort" aria-label="Сортування">${sorts.map(([v,l])=>`<option value="${v}"${pf.sort===v?' selected':''}>${l}</option>`).join('')}</select></div><div class="chips reveal" id="proles">${['all',...ROLES].map(r=>`<button type="button" class="chip" data-role="${r}" aria-pressed="${pf.role===r}">${r==='all'?'Усі ролі':r}</button>`).join('')}</div><div class="pgrid" id="pgrid">${gridHtml(true)}</div></section>`;
}

function playerPage(p){
  const i=BYR.indexOf(p),prev=BYR[i-1],next=BYR[i+1];
  const TL=[['rating','Рейтинг',2,''],['kd','K/D',2,''],['adr','ADR',1,''],['hs','HS%',0,'%'],['kast','KAST',0,'%'],['wr','Win%',0,'%']];
  const tiles=TL.map(([k,l,d,u])=>{const v=p[k],df=v-AVG[k];return tile('',l,v,d,u,T[k],`<div class="delta ${df>=0?'up':'down'}">${df>=0?'+':''}${df.toFixed(d)}${u} до середнього</div><div class="bar"><i style="--w:${(v/MAX[k]*100).toFixed(0)}%"></i></div>`)}).join('');
  const maxm=Math.max(...Object.values(p.maps));
  const mrows=[...MAPS].sort((a,b)=>p.maps[b.id]-p.maps[a.id]).map(m=>`<a class="mrow${m.id===p.best.id?' best':''}" href="#map-${m.id}"><span>${m.name}</span><div class="bar"><i style="--w:${(p.maps[m.id]/maxm*100).toFixed(0)}%"></i></div><span class="mono">${p.maps[m.id].toFixed(2)}</span></a>`).join('');
  const pm=MATCHES.filter(m=>m.done&&(m.a===p.team||m.b===p.team)).slice(0,5);
  const rms=pm.length?pm.map(m=>{const h=m.a===p.team,my=h?m.sa:m.sb,th=h?m.sb:m.sa,w=my>th;return `<div class="rm"><span class="mono muted">${dt(m.date)}</span><span>проти ${h?m.b:m.a}</span><span class="mono">${my}:${th}</span><span class="wl ${w?'w':'l'}">${w?'W':'L'}</span></div>`}).join(''):'<p class="muted">Матчів поки немає.</p>';
  return `<section class="wrap sec" style="padding-top:2rem"><div class="crumb reveal"><a class="lnk" href="players.html">Гравці</a><span>/</span><span>${p.nick}</span></div><div class="card phead reveal">${av(p.nick,88)}<div class="info"><h1>${p.nick}</h1><div class="meta"><span>${p.name}</span><span class="cc">${p.cc}</span><span>${p.team}</span><span>${p.role}</span><span>${ageW(p.age)}</span></div></div><div style="display:grid;gap:.5rem;justify-items:end"><span class="pc-rank">Місце в рейтингу: #${p.rank}</span>${csb(p)}<span class="sub">${num(p.m)} матчів</span></div></div></section>
  <section class="wrap sec" style="padding-top:0"><div class="ptiles">${tiles}</div></section>
  <section class="wrap sec" style="padding-top:0"><div class="two"><div class="card panel reveal"><h3>Рейтинг за 10 матчів</h3>${lineChart(p.form)}</div><div class="card panel reveal"><h3>Рейтинг по картах</h3>${mrows}<p class="sub" style="margin-top:.8rem">Улюблена карта: <a class="lnk" href="#map-${p.best.id}">${p.best.name}</a></p></div></div></section>
  <section class="wrap sec" style="padding-top:0"><div class="card panel reveal"><h3>Останні матчі команди</h3>${rms}</div><div class="pnav reveal">${prev?`<a class="btn btn-ghost" href="#player-${prev.nick}">← ${prev.nick}</a>`:'<span></span>'}${next?`<a class="btn btn-ghost" href="#player-${next.nick}">${next.nick} →</a>`:'<span></span>'}</div></section>`;
}

const matchesHtml=anim=>{const l=MATCHES.filter(m=>mf==='all'||m.map===mf);return l.length?l.map(m=>matchCard(m,anim)).join(''):'<p class="empty">На цій карті матчів ще не було.</p>'};
const matchesPage=()=>`<section class="wrap sec" style="padding-top:2.5rem"><div class="shead reveal"><div><h1 style="font-size:clamp(2rem,5vw,3rem)">Матчі</h1><p>Winter Open 2026. Натисніть на карту, щоб відкрити її сторінку.</p></div></div><div class="chips reveal" id="mchips">${['all',...MAPS.map(m=>m.id)].map(id=>`<button type="button" class="chip" data-mf="${id}" aria-pressed="${mf===id}">${id==='all'?'Усі карти':MAPBY[id].name}</button>`).join('')}</div><div class="mlistc" id="mlistc">${matchesHtml(true)}</div></section>`;
const mapsPage=()=>`<section class="wrap sec" style="padding-top:2.5rem"><div class="shead reveal"><div><h1 style="font-size:clamp(2rem,5vw,3rem)">Карти</h1><p>Pick rate і баланс сторін для кожної карти пулу.</p></div></div><div class="mlist">${MAPS.map(mapCard).join('')}</div></section>`;

function mapPage(m){
  const top=[...PLAYERS].sort((a,b)=>b.maps[m.id]-a.maps[m.id]).slice(0,5),ms=MATCHES.filter(x=>x.map===m.id),idx=MAPS.indexOf(m),pv=MAPS[idx-1],nx=MAPS[idx+1];
  const rows=top.map((p,i)=>`<tr><td class="mono muted">${i+1}</td><td><div class="who-cell">${av(p.nick,34)}<div>${nickLink(p)}<div class="sub">${p.team}</div></div></div></td><td class="mono${i===0?' best':''}">${p.maps[m.id].toFixed(2)}</td><td class="mono muted">${p.rating.toFixed(2)}</td></tr>`).join('');
  return `<section class="wrap sec" style="padding-top:2rem"><div class="crumb reveal"><a class="lnk" href="maps.html">Карти</a><span>/</span><span>${m.name}</span></div><div class="mbanner reveal" style="--c1:${m.c1};--c2:${m.c2};--img:url('${m.img}')"><span class="mc-bg"></span><h1>${m.name}</h1><p>${m.desc}</p></div></section>
  <section class="wrap sec" style="padding-top:0"><div class="stats">${tile('flag','Матчів у базі',m.matches,0)}${tile('crosshair','Перемог за T',m.t,0,'%')}${tile('shield','Перемог за CT',m.ct,0,'%')}${tile('chart','Pick rate',m.pick,0,'%')}</div></section>
  <section class="wrap sec" style="padding-top:0"><div class="shead reveal"><h2>Найсильніші на карті</h2></div><div class="tbl-wrap reveal"><table class="tbl" style="min-width:420px"><thead><tr><th>#</th><th>Гравець</th><th>Рейтинг на карті</th><th>Загальний</th></tr></thead><tbody>${rows}</tbody></table></div></section>
  <section class="wrap sec" style="padding-top:0"><div class="shead reveal"><h2>Матчі на ${m.name}</h2></div><div class="mlistc">${ms.length?ms.map(x=>matchCard(x)).join(''):'<p class="empty">Матчів на цій карті ще не було.</p>'}</div><div class="pnav reveal">${pv?`<a class="btn btn-ghost" href="#map-${pv.id}">← ${pv.name}</a>`:'<span></span>'}${nx?`<a class="btn btn-ghost" href="#map-${nx.id}">${nx.name} →</a>`:'<span></span>'}</div></section>`;
}

const authBox=(title,lead,bullets,formHtml)=>`<section class="wrap authgrid"><div class="aside reveal"><h1 style="font-size:clamp(2rem,5vw,3rem)">${title}</h1><p class="lead">${lead}</p><ul>${bullets.map(b=>`<li>${ico('check')}${b}</li>`).join('')}</ul></div>${formHtml}</section>`;
const registerPage=()=>authBox('Реєстрація','Створіть профіль, щоб заповнити анкету гравця: улюблений режим, карта, роль і ціль.',['Приймаються лише адреси @gmail.com.','Дані зберігаються у вашому браузері, на сервер нічого не надсилається.','Анкету можна переглянути, змінити або видалити в будь-який момент.'],`<form class="card form reveal" id="f-reg" novalidate><div class="field"><label for="r-nick">Нік</label><input class="in" id="r-nick" autocomplete="nickname" maxlength="16" placeholder="наприклад, sniper_ua"><span class="hint">3–16 символів: латиниця, цифри, підкреслення.</span></div><div class="field"><label for="r-mail">Gmail</label><input class="in" id="r-mail" type="email" autocomplete="email" placeholder="name@gmail.com"></div><div class="field"><label for="r-pw">Пароль</label><input class="in" id="r-pw" type="password" autocomplete="new-password" placeholder="Щонайменше 6 символів"></div><div class="field"><label for="r-pw2">Повторіть пароль</label><input class="in" id="r-pw2" type="password" autocomplete="new-password"></div><p class="form-err" id="ferr" role="alert"></p><button class="btn" type="submit">${ico('user')}Створити профіль</button><p class="hint">Вже є профіль? <a class="lnk" href="#login">Увійти</a></p></form>`);
const loginPage=()=>authBox('Вхід','Увійдіть у профіль, щоб переглянути або змінити анкету.',['Профіль зберігається в цьому браузері.','Пароль зберігається у вигляді хеша SHA-256.'],`<form class="card form reveal" id="f-login" novalidate><div class="field"><label for="l-mail">Gmail</label><input class="in" id="l-mail" type="email" autocomplete="email" placeholder="name@gmail.com"></div><div class="field"><label for="l-pw">Пароль</label><input class="in" id="l-pw" type="password" autocomplete="current-password"></div><p class="form-err" id="ferr" role="alert"></p><button class="btn" type="submit">${ico('user')}Увійти</button><p class="hint">Немає профілю? <a class="lnk" href="#register">Зареєструватися</a></p></form>`);

function surveyPage(){
  const u=curUser();if(!$('#auth'))return;
  if(!u)return `<section class="wrap authgrid" style="grid-template-columns:1fr"><div class="card form reveal" style="max-width:560px"><h1 style="font-size:2.2rem">Анкета гравця</h1><p class="muted">Щоб заповнити анкету, потрібно увійти в профіль або зареєструватися.</p><div class="row"><a class="btn" href="#login">Увійти</a><a class="btn btn-ghost" href="#register">Реєстрація</a></div></div></section>`;
  return u.survey&&!editing?surveyView(u):surveyForm(u);
}
const group=(name,label,items,val)=>`<fieldset class="fs reveal"><legend>${label}</legend><div class="opts">${items.map(i=>`<label class="opt"><input type="radio" name="${name}" value="${i.id}"${val===i.id?' checked':''}><span class="opt-in">${i.html}</span></label>`).join('')}</div></fieldset>`;
function surveyForm(u){
  const s=u.survey||{},opt=(n,d)=>`<span class="ot">${n}</span><span class="od">${d}</span>`;
  return `<section class="wrap sec" style="padding-top:2.5rem"><div class="shead reveal"><div><h1 style="font-size:clamp(2rem,5vw,3rem)">Анкета гравця</h1><p>Привіт, ${esc(u.nick)}. Відповідь на кожне питання обов'язкова.</p></div></div><form id="f-survey" novalidate>
    ${group('mode','1. Улюблений режим',MODES.map(m=>({id:m.id,html:opt(m.n,m.d)})),s.mode)}
    ${group('map','2. Улюблена карта',MAPS.map(m=>({id:m.id,html:`<span class="sw" style="--c1:${m.c1};--c2:${m.c2};--img:url('${m.img}')"></span><span class="ot">${m.name}</span>`})),s.map)}
    ${group('role','3. Ігрова роль',ROLES.map(r=>({id:r,html:opt(r,ROLE_D[r])})),s.role)}
    ${group('goal','4. Ваша ціль',GOALS.map(g=>({id:g.id,html:opt(g.n,g.d)})),s.goal)}
    <p class="form-err" id="ferr" role="alert"></p><div class="row"><button class="btn" type="submit">${ico('check')}Зберегти анкету</button>${u.survey?'<button class="btn btn-ghost" type="button" data-act="cancel">Скасувати</button>':''}</div></form></section>`;
}
function surveyView(u){
  const s=u.survey,mode=MODES.find(x=>x.id===s.mode),mp=MAPBY[s.map],goal=GOALS.find(x=>x.id===s.goal),same=PLAYERS.filter(p=>p.role===s.role);
  return `<section class="wrap sec" style="padding-top:2.5rem"><div class="shead reveal"><div><h1 style="font-size:clamp(2rem,5vw,3rem)">Ваша анкета</h1><p>${esc(u.nick)} · ${esc(u.email)} · збережено ${new Date(s.at).toLocaleDateString('uk-UA',{day:'numeric',month:'long',year:'numeric'})}</p></div></div>
  <div class="card panel reveal"><dl class="dl"><div><dt>${ico('mode')}Улюблений режим</dt><dd>${mode?mode.n:'—'}</dd></div><div><dt>${ico('map')}Улюблена карта</dt><dd>${mp?`<a class="lnk" href="#map-${mp.id}">${mp.name}</a>`:'—'}</dd></div><div><dt>${ico('crosshair')}Ігрова роль</dt><dd>${esc(ROLES.includes(s.role)?s.role:'—')}</dd></div><div><dt>${ico('goal')}Ціль</dt><dd>${goal?goal.n:'—'}</dd></div></dl></div>
  <div class="reveal" style="margin-top:1.4rem"><h3>Гравці з вашою роллю</h3><div class="recs">${same.map(p=>`<a href="#player-${p.nick}">${av(p.nick,28)}<span class="nick">${p.nick}</span></a>`).join('')}</div></div>
  <div class="row reveal" style="margin-top:1.6rem"><button class="btn" type="button" data-act="edit">Змінити анкету</button><button class="btn btn-ghost" type="button" data-act="del">${confirmDel?'Точно видалити?':'Видалити анкету'}</button></div></section>`;
}


function communityPage(){
  return `<section class="wrap sec" style="padding-top:2.5rem">
    <div class="shead reveal"><div><p class="eyebrow"><i></i>CS2 COMMUNITY</p><h1 style="font-size:clamp(2.2rem,5vw,3.5rem)">Спільнота</h1><p class="lead">Цікаве про гру, анкета гравця та зовнішні дані — усе в одному місці.</p></div></div>
    <section class="card panel reveal" style="margin-top:1.5rem">
      <p class="eyebrow"><i></i>FUN ZONE · ЛР7</p><h2>Трохи гумору</h2>
      <p class="muted" style="margin:.5rem 0 1rem">Отримай випадковий жарт про Counter-Strike 2. Жарти підвантажуються з файлу jokes.txt через XMLHttpRequest.</p>
      <div id="joke-output" class="card" style="padding:1.2rem;margin-bottom:1rem">Натисни кнопку, щоб прочитати жарт.</div>
      <div class="row"><button class="btn" type="button" id="get-joke">Показати жарт</button><a class="btn btn-ghost" href="table.html">Таблиця jQuery</a><a class="btn btn-ghost" href="game.html">Міні-гра</a></div>
    </section>
    <section class="card panel reveal" style="margin-top:1.5rem">
      <p class="eyebrow"><i></i>PLAYER PROFILE · ЛР6–7</p><h2>Анкета гравця</h2>
      <p class="muted" style="margin:.5rem 0 1rem">Розкажи трохи про себе. Анкета надсилається через XMLHttpRequest без перезавантаження сторінки і зберігається на сервері.</p>
      <form id="server-survey" class="form">
        <div class="field"><label for="lab-name">Ім’я або нікнейм</label><input class="in" id="lab-name" name="name" required maxlength="80"></div>
        <div class="field"><label for="lab-email">Email</label><input class="in" id="lab-email" name="email" type="email" required></div>
        <div class="field"><label for="lab-mode">Улюблений режим</label><select class="in" id="lab-mode" name="mode"><option>Змагальний</option><option>Прем’єр</option><option>Напарники</option><option>Deathmatch</option></select></div>
        <div class="field"><label for="lab-map">Улюблена карта</label><select class="in" id="lab-map" name="map"><option>Mirage</option><option>Dust II</option><option>Inferno</option><option>Nuke</option><option>Ancient</option></select></div>
        <div class="field"><label for="lab-role">Ігрова роль</label><select class="in" id="lab-role" name="role"><option>AWPer</option><option>Rifler</option><option>Entry</option><option>Support</option><option>IGL</option></select></div>
        <div class="field"><label for="lab-goal">Ігрова ціль</label><input class="in" id="lab-goal" name="goal" required placeholder="Наприклад, покращити aim"></div>
        <button class="btn" type="submit">Зберегти анкету</button><p class="hint" id="server-survey-result" role="status" style="margin-top:.7rem"></p>
      </form>
    </section>
    <section class="card panel reveal" style="margin-top:1.5rem">
      <p class="eyebrow"><i></i>DATA SERVICE · ЛР8</p><h2>Зовнішні дані</h2>
      <p class="muted" style="margin:.5rem 0 1rem">Скрипт lab8.php отримує JSON з відкритого REST API (jsonplaceholder.typicode.com) і з власного файлу data/lab8.json, перетворює його функцією json_decode() і зводить усіх людей в одну таблицю.</p>
      <div class="row"><button class="btn" type="button" id="load-api">Завантажити дані</button><a class="btn btn-ghost" href="lab8.php">lab8.php</a><a class="btn btn-ghost" href="json.php">json.php</a><a class="btn btn-ghost" href="preview.php">preview.php</a></div>
      <div id="api-output" style="margin-top:1rem"><p class="muted">Натисни кнопку, щоб отримати актуальну відповідь сервера.</p></div>
    </section>
  </section>`;
}

// ЛР7, бонус: окрема сторінка table.html з динамічною таблицею.
function tablePage(){
  return `<section class="wrap sec" style="padding-top:2.5rem">
    <section class="card panel reveal">
      <p class="eyebrow"><i></i>JQUERY TABLE · ЛР7 БОНУС</p><h1 style="font-size:clamp(1.8rem,4vw,2.6rem)">Гравці та фракції</h1>
      <p class="muted" style="margin:.5rem 0 1rem">Дані з файлу data/lab7.json завантажуються бібліотекою jQuery без перезавантаження сторінки. Кнопка оновлює таблицю, а дві інші сортують її за іменем (name) або фракцією (affiliation), тобто командою.</p>
      <div class="row"><button class="btn" type="button" id="jq-load">Оновити таблицю</button><button class="btn btn-ghost" type="button" data-sort="name">За іменем</button><button class="btn btn-ghost" type="button" data-sort="affiliation">За фракцією</button></div>
      <p class="hint" id="jq-status" role="status" style="margin-top:.8rem">Натисни «Оновити таблицю», щоб отримати дані.</p>
      <div id="jq-table" style="margin-top:1rem"></div>
      <details style="margin-top:1rem"><summary>Чому jQuery?</summary><ul class="muted" style="margin:.6rem 0 0 1.2rem;line-height:1.7">
        <li>Менше коду: один виклик <code>jQuery.ajax()</code> замість цілого блоку з XMLHttpRequest, а JSON розбирається автоматично.</li>
        <li>Однаково працює в різних браузерах, зокрема старих.</li>
        <li>Зручно шукати й змінювати елементи сторінки: <code>jQuery('#id').text(...)</code>.</li>
        <li>Готові обробники успіху й помилки: <code>.done()</code> і <code>.fail()</code>.</li>
      </ul></details>
    </section>
  </section>`;
}

// Сторінка bonus.html: які бонуси є в кожній методичці і де вони виконані.
// PHP-файли на GitHub Pages не запускаються, тому там посилання ведуть на їхній код.
const phpLink=f=>`<a class="lnk" href="${location.hostname.endsWith('github.io')?'https://github.com/davidcekmariov-code/cs2-stats/blob/main/'+f:f}">${f}</a>`;
const pageLink=(f,t)=>`<a class="lnk" href="${f}">${t}</a>`;
function bonusPage(){
  const labs=[
    ['ЛР1. Односторінковий сайт',[]],
    ['ЛР2. Багатосторінковий сайт',[
      ['Поділ сторінки на області за допомогою div-блоків','Верхній колонтитул, бокова колонка, основний вміст і нижній колонтитул є на кожній сторінці. Колонки зроблено на Flex: блоки <code>.layout</code> і <code>.side</code>.'],
      ['Відповіді на запитання про теги','Усна частина захисту.']]],
    ['ЛР3. Розміщення сайту',[
      ['Запуск локального сервера (localhost), щонайменше 3 способи',`<ol style="margin:.4rem 0 0 1.2rem;padding:0;line-height:1.8"><li>Розширення Live Server у VS Code: правою кнопкою на index.html → Open with Live Server.</li><li>Python: <code>python -m http.server 8000</code></li><li>Node.js: <code>npx serve</code></li><li>PHP: <code>php -S localhost:8000</code></li><li>XAMPP: скопіювати сайт у <code>htdocs</code> і запустити Apache.</li></ol>`]]],
    ['ЛР4. CSS',[
      ['Меню-список','Меню сайту зроблено списком <code>ul.menu</code>: маркери прибрано, пункти стоять у рядок, фон змінюється під час наведення і натискання.'],
      ['Сайт розміщено онлайн','GitHub Pages.']]],
    ['ЛР5. JavaScript',[
      ['Браузерна міні-гра',`${pageLink('game.html','Aim Trainer')}: влучай у мішені 30 секунд. Рахує влучання, промахи, реакцію та рекорд. Код у <code>game.js</code>.`],
      ['Гра доступна за посиланням','Розміщена разом із сайтом на GitHub Pages.']]],
    ['ЛР6. PHP',[
      ['Хостинг з підтримкою PHP','Код готовий до розміщення. На GitHub Pages PHP не виконується.'],
      ['HTML і PHP-функції в окремих файлах',`Функції у ${phpLink('inc/functions.php')}, HTML у папці <code>templates</code>, підключення через <code>require</code>.`],
      ['Відповіді зберігаються в базі даних',`PDO і база SQLite, у ${phpLink('inc/config.php')} можна перемкнути на MySQL. Анкета: ${phpLink('lab6.php')}.`],
      ['Сторінка з відповідями всіх користувачів',phpLink('admin.php')],
      ['Захист логіном і паролем','Вхід зберігається у <code>$_SESSION</code>, пароль записано лише як хеш.'],
      ['Експорт і видалення відповідей','Кнопки «Експорт у CSV», «Експорт у JSON» і «Видалити» на сторінці admin.php.']]],
    ['ЛР7. AJAX',[
      ['Окрема сторінка з динамічною таблицею на jQuery',`${pageLink('table.html','Таблиця jQuery')}. Дані з файлу data/lab7.json, бо сервер із методички недоступний.`],
      ['Оновлення таблиці кнопкою','Кнопка «Оновити таблицю».'],
      ['Два сортування','За іменем (<code>name</code>) і за фракцією (<code>affiliation</code>).'],
      ['Переваги jQuery','Пояснення під таблицею.']]],
    ['ЛР8. REST API та JSON',[
      ['json.php: усі анкети у форматі JSON',`${phpLink('json.php')}: кожна анкета є окремим елементом масиву.`],
      ['Читання збережених файлів ЛР6','json.php розбирає файли з папки <code>survey</code>.'],
      ['preview.php: таблиця з даних json.php',`${phpLink('preview.php')} отримує JSON через <code>file_get_contents()</code>.`]]]
  ];
  return `<section class="wrap sec" style="padding-top:2.5rem"><div class="shead reveal"><div><h1 style="font-size:clamp(2rem,5vw,3rem)">Бонусні завдання</h1><p>Що просить кожна методичка і де це зроблено на сайті.</p></div></div>
    ${labs.map(([title,items])=>`<section class="card panel reveal" style="margin-bottom:1rem"><h2>${title}</h2>${items.length?items.map(([name,text],i)=>`<div class="bonus"><b>${i+1}. ${name}</b><div class="muted">${text}</div></div>`).join(''):'<p class="muted" style="margin-top:.6rem">Бонусних завдань у методичці немає.</p>'}</section>`).join('')}
  </section>`;
}
// ===== Спільне сховище анкет і сторінка «Адмін» =====
// Налаштування беруться з config.js: адреса Google Apps Script і Gmail адміністратора.
const CFG=window.CS2_CONFIG||{};
const isAdmin=()=>{const u=curUser();return !!(u&&CFG.adminEmail&&u.email===CFG.adminEmail.trim().toLowerCase())};

// POST-запит через XMLHttpRequest; у відповідь чекаємо JSON.
function postForm(url,params,callback){
  const request=new XMLHttpRequest();
  request.open('POST',url,true);
  request.setRequestHeader('Content-Type','application/x-www-form-urlencoded; charset=UTF-8');
  request.onreadystatechange=function(){
    if(request.readyState!==4)return;
    let answer=null;
    try{answer=JSON.parse(request.responseText)}catch{}
    callback(request.status===200&&answer!==null&&answer.ok!==false,answer&&answer.message,answer);
  };
  request.send(params);
}

// Анкета надсилається на PHP (працює в XAMPP) і в Google Таблицю (працює на GitHub Pages).
// Достатньо, щоб збереглося хоча б в одному місці.
function sendSurvey(data,callback){
  const params=new URLSearchParams(data).toString(),targets=['api/save-survey.php'];
  if(CFG.surveyUrl)targets.push(CFG.surveyUrl);
  let left=targets.length,saved=false,message='';
  targets.forEach(url=>postForm(url,params,(ok,text)=>{
    if(ok){saved=true;message=message||text}
    if(--left>0)return;
    if(saved)callback(true,message);
    else callback(false,CFG.surveyUrl?'Не вдалося надіслати анкету. Перевірте інтернет і спробуйте ще раз.':'Анкету не збережено: на цьому хостингу PHP не виконується, а Google Таблицю ще не підключено (див. README).');
  }));
}

const adminKey={get(){try{return sessionStorage.getItem('cs2.adminKey')||''}catch{return ''}},set(v){try{sessionStorage.setItem('cs2.adminKey',v)}catch{}}};
function adminPage(){
  if(!isAdmin())return `<section class="wrap authgrid" style="grid-template-columns:1fr"><div class="card form reveal" style="max-width:560px"><h1 style="font-size:2.2rem">Адмін</h1><p class="muted">Ця сторінка доступна лише адміністратору. Увійдіть з адмінського Gmail.</p><div class="row"><a class="btn" href="#login">Увійти</a></div></div></section>`;
  return `<section class="wrap sec" style="padding-top:2.5rem">
    <div class="shead reveal"><div><p class="eyebrow"><i></i>ADMIN</p><h1 style="font-size:clamp(2rem,5vw,3rem)">Анкети гравців</h1><p>Усі анкети, які заповнили відвідувачі сайту: з розділу «Спільнота» і з «Анкети гравця».</p></div></div>
    <form id="f-admin" class="card panel reveal row" style="align-items:center">
      ${CFG.surveyUrl?`<input class="in" id="admin-key" type="password" autocomplete="current-password" placeholder="Ключ адміністратора" value="${esc(adminKey.get())}" style="max-width:320px" required>`:''}
      <button class="btn" type="submit">Показати анкети</button>
    </form>
    <p class="hint" id="admin-status" role="status" style="margin-top:1rem"></p>
    <div id="admin-table" style="margin-top:1rem"></div>
  </section>`;
}
function showAnswers(list){
  const cols=[['submitted_at','Дата'],['name','Ім’я'],['email','Email'],['mode','Режим'],['map','Карта'],['role','Роль'],['goal','Ціль'],['source','Звідки']];
  const rows=[...list].reverse().map(a=>`<tr>${cols.map(([k])=>`<td>${esc(a[k]??'')}</td>`).join('')}</tr>`).join('');
  $('#admin-status').textContent=`Анкет: ${list.length}. Оновлено о ${new Date().toLocaleTimeString('uk-UA')}.`;
  $('#admin-table').innerHTML=list.length?`<div class="tbl-wrap"><table class="tbl"><thead><tr>${cols.map(([,l])=>`<th>${l}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`:'<p class="empty">Анкет поки немає.</p>';
}
function loadAnswers(){
  const status=$('#admin-status');if(!status||!isAdmin())return;
  status.textContent='Завантаження...';
  if(CFG.surveyUrl){
    // Google Apps Script віддає анкети лише з правильним ключем адміністратора.
    const key=$('#admin-key').value.trim();
    postForm(CFG.surveyUrl,new URLSearchParams({action:'list',key}).toString(),(ok,message,answer)=>{
      if(ok){adminKey.set(key);showAnswers(answer.answers||[])}
      else{status.textContent=message||'Не вдалося отримати анкети.';$('#admin-table').innerHTML=''}
    });
  }else{
    // Без Google Таблиці пробуємо PHP: json.php з ЛР8 віддає анкети з папки survey.
    const request=new XMLHttpRequest();
    request.open('GET','json.php',true);
    request.onreadystatechange=function(){
      if(request.readyState!==4)return;
      try{showAnswers(JSON.parse(request.responseText))}
      catch{status.textContent='Сховище анкет ще не підключене: на цьому хостингу немає PHP, а в config.js не вказано адресу Google Таблиці (див. README).'}
    };
    request.send();
  }
}

function renderAuth(){
  const u=curUser();if(!$('#auth'))return;
  $('#auth').innerHTML=u?`${isAdmin()?'<a class="btn btn-ghost btn-sm" href="index.html#admin">Адмін</a>':''}<a class="who hv" href="survey.html" aria-label="Мій профіль">${av(u.nick,30)}<span>${esc(u.nick)}</span></a><button class="btn btn-ghost btn-sm" type="button" data-act="logout">Вийти</button>`:'<a class="btn btn-ghost btn-sm" href="#login">Вхід</a><a class="btn btn-sm" href="#register">Реєстрація</a>';
}
function route(){
  const h=decodeURIComponent((location.hash||'').slice(1))||window.DEFAULT_PAGE||'home',[top,...rest]=h.split('-'),slug=rest.join('-');
  if(top!=='survey')editing=confirmDel=false;
  const routes={home,players:playersPage,matches:matchesPage,maps:mapsPage,survey:surveyPage,community:communityPage,table:tablePage,bonus:bonusPage,game:window.gamePage,admin:adminPage,register:()=>curUser()?(location.href='survey.html',''):registerPage(),login:()=>curUser()?(location.href='survey.html',''):loginPage()};
  const html=routes[h]?routes[h]():top==='player'&&PBY[slug]?playerPage(PBY[slug]):top==='map'&&MAPBY[slug]?mapPage(MAPBY[slug]):`<section class="wrap authgrid" style="grid-template-columns:1fr"><div class="reveal"><h1>Сторінку не знайдено</h1><p class="lead" style="margin:1rem 0">Такої адреси немає на сайті.</p><a class="btn" href="index.html">На головну</a></div></section>`;
  if(!html&&curUser())return;
  const app=$('#app'),pr=$('#prog');
  app.innerHTML=html;app.classList.remove('pg');void app.offsetWidth;app.classList.add('pg');
  if(pr){pr.classList.remove('go');void pr.offsetWidth;pr.classList.add('go')}
  $('#site').classList.remove('open');$('#burger')?.setAttribute('aria-expanded','false');
  renderAuth();
  $$('#app .reveal').forEach((el,i)=>el.style.setProperty('--i',Math.min(i,14)));
  if(!RM&&(!window.LAB_MODE||window.LAB_MODE>=4))$$('[data-count]').forEach(el=>{const end=+el.dataset.count,dec=+el.dataset.dec||0,t0=performance.now();(function step(t){const k=Math.min(1,(t-t0)/1e3);el.textContent=(end*(1-Math.pow(1-k,3))).toFixed(dec);if(k<1)requestAnimationFrame(step)})(t0)});
  if(h==='players')updPlayers();
  if(h==='admin'&&isAdmin()&&(!CFG.surveyUrl||adminKey.get()))loadAnswers();
  if(window.LAB_MODE===1)$$('#app a').forEach(a=>{a.removeAttribute('href');a.style.cursor='default'});
  if(window.LAB_MODE<5)$$('a[href="survey.html"]').forEach(a=>a.remove());
  if(lastTop!==h)scrollTo(0,0);
  lastTop=h;
}

const tipPos=e=>{const t=e.target.closest?.('[data-tip]');if(!t||t.dataset.tipFixed)return;t.dataset.tipPos=t.getBoundingClientRect().left+230>innerWidth?'end':'start';t.dataset.tipFixed=1};
document.addEventListener('mouseover',tipPos,true);
document.addEventListener('focusin',tipPos);
document.addEventListener('click',e=>{
  const b=e.target.closest('button,[data-act]');if(!b)return;
  if(b.id==='burger')return b.setAttribute('aria-expanded',String($('#site').classList.toggle('open')));
  if(b.dataset.role)return pf.role=b.dataset.role,updPlayers();
  if(b.dataset.mf)return mf=b.dataset.mf,$$('#mchips .chip').forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.mf===mf))),$('#mlistc').innerHTML=matchesHtml(false);
  const act=b.dataset.act;
  if(act==='logout'){store.del('cs2.session');toast('Ви вийшли з профілю');location.hash==='#survey'?route():renderAuth()}
  else if(act==='edit'){editing=true;route()}
  else if(act==='cancel'){editing=false;route()}
  else if(act==='del'){if(!confirmDel)return confirmDel=true,route();const u=users(),c=curUser();if(c){u[c.email].survey=null;store.set('cs2.users',u)}confirmDel=editing=false;toast('Анкету видалено');route()}
});
document.addEventListener('input',e=>e.target.id==='pq'&&(pf.q=e.target.value,updPlayers()));
document.addEventListener('change',e=>e.target.id==='psort'&&(pf.sort=e.target.value,updPlayers()));

// Хостинг без PHP (GitHub Pages) віддає не результат, а сам код PHP-файлу.
const isPhpSource=t=>t.trim().startsWith('<?php');

// ЛР7: завантажуємо текстовий файл із жартами і показуємо випадковий.
let jokes=[];
function showJoke(){
  const output=$('#joke-output');
  if(jokes.length){output.textContent=jokes[Math.floor(Math.random()*jokes.length)];return}
  output.textContent='Завантаження...';
  const request=new XMLHttpRequest();
  request.open('GET','jokes.txt',true);
  request.onreadystatechange=function(){
    if(request.readyState!==4)return;
    if(request.status===200){
      jokes=request.responseText.split('\n').map(line=>line.trim()).filter(line=>line!=='');
      showJoke();
    }else output.textContent='Не вдалося завантажити жарти (код '+request.status+').';
  };
  request.send();
}

// ЛР7, бонус: динамічна таблиця через jQuery.
// У цьому файлі «$» уже зайнятий власною функцією пошуку, тому для jQuery пишемо повне ім'я jQuery(...).
let people=[];
function drawPeople(){
  const columns=[];
  people.forEach(person=>Object.keys(person).forEach(key=>{if(!columns.includes(key))columns.push(key)}));
  const table=jQuery('<table class="tbl">'),head=jQuery('<tr>'),body=jQuery('<tbody>');
  columns.forEach(key=>head.append(jQuery('<th>').text(key)));
  people.forEach(person=>{
    const row=jQuery('<tr>');
    columns.forEach(key=>{
      const value=person[key];
      row.append(jQuery('<td>').text(value===undefined||value===null?'—':typeof value==='object'?JSON.stringify(value):value));
    });
    body.append(row);
  });
  table.append(jQuery('<thead>').append(head),body);
  jQuery('#jq-table').empty().append(jQuery('<div class="tbl-wrap">').append(table));
}
function showPeople(data){
  // У файлі може бути одразу масив або об'єкт, у якому лежить масив.
  people=Array.isArray(data)?data:(Object.values(data||{}).find(Array.isArray)||[]);
  jQuery('#jq-status').text('Оновлено о '+new Date().toLocaleTimeString('uk-UA')+'. Записів: '+people.length+'.');
  drawPeople();
}
function loadPeople(){
  if(!window.jQuery){$('#jq-status').textContent='Бібліотека jQuery не завантажилась.';return}
  jQuery('#jq-status').text('Завантаження...');
  // Сервер lab.vntu.org з методички не працює, тому дані лежать у власному файлі data/lab7.json.
  // cache:false змушує браузер щоразу брати свіжий файл, а не збережену копію.
  jQuery.ajax({url:'data/lab7.json',dataType:'json',cache:false}).done(showPeople).fail(function(){
    jQuery('#jq-status').text('Не вдалося завантажити файл data/lab7.json. Перевір інтернет і спробуй ще раз.');
  });
}

// ЛР8: основну роботу виконує lab8.php. GitHub Pages не запускає PHP, тому там
// ті самі два джерела читає JavaScript і так само зводить людей в один масив.
const LAB8_SOURCES=[['REST API','https://jsonplaceholder.typicode.com/users'],['Власний файл','data/lab8.json']];
function getJson(url,callback){
  const request=new XMLHttpRequest();
  request.open('GET',url,true);
  request.onreadystatechange=function(){
    if(request.readyState!==4)return;
    let data=null;
    if(request.status===200)try{data=JSON.parse(request.responseText)}catch{}
    callback(data);
  };
  request.send();
}
function loadLab8WithoutPhp(output){
  const results=[];let left=LAB8_SOURCES.length;
  LAB8_SOURCES.forEach(([title,url],index)=>getJson(url,data=>{
    results[index]=data;
    if(--left>0)return;
    const all=[],errors=[];
    LAB8_SOURCES.forEach(([source],i)=>{
      if(!results[i]){errors.push(`<p class="muted">Не вдалося отримати дані: ${source}.</p>`);return}
      // API віддає один масив людей, а у файлі їх кілька (coaches, analysts).
      const groups=Array.isArray(results[i])?[results[i]]:Object.values(results[i]);
      groups.flat().forEach(p=>all.push([p.name,p.company?.name||p.affiliation||'—',p.address?.city||p.city||'—',p.email||'—',source]));
    });
    output.innerHTML=`${errors.join('')}<p class="muted">Знайдено записів: ${all.length}. На GitHub Pages немає PHP, тому таблицю зібрав JavaScript; на сервері з PHP це робить lab8.php.</p>
      <div class="tbl-wrap" style="margin-top:.8rem"><table class="tbl"><thead><tr><th>#</th><th>Ім’я</th><th>Команда / компанія</th><th>Місто</th><th>Email</th><th>Джерело</th></tr></thead><tbody>${all.map((row,i)=>`<tr><td>${i+1}</td>${row.map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }));
}
function loadLab8(){
  const output=$('#api-output');
  output.textContent='Завантаження даних...';
  const request=new XMLHttpRequest();
  request.open('GET','lab8.php?part=table',true);
  request.onreadystatechange=function(){
    if(request.readyState!==4)return;
    if(request.status===200&&!isPhpSource(request.responseText))output.innerHTML=request.responseText;
    else loadLab8WithoutPhp(output);
  };
  request.send();
}

document.addEventListener('click',e=>{
  if(e.target.closest('#get-joke'))showJoke();
  if(e.target.closest('#jq-load'))loadPeople();
  const sortButton=e.target.closest('[data-sort]');
  if(sortButton){
    const key=sortButton.dataset.sort;
    if(!people.length){$('#jq-status').textContent='Спочатку завантаж таблицю.';return}
    people.sort((a,b)=>String(a[key]??'').localeCompare(String(b[key]??''),'uk'));
    drawPeople();
  }
  if(e.target.closest('#load-api'))loadLab8();
});

document.addEventListener('submit',async e=>{
  e.preventDefault();
  const id=e.target.id,err=m=>($('#ferr').textContent=m);
  if(id==='server-survey'){
    const result=$('#server-survey-result');
    result.textContent='Надсилання...';
    const data=Object.fromEntries(new FormData(e.target));
    data.source='Спільнота';
    sendSurvey(data,(ok,message)=>{
      result.textContent=ok?(message||'Дякуємо! Анкету збережено.'):message;
      if(ok)e.target.reset();
    });
    return;
  }
  if(id==='f-admin'){loadAnswers();return}
  if(id==='f-reg'){
    const nick=$('#r-nick').value.trim(),mail=$('#r-mail').value.trim().toLowerCase(),pw=$('#r-pw').value;
    if(!/^[A-Za-z0-9_]{3,16}$/.test(nick))return err('Нік має містити 3–16 символів: латиниця, цифри або підкреслення.');
    if(!/^[a-z0-9._%+-]+@gmail\.com$/.test(mail))return err('Введіть адресу Gmail у форматі name@gmail.com.');
    if(pw.length<6)return err('Пароль має містити щонайменше 6 символів.');
    if(pw!==$('#r-pw2').value)return err('Паролі не збігаються.');
    const u=users();if(u[mail])return err('Профіль із цією адресою вже існує. Спробуйте увійти.');
    u[mail]={nick,email:mail,pass:await hashPw(pw),created:Date.now(),survey:null};
    store.set('cs2.users',u);store.set('cs2.session',mail);toast('Профіль створено. Заповніть анкету.');
    location.hash==='#survey'?route():location.href='survey.html';
  }else if(id==='f-login'){
    const mail=$('#l-mail').value.trim().toLowerCase(),pw=$('#l-pw').value,u=users()[mail];
    if(!mail||!pw)return err('Введіть Gmail і пароль.');
    if(!u||u.pass!==await hashPw(pw))return err('Невірний Gmail або пароль.');
    store.set('cs2.session',mail);toast(`Вітаємо, ${u.nick}!`);
    location.hash==='#survey'?route():location.href='survey.html';
  }else if(id==='f-survey'){
    const fd=new FormData(e.target),v=k=>fd.get(k);
    if(!['mode','map','role','goal'].every(v))return err('Відповідьте на всі чотири питання.');
    const us=users(),c=curUser();if(!c)return;
    us[c.email].survey={mode:v('mode'),map:v('map'),role:v('role'),goal:v('goal'),at:Date.now()};
    store.set('cs2.users',us);editing=false;toast('Анкету збережено');route();scrollTo(0,0);
    // Копія анкети йде в спільне сховище, щоб її побачив адміністратор.
    const mode=MODES.find(x=>x.id===v('mode')),goal=GOALS.find(x=>x.id===v('goal'));
    sendSurvey({name:c.nick,email:c.email,mode:mode?mode.n:v('mode'),map:MAPBY[v('map')]?.name||v('map'),role:v('role'),goal:goal?goal.n:v('goal'),source:'Анкета гравця'},
      ok=>toast(ok?'Анкету збережено і надіслано адміністратору':'Анкету збережено в браузері, але не надіслано на сервер'));
  }
});
addEventListener('hashchange',route);

const b=$('#burger'),fi=$('#fi');
if(b)b.innerHTML=ico('menu',22);
if(fi)fi.innerHTML=(window.LAB_MODE||5)===1?'':[['players.html','Гравці','users'],['matches.html','Матчі','flag'],['maps.html','Карти','map']].map(([h,l,i])=>`<a href="${h}" aria-label="${l}" data-tip="${l}" data-tip-pos="end">${ico(i,20)}</a>`).join('');
route();
})();
