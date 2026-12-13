// EMBERLINE roster: 6 hero classes, 8 raider types, named skills with push values.
export const HEROES = [
 {id:'mira',name:'MIRA VOSS',cls:'Conductor-Captain',col:'#ffb340',dark:'#7a3b12',hp:34,atk:11,def:5,mov:4,rng:1,spd:14,mp:6,glyph:'M',hat:'cap',skills:[
   {n:'Coupler Slam',mp:2,cd:0,rng:1,dmg:9,push:2,desc:'PUSH 2'},
   {n:'Signal Flare',mp:3,cd:2,rng:4,dmg:6,push:0,aoe:1,status:'slow',desc:'AoE slow'},
   {n:'DECOUPLE!',mp:5,cd:4,rng:3,dmg:4,push:3,ult:true,desc:'Cut car loose'},
   {n:'Rally Whistle',mp:2,cd:3,rng:0,dmg:0,push:0,heal:8,desc:'Heal crew +8'}]},
 {id:'juno',name:'JUNO ASH',cls:'Boiler Witch',col:'#ff5d47',dark:'#6e1d16',hp:26,atk:13,def:3,mov:3,rng:3,spd:11,mp:9,glyph:'J',hat:'hood',skills:[
   {n:'Ember Lance',mp:2,cd:0,rng:3,dmg:10,push:1,status:'burn',desc:'Burn 3'},
   {n:'Ash Nova',mp:4,cd:3,rng:3,dmg:8,push:1,aoe:1,desc:'AoE PUSH 1'},
   {n:'HEART OF COAL',mp:6,cd:4,rng:4,dmg:16,push:2,ult:true,aoe:1,desc:'ULT AoE 16'},
   {n:'Steam Veil',mp:2,cd:2,rng:0,dmg:0,push:0,shield:10,desc:'Shield +10'}]},
 {id:'tomas',name:'TOMAS RYE',cls:'Rivet Knight',col:'#4fc3ff',dark:'#173f5e',hp:44,atk:10,def:8,mov:3,rng:1,spd:8,mp:5,glyph:'T',hat:'helm',skills:[
   {n:'Shield Bash',mp:1,cd:0,rng:1,dmg:7,push:2,desc:'PUSH 2'},
   {n:'Rivet Storm',mp:3,cd:2,rng:2,dmg:8,push:1,desc:'PUSH 1'},
   {n:'IRON BULWARK',mp:5,cd:4,rng:1,dmg:12,push:3,ult:true,desc:'ULT PUSH 3'},
   {n:'Brace Plating',mp:2,cd:3,rng:0,dmg:0,push:0,shield:14,desc:'Shield +14'}]},
 {id:'sable',name:'SABLE QUILL',cls:'Signal Sniper',col:'#b78cff',dark:'#3d2566',hp:24,atk:14,def:2,mov:4,rng:5,spd:16,mp:6,glyph:'S',hat:'visor',skills:[
   {n:'Long Shot',mp:2,cd:0,rng:5,dmg:11,push:0,desc:'RNG 5 crit+'},
   {n:'Pinning Bolt',mp:3,cd:2,rng:4,dmg:7,push:0,status:'stun',desc:'STUN'},
   {n:'LAST SIGNAL',mp:6,cd:4,rng:6,dmg:20,push:1,ult:true,desc:'ULT 20 dmg'},
   {n:'Perch Focus',mp:1,cd:2,rng:0,dmg:0,push:0,heal:4,desc:'+focus heal 4'}]},
 {id:'pax',name:'PAX MERIDIAN',cls:'Tide Medic',col:'#52e6a8',dark:'#14523a',hp:28,atk:8,def:4,mov:4,rng:2,spd:12,mp:8,glyph:'P',hat:'cross',skills:[
   {n:'Brine Jet',mp:2,cd:0,rng:2,dmg:7,push:2,desc:'PUSH 2 wash'},
   {n:'Mend Wounds',mp:3,cd:1,rng:3,dmg:0,push:0,heal:14,desc:'Heal ally 14'},
   {n:'SECOND DAWN',mp:6,cd:5,rng:0,dmg:0,push:0,heal:20,ult:true,desc:'ULT heal all'},
   {n:'Salt Ward',mp:2,cd:2,rng:0,dmg:0,push:0,shield:9,desc:'Shield +9'}]},
 {id:'rook',name:'ROOK HALDEN',cls:'Coupler Rogue',col:'#ffe45e',dark:'#6b5410',hp:30,atk:12,def:4,mov:5,rng:1,spd:18,mp:7,glyph:'R',hat:'mask',skills:[
   {n:'Hook & Drag',mp:2,cd:0,rng:2,dmg:8,push:2,desc:'PULL/PUSH 2'},
   {n:'Grease Slick',mp:3,cd:3,rng:2,dmg:4,push:1,aoe:1,status:'slow',desc:'AoE slow'},
   {n:'GHOST COUPLING',mp:5,cd:4,rng:3,dmg:13,push:3,ult:true,desc:'ULT PUSH 3'},
   {n:'Smoke Step',mp:1,cd:2,rng:0,dmg:0,push:0,shield:6,desc:'Dodge shield'}]},
];
export const ENEMIES = [
 {id:'cutter',name:'Roof Cutter',col:'#e05252',hp:18,atk:8,def:2,mov:4,rng:1,spd:13,ai:'flank',glyph:'c',intent:'⚔ CUT'},
 {id:'hooker',name:'Hook Raider',col:'#d97b29',hp:20,atk:7,def:3,mov:4,rng:2,spd:12,ai:'push',glyph:'h',intent:'⇥ PUSH'},
 {id:'gunner',name:'Ash Gunner',col:'#c94f7c',hp:16,atk:10,def:1,mov:3,rng:4,spd:10,ai:'snipe',glyph:'g',intent:'◎ SHOOT'},
 {id:'brute',name:'Coal Brute',col:'#8d5a2b',hp:38,atk:12,def:6,mov:2,rng:1,spd:6,ai:'charge',glyph:'B',intent:'⚔ SMASH'},
 {id:'pyro',name:'Cinder Pyro',col:'#ff7a1a',hp:17,atk:11,def:2,mov:3,rng:3,spd:11,ai:'burn',glyph:'y',intent:'♨ BURN'},
 {id:'diver',name:'Sea Diver',col:'#2bb3a3',hp:22,atk:9,def:3,mov:5,rng:1,spd:15,ai:'flank',glyph:'d',intent:'⚔ AMBUSH'},
 {id:'warden',name:'Signal Warden',col:'#7d8aa0',hp:26,atk:8,def:7,mov:3,rng:2,spd:9,ai:'guard',glyph:'w',intent:'⛨ GUARD'},
 {id:'vane',name:'CAPTAIN SORREL VANE',col:'#ff2e63',hp:64,atk:15,def:6,mov:3,rng:2,spd:14,ai:'boss',glyph:'V',intent:'☠ DECOUPLE',boss:true},
];
export const MISSIONS = [
 {n:'I · SINKING CAUSEWAY',goal:8,turns:12,hull:60,reward:'340¤ · 12◆',desc:'Hold the causeway. Push raiders into the ash sea.'},
 {n:'II · ROOFS OF THE NINE CARS',goal:10,turns:12,hull:55,reward:'520¤ · 20◆',desc:'Cross the nine cars before the rear sinks.'},
 {n:'III · THE RIVAL ENGINE',goal:12,turns:14,hull:70,reward:'900¤ · 40◆ · ★★★',desc:'Defeat Captain Sorrel Vane. Decouple her engine.'},
];
export function makeUnit(t,x,y,side,i){
 return {...t,uid:side+i,x,y,side,maxhp:t.hp,mpNow:t.mp??5,cds:[0,0,0,0],status:{},shield:0,acted:false,moved:false,level:side==='hero'?7:5,xp:side==='hero'?1240:0};
}
