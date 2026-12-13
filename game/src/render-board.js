import {W,H,TILE,OX,OY,LEGEND,charAt,CARS} from './terrain.js';
import {statusLabel} from './turn-order.js';
export const px=x=>OX+x*TILE, py=y=>OY+y*TILE;
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
export function drawBoard(c,state,t){
 // ash sea backdrop
 const g=c.createLinearGradient(0,OY,0,OY+H*TILE);g.addColorStop(0,'#0b5560');g.addColorStop(1,'#07333d');
 c.fillStyle=g;c.fillRect(OX-6,OY-6,W*TILE+12,H*TILE+12);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const ch=charAt(state.map,x,y),L=LEGEND[ch],X=px(x),Y=py(y);
  c.fillStyle=L.col;c.fillRect(X+1,Y+1,TILE-2,TILE-2);
  if(ch==='~'){c.strokeStyle='rgba(120,240,230,.55)';c.lineWidth=2;c.beginPath();
    const w=Math.sin(t/700+x*1.3+y)*4;c.moveTo(X+6,Y+20+w);c.quadraticCurveTo(X+29,Y+12+w,X+52,Y+20+w);
    c.moveTo(X+6,Y+40-w);c.quadraticCurveTo(X+29,Y+32-w,X+52,Y+40-w);c.stroke();
    c.fillStyle='rgba(255,150,60,.8)';c.fillRect(X+14+((x*17+y*9)%28),Y+10+((x*7+y*13)%34),3,3);}
  if(ch==='T'||ch==='R'||ch==='B'){ // roof planks + rivets + car name strip
    c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=2;
    for(let i=1;i<4;i++){c.beginPath();c.moveTo(X+3,Y+i*14);c.lineTo(X+TILE-3,Y+i*14);c.stroke();}
    c.fillStyle=ch==='R'?'#ff8fa8':'#ffd9a0';c.font='bold 9px system-ui';c.textAlign='center';
    c.fillText(ch==='R'?'RIVAL':CARS[(x+y)%9],X+TILE/2,Y+11);
    c.fillStyle='#2b1a10';[[6,6],[50,6],[6,50],[50,50]].forEach(([a,b])=>{c.beginPath();c.arc(X+a,Y+b,2.5,0,7);c.fill();});}
  if(ch==='='){c.strokeStyle='#5e4f36';c.lineWidth=3;c.beginPath();c.moveTo(X,Y+29);c.lineTo(X+TILE,Y+29);c.stroke();
    c.lineWidth=2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(X+8+i*15,Y+18);c.lineTo(X+8+i*15,Y+40);c.stroke();}}
  if(ch==='C'){c.fillStyle='#15181f';[[18,36,15],[34,30,18],[44,40,12]].forEach(([a,b,r])=>{c.beginPath();c.arc(X+a,Y+b,r,0,7);c.fill();});
    c.fillStyle='#8fd8ff';c.font='bold 10px system-ui';c.textAlign='center';c.fillText('+DEF2',X+29,Y+14);}
  if(ch==='V'){c.fillStyle='#ffb340';c.beginPath();c.arc(X+29,Y+32,13,0,7);c.fill();
    c.fillStyle='#fff';c.font='bold 13px system-ui';c.textAlign='center';c.fillText('♨4',X+29,Y+37);}
  if(ch==='S'){c.strokeStyle='#cfe9ff';c.lineWidth=3;c.strokeRect(X+14,Y+6,30,44);
    c.beginPath();c.moveTo(X+14,Y+50);c.lineTo(X+44,Y+6);c.moveTo(X+44,Y+50);c.lineTo(X+14,Y+6);c.stroke();
    c.fillStyle='#fff';c.font='bold 11px system-ui';c.textAlign='center';c.fillText('H3',X+29,Y+20);}
  if(ch==='X'){c.fillStyle='#c98d45';c.fillRect(X+12,Y+16,34,30);c.strokeStyle='#6b4517';c.lineWidth=3;c.strokeRect(X+12,Y+16,34,30);
    c.beginPath();c.moveTo(X+12,Y+16);c.lineTo(X+46,Y+46);c.moveTo(X+46,Y+16);c.lineTo(X+12,Y+46);c.stroke();}
  if(ch==='L'){c.fillStyle='#ffe45e';c.beginPath();c.arc(X+29,Y+24,9,0,7);c.fill();
    c.strokeStyle='#ffe45e';c.lineWidth=5;c.beginPath();c.moveTo(X+29,Y+24);c.lineTo(X+42,Y+46);c.stroke();
    c.fillStyle='#111';c.font='bold 9px system-ui';c.textAlign='center';c.fillText('LEVER',X+29,Y+14);}
  c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=1;c.strokeRect(X+.5,Y+.5,TILE-1,TILE-1);
 }
 // sinking rear column warning (Train Advance)
 if(state.sinkWarn){c.fillStyle='rgba(255,40,40,.45)';c.fillRect(px(0),py(0),TILE,H*TILE);
  c.strokeStyle='#ff2e2e';c.lineWidth=3;c.setLineDash([8,6]);c.strokeRect(px(0)+2,py(0)+2,TILE-4,H*TILE-4);c.setLineDash([]);
  c.save();c.translate(px(0)+29,py(4));c.rotate(-Math.PI/2);c.fillStyle='#fff';c.font='bold 15px system-ui';c.textAlign='center';
  c.fillText('⚠ REAR SINKS NEXT ROUND',0,5);c.restore();}
 if(state.decouple){const d=state.decouple;c.strokeStyle='#ff2e2e';c.lineWidth=4;c.setLineDash([10,6]);
  c.strokeRect(px(d.x)+2,py(d.y)+2,TILE*d.w-4,TILE*d.h-4);c.setLineDash([]);
  c.fillStyle='#ff2e2e';c.font='bold 14px system-ui';c.textAlign='left';c.fillText('✂ DECOUPLED CAR',px(d.x)+4,py(d.y)-6);}
}
export function drawOverlays(c,state){
 const cell=(x,y,col)=>{c.fillStyle=col;c.fillRect(px(x)+2,py(y)+2,TILE-4,TILE-4);};
 if(state.showThreat)for(const k of state.threat||[]){const[x,y]=k.split(',').map(Number);if(x>=0&&y>=0&&x<W&&y<H)cell(x,y,'rgba(255,60,60,.30)');}
 for(const t of state.moveTiles||[])cell(t.x,t.y,'rgba(45,140,255,.62)');
 for(const t of state.atkTiles||[])cell(t.x,t.y,'rgba(255,45,45,.55)');
 for(const t of state.aoeTiles||[]){cell(t.x,t.y,'rgba(255,140,0,.75)');c.strokeStyle='#fff';c.lineWidth=2;c.strokeRect(px(t.x)+4,py(t.y)+4,TILE-8,TILE-8);}
 // numbered path pips
 (state.path||[]).forEach((p,i)=>{c.fillStyle='#fff';c.beginPath();c.arc(px(p.x)+29,py(p.y)+29,13,0,7);c.fill();
  c.fillStyle='#0b3d91';c.font='bold 16px system-ui';c.textAlign='center';c.fillText(String(i+1),px(p.x)+29,py(p.y)+35);});
 // gold push arrows
 for(const a of state.pushArrows||[]){const x1=px(a.x)+29,y1=py(a.y)+29,x2=px(a.tx)+29,y2=py(a.ty)+29;
  c.strokeStyle='#ffd23e';c.lineWidth=7;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
  const ang=Math.atan2(y2-y1,x2-x1);c.fillStyle='#ffd23e';c.beginPath();
  c.moveTo(x2+Math.cos(ang)*14,y2+Math.sin(ang)*14);
  c.lineTo(x2+Math.cos(ang+2.5)*16,y2+Math.sin(ang+2.5)*16);
  c.lineTo(x2+Math.cos(ang-2.5)*16,y2+Math.sin(ang-2.5)*16);c.fill();}
 if(state.cursor){c.strokeStyle='#fff';c.lineWidth=3;c.strokeRect(px(state.cursor.x)+2,py(state.cursor.y)+2,TILE-4,TILE-4);}
}
export function drawUnit(c,u,state,t){
 if(u.hp<=0)return; const X=px(u.x),Y=py(u.y),cx=X+29,cy=Y+30;
 const sel=state.selected===u;
 if(sel){c.strokeStyle='#ffe45e';c.lineWidth=4;rr(c,X+3,Y+3,TILE-6,TILE-6,9);c.stroke();}
 c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(cx,Y+50,18,5,0,0,7);c.fill();
 // distinct silhouette: cloak/body trapezoid + head + hat/helm/hood + weapon
 c.fillStyle=u.dark||'#333';c.beginPath();c.moveTo(cx-17,Y+50);c.lineTo(cx-10,Y+24);c.lineTo(cx+10,Y+24);c.lineTo(cx+17,Y+50);c.closePath();c.fill();
 c.fillStyle=u.col;c.beginPath();c.moveTo(cx-13,Y+50);c.lineTo(cx-8,Y+27);c.lineTo(cx+8,Y+27);c.lineTo(cx+13,Y+50);c.closePath();c.fill();
 c.fillStyle='#f2c79b';c.beginPath();c.arc(cx,Y+19,10,0,7);c.fill();
 c.fillStyle=u.col;
 if(u.hat==='helm'||u.id==='brute'){c.beginPath();c.arc(cx,Y+17,12,Math.PI,0);c.fill();c.fillRect(cx-12,Y+16,24,4);}
 else if(u.hat==='hood'||u.id==='pyro'){c.beginPath();c.moveTo(cx,Y+2);c.lineTo(cx+13,Y+24);c.lineTo(cx-13,Y+24);c.fill();}
 else if(u.hat==='cap'||u.boss){c.fillRect(cx-11,Y+8,22,7);c.fillRect(cx+4,Y+14,14,4);}
 else if(u.hat==='visor'){c.fillRect(cx-11,Y+14,22,6);}
 else if(u.hat==='mask'){c.fillRect(cx-10,Y+16,20,9);}
 else if(u.hat==='cross'){c.fillRect(cx-11,Y+7,22,8);c.fillStyle='#fff';c.fillRect(cx-2,Y+8,4,6);c.fillRect(cx-4,Y+10,8,3);}
 else{c.beginPath();c.arc(cx,Y+15,11,Math.PI,0);c.fill();}
 // weapon by range
 c.strokeStyle='#e8e8e8';c.lineWidth=3;c.beginPath();
 if(u.rng>=3){c.moveTo(cx+10,Y+34);c.lineTo(cx+24,Y+22);}else{c.moveTo(cx+11,Y+36);c.lineTo(cx+23,Y+46);}c.stroke();
 c.fillStyle='#fff';c.font='bold 13px system-ui';c.textAlign='center';c.fillText(u.glyph,cx,Y+44);
 // name + HP bar + intent/status
 c.font='bold 10px system-ui';const nm=u.boss?'☠ VANE':u.name.split(' ')[0];
 c.fillStyle='rgba(0,0,0,.72)';const w=c.measureText(nm).width+8;rr(c,cx-w/2,Y-13,w,13,4);c.fill();
 c.fillStyle=u.side==='hero'?'#bfe3ff':'#ffb3b3';c.fillText(nm,cx,Y-3);
 c.fillStyle='#222';c.fillRect(X+5,Y+51,TILE-10,7);
 c.fillStyle=u.hp/u.maxhp>.4?'#52e66a':'#ff4040';c.fillRect(X+6,Y+52,(TILE-12)*Math.max(0,u.hp/u.maxhp),5);
 c.fillStyle='#fff';c.font='bold 10px system-ui';c.fillText(u.hp+'/'+u.maxhp,cx,Y+58);
 const tag=u.side==='enemy'?(u.intent||''):statusLabel(u);
 if(tag){c.font='bold 10px system-ui';const tw=c.measureText(tag).width+8;
  c.fillStyle=u.side==='enemy'?'rgba(140,10,30,.92)':'rgba(10,60,40,.92)';rr(c,cx-tw/2,Y+59,tw,13,4);c.fill();
  c.fillStyle='#fff';c.fillText(tag,cx,Y+69);}
}
export function drawFloaters(c,state){
 for(const f of state.floaters||[]){c.font='bold 26px system-ui';c.textAlign='center';
  c.strokeStyle='#000';c.lineWidth=5;const X=px(f.x)+29,Y=py(f.y)+16-(f.t||0);
  c.strokeText(f.txt,X,Y);c.fillStyle=f.col;c.fillText(f.txt,X,Y);}
}
