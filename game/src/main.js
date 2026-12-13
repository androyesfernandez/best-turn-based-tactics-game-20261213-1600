import {HEROES,ENEMIES,MISSIONS,makeUnit} from './data-roster.js';
import {MAPS,W,H,TILE,OX,OY,charAt} from './terrain.js';
import {moveRange,pathTo,manhattan} from './pathfinding.js';
import {forecast,applyHit} from './combat-forecast.js';
import {enemyAct,threatTiles} from './enemy-ai.js';
import {tickStatus} from './turn-order.js';
import {depotState,victoryLedger} from './campaign-depot.js';
import {drawBoard,drawOverlays,drawUnit,drawFloaters} from './render-board.js';
import {drawTop,drawRight,drawBottom,drawDepot,drawVictory,drawHelp,drawTitle} from './render-hud.js';
import {stageShot} from './shots-staging.js';

const cv=document.getElementById('game'),c=cv.getContext('2d');
const params=new URLSearchParams(location.search);
const shot=Number(params.get('shot')||0);
let audio=null,muted=false;
function beep(f=440,d=.09,type='square',v=.05){ if(muted)return;
 try{ audio=audio||new (window.AudioContext||window.webkitAudioContext)();
  const o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(v,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);
  o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+d);}catch(e){} }
const sfx={select:()=>beep(660,.06),move:()=>beep(330,.08,'triangle'),hit:()=>{beep(160,.14,'sawtooth',.08);beep(90,.2,'square',.06);},
 ko:()=>{beep(880,.12);setTimeout(()=>beep(440,.2),110);},turn:()=>beep(523,.1,'triangle')};

const state={screen:shot?'battle':'title',mission:0,missionName:MISSIONS[0].n,map:MAPS[0],units:[],
 selected:null,target:null,skillIdx:0,forecast:null,moveTiles:[],atkTiles:[],aoeTiles:[],path:[],pushArrows:[],
 floaters:[],log:[],turn:1,maxTurns:12,kills:0,goal:8,hull:60,boiler:7,morale:84,credits:640,gems:18,scrap:72,
 phase:'player',cursor:{x:4,y:5},showThreat:false,threat:new Set(),sinkWarn:false,decouple:null,
 objective:'Hold the causeway — push raiders into the ash sea!',seed:params.get('seed')||'1',help:false,activeUid:null};
try{const save=JSON.parse(localStorage.getItem('emberline-save')||'null');
 if(save&&!shot){state.mission=Math.min(2,save.mission||0);state.credits=save.credits??640;}}catch(e){}

function setupMission(m){
 state.mission=m;state.map=MAPS[m];state.missionName=MISSIONS[m].n;state.goal=MISSIONS[m].goal;
 state.maxTurns=MISSIONS[m].turns;state.hull=MISSIONS[m].hull;state.turn=1;state.kills=0;state.phase='player';
 state.sinkWarn=false;state.decouple=null;state.floaters=[];state.objective=MISSIONS[m].desc;
 const hp=[[4,5],[5,5],[4,6],[6,2],[3,7],[7,6]];
 state.units=hp.map(([x,y],i)=>makeUnit(HEROES[i],x,y,'hero',i));
 const foeSets=[[[0,8,6],[1,9,4],[2,11,2],[4,9,3],[5,4,2],[6,6,3],[0,8,4],[1,10,5]],
  [[0,8,6],[1,9,4],[3,10,5],[4,9,3],[2,11,2],[5,4,2],[6,6,3],[0,9,5],[7,10,4]],
  [[0,8,6],[1,9,4],[2,11,2],[3,10,5],[4,9,3],[5,4,2],[6,6,3],[7,10,4],[0,9,5],[1,11,5]]];
 foeSets[m].forEach(([ei,x,y],i)=>state.units.push(makeUnit(ENEMIES[ei],x,y,'enemy',i)));
 state.log=[`Mission ${MISSIONS[m].n} — defeat ${state.goal} raiders in ${state.maxTurns} turns`,
  'Blue = move · red = attack · PUSH enemies into the ash sea = KO',
  '⚠ TRAIN ADVANCE: rear column sinks every other round'];
 select(state.units[0]);state.screen='battle';
 localStorage.setItem('emberline-save',JSON.stringify({mission:m,credits:state.credits}));
}
function skill(){return state.selected?state.selected.skills[state.skillIdx]:null;}
function refreshOverlays(){
 const u=state.selected;state.moveTiles=[];state.atkTiles=[];state.forecast=null;
 if(!u||u.side!=='hero'||state.phase!=='player')return;
 const {dist,prev}=moveRange(state.map,u,state.units);state._prev=prev;
 if(!u.moved)for(const k of dist.keys()){const[x,y]=k.split(',').map(Number);if(x!==u.x||y!==u.y)state.moveTiles.push({x,y});}
 const rng=skill()?skill().rng:u.rng;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.abs(x-u.x)+Math.abs(y-u.y);if(d>=1&&d<=Math.max(1,rng))state.atkTiles.push({x,y});}
 if(state.target&&state.target.hp>0){
  state.forecast=forecast(state.map,u,state.target,skill(),state.units);
  const f=state.forecast;
  if(!shot)state.pushArrows=f.push>0?[{x:state.target.x,y:state.target.y,tx:f.px,ty:f.py}]:[];
 }
 if(state.showThreat)state.threat=threatTiles(state);
}
function select(u){state.selected=u;state.target=null;state.skillIdx=0;state.path=[];state.aoeTiles=[];
 if(!shot)state.pushArrows=[];state.activeUid=u?u.uid:null;state.cursor=u?{x:u.x,y:u.y}:state.cursor;refreshOverlays();sfx.select();}
function checkEnd(){
 if(state.kills>=state.goal||state.units.every(u=>u.side!=='enemy'||u.hp<=0)){
  state.ledger=victoryLedger(state);state.screen='victory';state.credits+=300;sfx.ko();return true;}
 if(state.hull<=0||state.turn>state.maxTurns||state.units.every(u=>u.side!=='hero'||u.hp<=0)){
  state.screen='defeat';return true;}
 return false;
}
function confirmAttack(){
 const u=state.selected,t=state.target,s=skill();if(!u||!t||!state.forecast)return;
 if(s&&(u.mpNow<s.mp||u.cds[state.skillIdx]>0)){state.log.push(`✗ ${s.n} not ready (MP/CD)`);return;}
 if(s){u.mpNow-=s.mp;u.cds[state.skillIdx]=s.cd;
  if(s.heal&&t.side==='hero'){t.hp=Math.min(t.maxhp,t.hp+s.heal);state.log.push(`✚ ${u.name} ${s.n} heals ${t.name} +${s.heal}`);}
  else if(s.shield){u.shield+=s.shield;state.log.push(`⛨ ${u.name} ${s.n} shield +${s.shield}`);}
  else{ // AoE splash around target
   applyHit(state,u,t,state.forecast,s);
   if(s.aoe)for(const e of state.units.filter(e=>e.side==='enemy'&&e.hp>0&&e!==t&&manhattan(e,t)<=1)){
     e.hp-=Math.ceil(s.dmg/2);state.floaters.push({x:e.x,y:e.y,txt:'-'+Math.ceil(s.dmg/2),col:'#ff8c42',t:0});
     if(e.hp<=0){e.hp=0;state.kills++;state.log.push(`☠ AoE defeats ${e.name} (${state.kills}/${state.goal})`);}}
   if(s.n==='DECOUPLE!'){state.decouple={x:Math.max(0,t.x-1),y:Math.max(0,t.y-1),w:3,h:3};
     state.log.push('✂ DECOUPLE! Enemy car cut loose — it sinks next round');}
  }
 } else applyHit(state,u,t,state.forecast,null);
 state.boiler=Math.min(10,state.boiler+1);u.acted=true;sfx.hit();
 if(t.hp<=0)sfx.ko();
 state.target=null;state.forecast=null;state.pushArrows=[];state.aoeTiles=[];
 if(!checkEnd())refreshOverlays();
}
function endTurn(){
 if(state.phase!=='player'||state.screen!=='battle')return;
 state.phase='enemy';state.target=null;state.forecast=null;sfx.turn();
 state.log.push('☠ ENEMY PHASE — raiders act on telegraphed intents');
 const foes=state.units.filter(u=>u.side==='enemy'&&u.hp>0);
 foes.forEach((e,i)=>setTimeout(()=>{enemyAct(state,e);sfx.hit();
  if(i===foes.length-1)setTimeout(newRound,450);},350*(i+1)));
 if(!foes.length)newRound();
}
function newRound(){
 state.turn++;state.phase='player';
 // Train Advance: sink rear column every other round
 state.sinkWarn=(state.turn%2===0);
 if(state.turn%2===1&&state.turn>1){
  for(const u of state.units)if(u.hp>0&&u.x===0){u.hp=0;state.log.push(`🌊 ${u.name} sank with the rear car!`);if(u.side==='enemy')state.kills++;}
  state.hull-=4;state.log.push('🚂 TRAIN ADVANCE — rear car sinks, Hull −4');
 }
 if(state.decouple){for(const u of state.units)if(u.side==='enemy'&&u.hp>0&&u.x>=state.decouple.x&&u.x<state.decouple.x+state.decouple.w&&u.y>=state.decouple.y&&u.y<state.decouple.y+state.decouple.h){u.hp=0;state.kills++;state.log.push(`✂ Decoupled car sinks — ${u.name} KO (${state.kills}/${state.goal})`);}state.decouple=null;}
 for(const u of state.units){tickStatus(u,state.log);u.acted=false;u.moved=false;
  if(charAt(state.map,u.x,u.y)==='V'&&u.hp>0){u.hp-=4;state.log.push(`♨ Boiler vent burns ${u.name} −4`);}}
 state.boiler=Math.min(10,state.boiler+1);
 state.log.push(`— Turn ${state.turn}/${state.maxTurns} · Boiler ${state.boiler}/10 · Hull ${state.hull}/60 —`);
 if(!checkEnd()){const h=state.units.find(u=>u.side==='hero'&&u.hp>0);if(h)select(h);}
}
function clickTile(x,y){
 if(state.screen==='title'){setupMission(state.mission);return;}
 if(state.screen==='depot'){setupMission(Math.min(2,state.mission+1));return;}
 if(state.screen==='victory'){state.depot=depotState();state.screen='depot';return;}
 if(state.screen==='defeat'){setupMission(state.mission);return;}
 if(state.phase!=='player')return;
 const u=state.units.find(u=>u.hp>0&&u.x===x&&u.y===y);
 if(u&&u.side==='hero'){select(u);return;}
 const sel=state.selected;if(!sel)return;
 if(u&&u.side==='enemy'){
  if(state.target===u){confirmAttack();return;}
  state.target=u;const s=skill();
  state.aoeTiles=s&&s.aoe?[{x,y},{x:x-1,y},{x:x+1,y},{x,y:y-1},{x,y:y+1}].filter(t=>t.x>=0&&t.y>=0&&t.x<W&&t.y<H):[];
  refreshOverlays();sfx.select();return;
 }
 if(!sel.moved&&state.moveTiles.some(t=>t.x===x&&t.y===y)){
  state.path=pathTo(state._prev,sel.x,sel.y,x,y);sel.x=x;sel.y=y;sel.moved=true;
  state.log.push(`${sel.name} moves to (${x},${y}) — ${state.path.length} steps`);sfx.move();refreshOverlays();
 }
}
// Hover preview: path pips follow the mouse over move tiles; hovering an
// enemy in range previews its forecast without committing a target.
cv.addEventListener('mousemove',e=>{if(shot||state.screen!=='battle'||state.phase!=='player')return;
 const r=cv.getBoundingClientRect();
 const mx=(e.clientX-r.left)*1280/r.width,my=(e.clientY-r.top)*720/r.height;
 const x=Math.floor((mx-OX)/TILE),y=Math.floor((my-OY)/TILE);
 if(x<0||y<0||x>=W||y>=H)return;
 state.cursor={x,y};
 const sel=state.selected;if(!sel)return;
 const foe=state.units.find(u=>u.hp>0&&u.side==='enemy'&&u.x===x&&u.y===y);
 if(foe&&state.target!==foe){state.target=foe;refreshOverlays();}
 else if(!sel.moved&&state.moveTiles.some(t=>t.x===x&&t.y===y))
  state.path=pathTo(state._prev,sel.x,sel.y,x,y);
});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();
 const mx=(e.clientX-r.left)*1280/r.width,my=(e.clientY-r.top)*720/r.height;
 if(state.screen!=='battle'){clickTile(0,0);return;}
 const x=Math.floor((mx-OX)/TILE),y=Math.floor((my-OY)/TILE);
 if(x>=0&&y>=0&&x<W&&y<H)clickTile(x,y);
 else if(my>650&&state.selected){const i=Math.floor((mx-28)/196);if(i>=0&&i<4){state.skillIdx=i;refreshOverlays();}}
});
window.addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();
 if(k==='h'){state.help=!state.help;return;}
 if(k==='m'){muted=!muted;return;}
 if(state.screen==='title'&&(k==='enter'||k===' ')){setupMission(state.mission);return;}
 if(state.screen==='depot'&&k==='enter'){setupMission(Math.min(2,state.mission+1));return;}
 if(state.screen==='victory'&&k==='enter'){state.depot=depotState();state.screen='depot';return;}
 if(state.screen==='victory'&&k==='r'){setupMission(state.mission);return;}
 if(state.screen!=='battle')return;
 if(k==='escape'){state.help=false;state.target=null;state.forecast=null;refreshOverlays();}
 else if(k===' '){e.preventDefault();endTurn();}
 else if(k==='tab'){e.preventDefault();const hs=state.units.filter(u=>u.side==='hero'&&u.hp>0&&!u.acted);
   const i=hs.indexOf(state.selected);if(hs.length)select(hs[(i+1)%hs.length]);}
 else if(['1','2','3','4'].includes(k)){state.skillIdx=Number(k)-1;refreshOverlays();sfx.select();}
 else if(k==='t'){state.showThreat=!state.showThreat;refreshOverlays();}
 else if(k==='enter'){if(state.target)confirmAttack();else clickTile(state.cursor.x,state.cursor.y);}
 else{const d={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]}[k];
  if(d){e.preventDefault();state.cursor.x=Math.max(0,Math.min(W-1,state.cursor.x+d[0]));
   state.cursor.y=Math.max(0,Math.min(H-1,state.cursor.y+d[1]));}}
});
if(shot){state.map=MAPS[0];stageShot(state,shot);refreshOverlays();
 if(shot===2){const keep=state.aoeTiles;refreshOverlays();state.aoeTiles=keep.length?keep:state.aoeTiles;}
 // restore staged AoE/push (refreshOverlays must not wipe the cover frame)
 if(shot===1)state.pushArrows=[{x:8,y:6,tx:9,ty:6},{x:9,y:6,tx:10,ty:6}];
 if(shot===2){state.aoeTiles=[{x:9,y:4},{x:8,y:4},{x:10,y:4},{x:9,y:3},{x:9,y:5}];
  state.pushArrows=[{x:9,y:4,tx:10,ty:4},{x:9,y:3,tx:10,ty:3},{x:10,y:5,tx:11,ty:5},{x:8,y:6,tx:10,ty:6}];}
}
function frame(t){
 c.clearRect(0,0,1280,720);
 if(state.screen==='title')drawTitle(c);
 else if(state.screen==='depot')drawDepot(c,state);
 else{
  drawTop(c,state);drawBoard(c,state,shot?400:t);drawOverlays(c,state);
  for(const u of state.units)drawUnit(c,u,state,t);
  drawFloaters(c,state);drawRight(c,state);drawBottom(c,state);
  if(state.screen==='victory')drawVictory(c,state);
  if(state.screen==='defeat'){c.fillStyle='rgba(20,0,0,.78)';c.fillRect(0,0,1280,720);
   c.fillStyle='#ff5d5d';c.font='bold 54px system-ui';c.textAlign='center';
   c.fillText('☠ THE EMBERLINE SINKS',640,320);c.fillStyle='#fff';c.font='bold 22px system-ui';
   c.fillText(`Turn ${state.turn} · Raiders ${state.kills}/${state.goal} · Hull ${state.hull} — click to retry`,640,380);}
 }
 if(state.help)drawHelp(c);
 if(!shot)for(const f of state.floaters)f.t+=.4;
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.__emberline=state; // headless play-test hook
