import {moveRange,manhattan} from './pathfinding.js';
import {tileAt} from './terrain.js';
import {forecast,applyHit} from './combat-forecast.js';
// Distinct AI brains: flank / push-to-sea / snipe / charge / burn / guard / boss.
export function chooseTarget(e,heroes,map){
 const alive=heroes.filter(h=>h.hp>0); if(!alive.length)return null;
 if(e.ai==='push'){ // prefer hero nearest sea / lowest def
   return alive.slice().sort((a,b)=>(a.def-b.def)||manhattan(e,a)-manhattan(e,b))[0]; }
 if(e.ai==='snipe'||e.ai==='burn') return alive.slice().sort((a,b)=>a.hp-b.hp)[0];
 if(e.ai==='boss') return alive.slice().sort((a,b)=>(b.atk-a.atk))[0];
 return alive.slice().sort((a,b)=>manhattan(e,a)-manhattan(e,b))[0];
}
export function enemyAct(state,e){
 if(e.hp<=0||e.status.stun){ if(e.status.stun)state.log.push(`✦ ${e.name} is STUNNED — skips`); return; }
 const heroes=state.units.filter(u=>u.side==='hero');
 const target=chooseTarget(e,heroes,state.map); if(!target)return;
 if(manhattan(e,target)>e.rng){
   const {dist}=moveRange(state.map,e,state.units); let best={x:e.x,y:e.y},bs=1e9;
   for(const k of dist.keys()){const [x,y]=k.split(',').map(Number);
     const d=Math.abs(x-target.x)+Math.abs(y-target.y);
     const coverBonus=tileAt(state.map,x,y).def*(e.ai==='guard'?3:1);
     const score=d*10-coverBonus; if(score<bs){bs=score;best={x,y};}}
   e.x=best.x;e.y=best.y; state.log.push(`${e.name} advances to (${e.x},${e.y})`);
 }
 if(manhattan(e,target)<=e.rng){
   const skill=e.ai==='burn'?{n:'Cinder Bomb',dmg:e.atk,push:1,status:'burn'}
     :e.ai==='push'?{n:'Hook Shove',dmg:e.atk-1,push:2}
     :e.ai==='boss'?{n:'Decouple Strike',dmg:e.atk,push:2}:null;
   applyHit(state,e,target,forecast(state.map,e,target,skill,state.units),skill);
 } else state.log.push(`${e.name} holds — ${target.name} out of range`);
}
export function threatTiles(state){
 const set=new Set();
 for(const e of state.units.filter(u=>u.side==='enemy'&&u.hp>0)){
   const {dist}=moveRange(state.map,e,state.units);
   for(const k of dist.keys()){const [x,y]=k.split(',').map(Number);
     for(let dy=-e.rng;dy<=e.rng;dy++)for(let dx=-e.rng;dx<=e.rng;dx++)
       if(Math.abs(dx)+Math.abs(dy)<=e.rng)set.add((x+dx)+','+(y+dy));}}
 return set;
}
