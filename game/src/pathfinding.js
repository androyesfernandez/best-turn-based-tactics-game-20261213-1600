import {W,H,tileAt} from './terrain.js';
// Dijkstra move range + BFS path; occupied tiles block, sea impassable.
export function moveRange(map,unit,units){
 const key=(x,y)=>x+','+y, occ=new Set(units.filter(u=>u.hp>0&&u!==unit).map(u=>key(u.x,u.y)));
 const dist=new Map([[key(unit.x,unit.y),0]]), prev=new Map(), q=[[0,unit.x,unit.y]];
 while(q.length){ q.sort((a,b)=>a[0]-b[0]); const [d,x,y]=q.shift();
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx,ny=y+dy;
   if(nx<0||ny<0||nx>=W||ny>=H||occ.has(key(nx,ny))) continue;
   const t=tileAt(map,nx,ny); if(t.sea) continue;
   const nd=d+t.cost; if(nd>unit.mov) continue;
   if(dist.get(key(nx,ny))===undefined||nd<dist.get(key(nx,ny))){dist.set(key(nx,ny),nd);prev.set(key(nx,ny),key(x,y));q.push([nd,nx,ny]);}}}
 return {dist,prev};
}
export function pathTo(prev,sx,sy,tx,ty){
 const path=[]; let k=tx+','+ty; const start=sx+','+sy;
 if(k!==start&&!prev.has(k)) return path;
 while(k&&k!==start){ const [x,y]=k.split(',').map(Number); path.unshift({x,y}); k=prev.get(k); }
 return path;
}
export function attackTiles(unit){ const out=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.abs(x-unit.x)+Math.abs(y-unit.y); if(d>=1&&d<=unit.rng)out.push({x,y});}
 return out;
}
export const manhattan=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
