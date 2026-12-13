import {initiative,statusLabel} from './turn-order.js';
import {tileAt} from './terrain.js';
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
function panel(c,x,y,w,h,fill='#14202e'){c.fillStyle=fill;rr(c,x,y,w,h,10);c.fill();c.strokeStyle='#3d5a75';c.lineWidth=2;c.stroke();}
function txt(c,s,x,y,size=14,col='#eaf4ff',align='left',bold=true){c.fillStyle=col;c.font=(bold?'bold ':'')+size+'px system-ui';c.textAlign=align;c.fillText(s,x,y);}
export function portrait(c,u,x,y,s=44){
 c.fillStyle=u.dark||'#333';rr(c,x,y,s,s,8);c.fill();c.strokeStyle=u.col;c.lineWidth=3;c.stroke();
 c.fillStyle=u.col;c.beginPath();c.moveTo(x+s*.22,y+s);c.lineTo(x+s*.36,y+s*.52);c.lineTo(x+s*.64,y+s*.52);c.lineTo(x+s*.78,y+s);c.fill();
 c.fillStyle='#f2c79b';c.beginPath();c.arc(x+s/2,y+s*.38,s*.21,0,7);c.fill();
 c.fillStyle=u.col;c.fillRect(x+s*.28,y+s*.12,s*.44,s*.16);
 c.fillStyle='#fff';c.font='bold '+(s*.34)+'px system-ui';c.textAlign='center';c.fillText(u.glyph,x+s/2,y+s*.92);
}
export function drawTop(c,state){
 c.fillStyle='#0b141f';c.fillRect(0,0,1280,118);
 txt(c,'🚂 EMBERLINE',18,30,24,'#ffb340');
 txt(c,'Last Train Over the Ash Sea',18,50,13,'#9fc3e0');
 panel(c,300,8,560,48,'#1a2c3f');
 txt(c,`⚔ ${state.objective}`,580,29,17,'#fff','center');
 txt(c,`Defeat raiders ${state.kills}/${state.goal} · Hull ${state.hull}/60 · Turn ${state.turn}/${state.maxTurns} · Morale ${state.morale}`,580,50,14,'#ffd9a0','center');
 panel(c,876,8,386,48,'#1a2c3f');
 txt(c,`♨ Boiler ${state.boiler}/10   ¤ ${state.credits}   ◆ ${state.gems}   ⚙ ${state.scrap}`,1069,29,16,'#fff','center');
 // boiler pips
 for(let i=0;i<10;i++){c.fillStyle=i<state.boiler?'#ff8c2e':'#33475c';rr(c,930+i*28,38,22,10,3);c.fill();}
 // initiative ribbon
 txt(c,'TURN ORDER ▸',18,82,13,'#9fc3e0');
 const order=initiative(state.units).slice(0,14);
 order.forEach((u,i)=>{const x=112+i*82,y=62,active=state.selected===u||state.activeUid===u.uid;
  panel(c,x,y,76,50,active?'#6b4a00':u.side==='hero'?'#173a2e':'#3d1a24');
  if(active){c.strokeStyle='#ffe45e';c.lineWidth=3;rr(c,x,y,76,50,10);c.stroke();}
  portrait(c,u,x+3,y+6,38);
  txt(c,(u.boss?'VANE':u.name.split(' ')[0]).slice(0,5).toUpperCase(),x+44,y+19,10.5,'#fff','left');
  txt(c,'SPD'+u.spd,x+44,y+34,10.5,'#ffd9a0','left');
  txt(c,u.hp+'♥',x+44,y+48,10,u.hp/u.maxhp>.4?'#7dff9a':'#ff7070','left');});
}
export function drawRight(c,state){
 const x=842,w=420;panel(c,x,122,w,286);
 const sel=state.selected;
 if(state.forecast&&state.target){
  const f=state.forecast,a=sel,d=state.target;
  txt(c,'⚔ COMBAT FORECAST — click target / Enter to confirm',x+14,146,14,'#ffd23e');
  portrait(c,a,x+16,156,58);portrait(c,d,x+w-74,156,58);
  txt(c,a.name,x+16,232,14,'#bfe3ff');txt(c,d.name,x+w-16,232,14,'#ffb3b3','right');
  txt(c,`HP ${a.hp}/${a.maxhp} ATK${a.atk} DEF${a.def}`,x+16,250,13,'#cfe6ff');
  txt(c,`HP ${d.hp}/${d.maxhp} ATK${d.atk} DEF${d.def}`,x+w-16,250,13,'#ffd0d0','right');
  txt(c,'VS',x+w/2,196,26,'#fff','center');
  txt(c,f.skillName,x+w/2,222,15,'#ffe45e','center');
  const rows=[['HIT',f.hit+'%','#7dff9a'],['DMG',String(f.dmg),'#ffd23e'],['CRIT',f.crit+'%','#ff9de2'],
   ['COUNTER',f.counter?('−'+f.counter+' HP'):'none','#ff8c8c'],
   ['TERRAIN',`${tileAt(state.map,d.x,d.y).n} cover+${f.cover} height+${f.heightBonus}`,'#9fc3e0'],
   ['PUSH',f.pushNote,f.seaKO?'#ff4040':'#ffd23e']];
  rows.forEach((r,i)=>{const y=272+i*19;txt(c,r[0],x+16,y,13,'#9fc3e0');txt(c,r[1],x+w-16,y,14,r[2],'right');});
  if(f.lethal){c.fillStyle='#c4001d';rr(c,x+w/2-72,374,144,26,7);c.fill();
   txt(c,'☠ KILL — LETHAL!',x+w/2,392,16,'#fff','center');}
 } else if(sel){
  txt(c,sel.name+' — '+sel.cls,x+14,148,18,'#fff');
  portrait(c,sel,x+16,158,72);
  txt(c,`HP ${sel.hp}/${sel.maxhp}  MP ${sel.mpNow}/${sel.mp}  Lv${sel.level}`,x+100,178,15,'#7dff9a');
  txt(c,`ATK ${sel.atk} · DEF ${sel.def} · MOV ${sel.mov} · RNG ${sel.rng} · SPD ${sel.spd}`,x+100,200,14,'#cfe6ff');
  txt(c,`Tile: ${tileAt(state.map,sel.x,sel.y).n} (${sel.x},${sel.y})`,x+100,222,14,'#ffd9a0');
  txt(c,statusLabel(sel)||'No status · shield 0',x+100,244,14,'#9fc3e0');
  sel.skills.forEach((s,i)=>{const y=262+i*34;panel(c,x+14,y,w-28,30,s.ult?'#4a2400':'#1d3247');
   txt(c,`[${i+1}] ${s.n}`,x+24,y+20,14,s.ult?'#ffd23e':'#fff');
   txt(c,`MP${s.mp} CD${sel.cds[i]} RNG${s.rng} ${s.desc}`,x+w-24,y+20,13,'#9fc3e0','right');});
 } else txt(c,'Select a hero (click / Tab)',x+14,150,16,'#fff');
 // combat log 5 rows
 panel(c,x,416,w,228,'#101a26');
 txt(c,'📜 COMBAT LOG',x+14,440,15,'#ffd23e');
 state.log.slice(-7).forEach((l,i)=>txt(c,'• '+l,x+14,464+i*24,12.8,i===6?'#fff':'#b9d2e8','left',false));
 txt(c,'T threat · H help · Space end turn',x+14,632,13,'#7d9bb5');
}
export function drawBottom(c,state){
 panel(c,18,650,812,62,'#14202e');
 const sel=state.selected;
 if(sel&&sel.skills){sel.skills.forEach((s,i)=>{const x=28+i*196;
   panel(c,x,658,186,46,state.skillIdx===i?'#6b4a00':s.ult?'#4a2400':'#1d3247');
   txt(c,`[${i+1}] ${s.n}`,x+10,678,13.5,s.ult?'#ffd23e':'#fff');
   txt(c,`MP${s.mp} · RNG${s.rng} · ${s.desc}`,x+10,696,12.5,'#9fc3e0');});
 } else txt(c,'Click hero → blue move · red attack · gold push arrows · Space = end turn',28,688,15,'#cfe6ff');
 panel(c,842,650,420,62,state.phase==='enemy'?'#4a1020':'#173a2e');
 txt(c,state.phase==='enemy'?'☠ ENEMY PHASE — raiders acting…':'▶ PLAYER PHASE — Space: END TURN',1052,678,16,'#fff','center');
 txt(c,`Mission ${state.mission+1}/3 · ${state.missionName} · seed ${state.seed}`,1052,700,13,'#ffd9a0','center');
}
export function drawDepot(c,state){
 const d=state.depot;c.fillStyle='#0b141f';c.fillRect(0,0,1280,720);
 txt(c,'🏭 THE DEPOT — EMBERLINE CAMPAIGN',28,44,30,'#ffb340');
 txt(c,`¤ ${d.credits} credits    ◆ ${d.gems} embers    ⚙ ${d.scrap} scrap    Hull 52/60    Morale 84    Boiler 7/10`,28,72,17,'#fff');
 // 9 cars train strip
 d.upgrades.forEach((u,i)=>{const x=24+i*137,y=92;
  panel(c,x,y,128,118,i%2?'#2a1d14':'#1d3247');
  txt(c,'🚂',x+64,y+34,26,'#fff','center');txt(c,u.car,x+64,y+58,14,'#ffd23e','center');
  txt(c,'Lv '+u.lvl+' '+'★'.repeat(Math.min(3,u.lvl)),x+64,y+78,13,'#7dff9a','center');
  txt(c,u.price,x+64,y+100,14,'#fff','center');});
 txt(c,'UPGRADES — click a car to buy',28,240,17,'#ffd23e');
 d.upgrades.slice(0,5).forEach((u,i)=>{const y=254+i*41;panel(c,24,y,600,36,'#162635');
  txt(c,`${u.car}: ${u.n}`,36,y+24,15,'#fff');txt(c,u.price,612,y+24,15,'#ffd23e','right');});
 txt(c,'CREW — XP / LEVEL',648,240,17,'#ffd23e');
 d.heroes.forEach((h,i)=>{const y=254+i*41;panel(c,648,y,608,36,'#162635');
  c.fillStyle=h.col;c.beginPath();c.arc(672,y+19,13,0,7);c.fill();
  txt(c,`${h.name} · ${h.cls} · Lv${h.level}`,694,y+25,15,'#fff');
  c.fillStyle='#33475c';rr(c,1010,y+12,150,13,5);c.fill();c.fillStyle='#52e66a';rr(c,1010,y+12,150*h.xp/h.next,13,5);c.fill();
  txt(c,`${h.xp}/${h.next} XP`,1244,y+25,13,'#9fc3e0','right');});
 txt(c,'MISSIONS',28,516,17,'#ffd23e');
 d.missions.forEach((m,i)=>{const x=24+i*420;panel(c,x,526,404,140,i===2?'#3d1a24':'#173a2e');
  txt(c,m.n,x+16,552,16,'#fff');txt(c,'★'.repeat(m.stars)+'☆'.repeat(3-m.stars)+(m.done?'  CLEARED':'  NEXT'),x+16,578,17,'#ffd23e');
  txt(c,m.desc,x+16,602,13.5,'#cfe6ff','left',false);
  txt(c,`Goal ${m.goal} KO · ${m.turns} turns · Hull ${m.hull}`,x+16,626,14,'#ffd9a0');
  txt(c,'Reward '+m.reward,x+16,650,14,'#7dff9a');});
 txt(c,'▶ Press Enter / click NEXT MISSION to roll out',640,692,18,'#fff','center');
}
export function drawVictory(c,state){
 const v=state.ledger;c.fillStyle='rgba(4,10,16,.55)';c.fillRect(0,0,1280,720);
 panel(c,290,86,700,548,'#14263a');c.strokeStyle='#ffd23e';c.lineWidth=4;rr(c,290,86,700,548,12);c.stroke();
 txt(c,'🏆 VICTORY — THE RIVAL ENGINE FALLS',640,136,28,'#ffd23e','center');
 txt(c,'★'.repeat(v.stars)+'☆'.repeat(3-v.stars),640,182,44,'#ffd23e','center');
 const rows=[['Raiders defeated',state.kills+' / '+state.goal],['Turns used',v.turns+' / '+state.maxTurns],
  ['Hull remaining',v.hull+' / 60'],['Morale',String(state.morale)],['Boiler pressure',state.boiler+' / 10'],
  ['Loot',v.loot],['MVP',v.mvp],['FINAL SCORE',String(v.score)]];
 rows.forEach((r,i)=>{const y=226+i*42;panel(c,340,y-26,600,36,i===7?'#6b4a00':'#1d3247');
  txt(c,r[0],356,y,16,'#9fc3e0');txt(c,r[1],924,y,16,i===7?'#ffd23e':'#fff','right');});
 txt(c,'Captain Sorrel Vane decoupled into the ash sea ☠',640,576,16,'#ffb3b3','center');
 txt(c,'Enter: Depot · R: replay mission',640,608,15,'#cfe6ff','center');
}
export function drawHelp(c){
 c.fillStyle='rgba(4,10,16,.88)';c.fillRect(140,70,1000,580);panel(c,140,70,1000,580);
 txt(c,'EMBERLINE — HOW TO PLAY',640,120,28,'#ffd23e','center');
 const lines=['Click hero → blue = move range · red = attack range · numbered pips = path',
 'Click enemy → combat forecast · click again / Enter = attack. PUSH foes into the ash sea = KO!',
 'Keys 1–4 skills (4th row = ULT) · Tab next hero · Arrows/WASD cursor · Enter confirm',
 'Space end turn · T enemy threat overlay · Esc cancel · H help · M mute',
 'Each round the TRAIN ADVANCES: the flashing rear column sinks into the sea.',
 'Coal/crates = cover +DEF · Signal tower H3 = height bonus · Vents burn 4.',
 'Win: defeat the raider quota before turns run out. Hull 0 or timeout = defeat.',
 'Between missions: spend ¤ ◆ ⚙ in the Depot on your 9 cars.'];
 lines.forEach((l,i)=>txt(c,l,640,170+i*46,17,'#eaf4ff','center',false));
 txt(c,'Press H / Esc to close',640,600,16,'#ffd9a0','center');
}
export function drawTitle(c){
 const g=c.createLinearGradient(0,0,0,720);g.addColorStop(0,'#0b3d47');g.addColorStop(1,'#1a0f0a');
 c.fillStyle=g;c.fillRect(0,0,1280,720);
 txt(c,'🚂 EMBERLINE',640,240,84,'#ffb340','center');
 txt(c,'Last Train Over the Ash Sea',640,300,32,'#cfe6ff','center');
 txt(c,'Turn-based tactics · push raiders off the roofs · decouple the rival engine',640,356,19,'#ffd9a0','center');
 panel(c,490,420,300,64,'#6b4a00');txt(c,'▶  START MISSION I',640,462,24,'#fff','center');
 txt(c,'Click / Enter to start · H for help · progress saves locally',640,540,16,'#9fc3e0','center');
}
