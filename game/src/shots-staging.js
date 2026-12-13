import {HEROES,ENEMIES,makeUnit} from './data-roster.js';
import {depotState,victoryLedger} from './campaign-depot.js';
// Deterministic screenshot staging (?shot=1..4&seed=1): exact rich states, no RNG.
function cast(state,heroPos,enemySpec){
 state.units=[];
 heroPos.forEach(([x,y],i)=>state.units.push(makeUnit(HEROES[i],x,y,'hero',i)));
 enemySpec.forEach(([ei,x,y,hp],i)=>{const u=makeUnit(ENEMIES[ei],x,y,'enemy',i);if(hp)u.hp=hp;state.units.push(u);});
}
const HERO_POS=[[4,5],[5,5],[2,6],[10,0],[3,7],[7,6]];
const FOES=[[0,8,6,5],[1,9,4,14],[2,11,2,16],[3,10,5,31],[4,9,3,12],[5,4,2,18],[6,6,3,22],[7,10,4,48]];
export function stageShot(state,n){
 state.mission=2;state.missionName='III · THE RIVAL ENGINE';state.goal=12;state.maxTurns=14;
 state.objective='Defeat Captain Sorrel Vane — decouple her engine!';
 state.credits=1280;state.gems=46;state.scrap=173;state.boiler=7;state.morale=84;state.hull=42;
 if(n===3){state.screen='depot';state.depot=depotState();cast(state,HERO_POS,FOES);return;}
 cast(state,HERO_POS,FOES);
 state.screen='battle';state.phase='player';
 if(n===1){ // COVER: Rook ult forecast, sea-push KILL, overlays+path+ribbon
  state.turn=4;state.kills=7;state.selected=state.units[5];state.skillIdx=2;
  state.target=state.units[6];state.activeUid=state.selected.uid;
  state.path=[{x:6,y:6},{x:6,y:5},{x:7,y:5}];
  state.pushArrows=[{x:8,y:6,tx:9,ty:6},{x:9,y:6,tx:10,ty:6}];
  state.sinkWarn=true;state.decouple={x:9,y:3,w:4,h:3};
  state.floaters=[{x:11,y:2,txt:'-11',col:'#ffd23e',t:6},{x:4,y:2,txt:'BURN -3',col:'#ff8c42',t:2}];
  state.units[8].status={stun:1};state.units[2].shield=9;
  state.log=['Turn 4 — TRAIN ADVANCES: rear column sinks next round!',
   'JUNO ASH Ember Lance → Cinder Pyro −9 HP (12/17) ♨BURN',
   'SABLE QUILL Long Shot from Signal Tower H3 → Ash Gunner −11',
   '☠ PAX MERIDIAN pushed Sea Diver into the ASH SEA — KO! (7/12)',
   'CAPTAIN SORREL VANE telegraphs ☠ DECOUPLE on the Boiler Car',
   'ROOK HALDEN readies GHOST COUPLING — PUSH 3 → sea?'];
 }
 if(n===2){ // AoE skill template + push arrows + intents + damage numbers
  state.turn=6;state.kills=9;state.hull=38;state.boiler=8;state.selected=state.units[1];state.skillIdx=1;
  state.selected.x=7;state.selected.y=5;
  state.target=state.units[7];state.activeUid=state.selected.uid;state.showThreat=false;
  state.aoeTiles=[{x:9,y:4},{x:8,y:4},{x:10,y:4},{x:9,y:3},{x:9,y:5}];
  state.path=[{x:5,y:4},{x:6,y:4}];
  state.pushArrows=[{x:9,y:4,tx:10,ty:4},{x:9,y:3,tx:10,ty:3},{x:10,y:5,tx:11,ty:5},{x:8,y:6,tx:10,ty:6}];
  state.sinkWarn=true;state.decouple={x:9,y:3,w:4,h:3};
  state.floaters=[{x:9,y:4,txt:'-12',col:'#ffd23e',t:4},{x:9,y:3,txt:'-8',col:'#ff8c42',t:10},
   {x:10,y:5,txt:'CRASH -4',col:'#ff5d5d',t:0},{x:9,y:6,txt:'SEA KO ☠',col:'#7df9ff',t:14}];
  state.units[10].status={burn:2};state.units[5].shield=6;
  state.log=['JUNO ASH channels ASH NOVA — AoE template locked (5 tiles)',
   '♨ Cinder Pyro burns −3 HP · Hook Raider intent ⇥ PUSH',
   '☠ Roof Cutter shoved east — ASH SEA = KO! (9/12)',
   'Coal Brute CRASH −4 into Rival Engine bulkhead',
   'Enemy intents: ◎ SHOOT · ☠ DECOUPLE · ⚔ SMASH · ⛨ GUARD',
   'Boiler Pressure 8/10 — ult HEART OF COAL ready next turn'];
 }
 if(n===4){ // victory ledger over final map
  state.turn=9;state.kills=12;state.hull=42;state.selected=state.units[0];state.skillIdx=0;
  state.decouple={x:9,y:3,w:4,h:3};
  state.units=state.units.filter(u=>u.side==='hero'||u.boss);
  const vane=state.units.find(u=>u.boss);if(vane)vane.hp=0;
  state.floaters=[{x:10,y:4,txt:'DECOUPLED ☠',col:'#7df9ff',t:8}];
  state.ledger=victoryLedger(state);state.screen='victory';
  state.log=['☠ CAPTAIN SORREL VANE decoupled into the ash sea!',
   'Raiders defeated 12/12 · Hull 42/60 · Turn 9/14','MVP JUNO ASH — 5 KO'];
 }
}
