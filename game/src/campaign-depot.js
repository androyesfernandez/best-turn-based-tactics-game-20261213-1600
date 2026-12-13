import {MISSIONS,HEROES} from './data-roster.js';
import {CARS} from './terrain.js';
// Depot between missions: 9 cars, priced upgrades, 3 currencies, hero XP.
export const UPGRADES=[
 {car:'ENGINE',n:'Ember Turbines +MOV1',price:'420¤',lvl:3},
 {car:'BOILER',n:'Pressure Tank +3 Boiler',price:'380¤',lvl:2},
 {car:'COAL',n:'Rich Seam +ATK2 crew',price:'300¤ 4◆',lvl:4},
 {car:'DINER',n:'Hot Meals heal 30%',price:'180¤',lvl:2},
 {car:'SLEEPER',n:'Bunks +6 max HP',price:'260¤',lvl:3},
 {car:'CARGO',n:'Reinforced Hull +15',price:'350¤ 6◆',lvl:2},
 {car:'SIGNAL',n:'Tower Array +HIT10%',price:'290¤ 8◆',lvl:3},
 {car:'MAIL',n:'Courier Cache +loot',price:'150¤',lvl:1},
 {car:'CABOOSE',n:'Rear Plating anti-sink',price:'320¤ 5◆',lvl:2},
];
export function depotState(){return {credits:1280,gems:46,scrap:173,cars:CARS,upgrades:UPGRADES,
 heroes:HEROES.map((h,i)=>({name:h.name,cls:h.cls,col:h.col,level:7-(i%3),xp:1240-i*90,next:1500})),
 missions:MISSIONS.map((m,i)=>({...m,stars:[3,2,0][i],done:i<2}))};}
export function victoryLedger(state){return {
 stars:state.hull>40?3:state.hull>20?2:1,turns:state.turn,kills:state.kills,
 loot:'900¤ · 40◆ · 28⚙ scrap · Vane\'s Signal Key',mvp:'JUNO ASH — 5 KO · 2 sea pushes',
 score:18450+state.hull*40-state.turn*120,hull:state.hull};}
