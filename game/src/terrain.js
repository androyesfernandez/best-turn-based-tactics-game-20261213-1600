// Terrain: train roofs diagonal over teal ash sea, causeway, cover, height.
export const W=14,H=9,TILE=58,OX=18,OY=122;
export const LEGEND={
 '~':{n:'ASH SEA',def:0,h:0,cost:99,sea:true,col:'#0e6f73'},
 '=':{n:'CAUSEWAY',def:0,h:0,cost:1,col:'#8a7a5c'},
 '.':{n:'ASH FLAT',def:0,h:0,cost:1,col:'#5d5348'},
 'T':{n:'TRAIN ROOF',def:1,h:1,cost:1,col:'#7a4a2e'},
 'R':{n:'RIVAL ENGINE',def:1,h:1,cost:1,col:'#5e2b3a'},
 'C':{n:'COAL PILE +DEF2',def:2,h:1,cost:2,col:'#3a3f4a'},
 'V':{n:'BOILER VENT',def:0,h:1,cost:1,col:'#a63d1f',hazard:4},
 'S':{n:'SIGNAL TOWER H3',def:2,h:3,cost:2,col:'#2e5e8c'},
 'X':{n:'CRATE +DEF1',def:1,h:1,cost:2,col:'#9c6b30'},
 'L':{n:'COUPLING LEVER',def:1,h:1,cost:1,col:'#c9a227'},
 'B':{n:'BOILER CAR H2',def:1,h:2,cost:1,col:'#8c3b1d'},
};
export const MAPS=[
 // Mission 1: diagonal train (bottom-left to top-right) + causeway + sea
 ['~~~~~~====SS~~','~~~~=TTT===~~~','~~~=TTTC=~~R~~','~~=TTVTT=~RRR~','~=TTXTTL=RRVR~','~TTCTTBTT=RR~~','TTT=TTXTT=~~~~','TT==C====~~~~~','T~~~~~~=~~~~~~'],
 ['~~~~SS~~~~RR~~','~~~=TTT~~RRR~~','~~TTTTC=RRVR~~','~TTVTTX=RRR~~~','TTTLBTT=~~=~~~','TTTCTTX=~===~~','~TT=TTV=~~C~~~','~~==TT==~~~~~~','~~~~T~~~~~~~~~'],
 ['~~SS~~RRRRRR~~','~=~~=RVRXRRLR~','==TTTTRRCRRR~~','TTTTVTT=RRVRR~','TTLXBTTT=RRRR~','TTTTCTTX=~~=~~','~TTT=TTV==C~~~','~~==TT===~~~~~','~~~~T~~~~~~~~~'],
];
export const CARS=['ENGINE','BOILER','COAL','DINER','SLEEPER','CARGO','SIGNAL','MAIL','CABOOSE'];
export function tileAt(map,x,y){ if(x<0||y<0||x>=W||y>=H) return LEGEND['~']; return LEGEND[map[y][x]]||LEGEND['.']; }
export function charAt(map,x,y){ if(x<0||y<0||x>=W||y>=H) return '~'; return map[y][x]; }
