import {tileAt,charAt} from './terrain.js';
// Deterministic forecast: hit/dmg/crit/counter + push destination resolution.
export function forecast(map,att,def,skill,units){
 const ta=tileAt(map,att.x,att.y), td=tileAt(map,def.x,def.y);
 const heightBonus=Math.max(0,(ta.h-td.h))*2, cover=td.def;
 const base=skill?skill.dmg:att.atk;
 const dmg=Math.max(1,base+heightBonus-def.def-cover);
 const hit=Math.min(98,Math.max(55,88+(att.spd-def.spd)*2-cover*4+heightBonus*2));
 const crit=Math.min(45,10+Math.max(0,att.spd-def.spd)*2+(ta.h>td.h?8:0));
 const push=skill?skill.push:(att.rng===1?1:0);
 const dx=Math.sign(def.x-att.x),dy=Math.sign(def.y-att.y);
 let px=def.x,py=def.y,pushNote='PUSH '+push+' → holds',seaKO=false,collide=false;
 for(let i=0;i<push;i++){ const nx=px+dx,ny=py+dy;
   if(units.some(u=>u.hp>0&&u!==def&&u.x===nx&&u.y===ny)){collide=true;pushNote=`PUSH ${push} → COLLISION +4`;break;}
   px=nx;py=ny;
   if(charAt(map,px,py)==='~'){seaKO=true;pushNote=`PUSH ${push} → SEA = KO ☠`;break;}
   pushNote=`PUSH ${push} → (${px},${py}) ${tileAt(map,px,py).n}`;
 }
 const counter=(def.rng>=Math.abs(att.x-def.x)+Math.abs(att.y-def.y)&&!seaKO)?Math.max(0,def.atk-att.def-ta.def):0;
 const lethal=seaKO||dmg+(collide?4:0)>=def.hp+ (def.shield||0);
 return {dmg,hit,crit,counter,push,pushNote,seaKO,collide,px,py,heightBonus,cover,lethal,skillName:skill?skill.n:'Basic Strike'};
}
export function applyHit(state,att,def,fc,skill){
 const log=state.log; let dmg=fc.dmg;
 if(def.shield>0){const ab=Math.min(def.shield,dmg);def.shield-=ab;dmg-=ab;log.push(`⛨ ${def.name} shield absorbs ${ab}`);}
 def.hp-=dmg; state.floaters.push({x:def.x,y:def.y,txt:'-'+fc.dmg,col:'#ffd23e',t:0});
 if(skill&&skill.status){def.status[skill.status]=2;log.push(`${def.name} ${skill.status.toUpperCase()} 2 turns`);}
 if(fc.collide){def.hp-=4;state.floaters.push({x:def.x,y:def.y-0.5,txt:'CRASH -4',col:'#ff8c42',t:0});}
 if(fc.seaKO){def.hp=0;log.push(`☠ ${def.name} pushed into the ASH SEA — KO!`);}
 else if(fc.push>0){def.x=fc.px;def.y=fc.py;}
 if(def.hp<=0){def.hp=0;state.kills++;log.push(`☠ ${att.name} defeats ${def.name} (${state.kills}/${state.goal})`);}
 else log.push(`${att.name} ${fc.skillName} → ${def.name} −${fc.dmg} HP (${def.hp}/${def.maxhp})`);
 if(fc.counter>0&&def.hp>0){att.hp-=fc.counter;state.floaters.push({x:att.x,y:att.y,txt:'-'+fc.counter,col:'#ff5d5d',t:0});log.push(`↩ ${def.name} counters −${fc.counter}`);}
}
