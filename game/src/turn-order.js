// Initiative ribbon order by SPD, heroes win ties; status ticks each round.
export function initiative(units){
 return units.filter(u=>u.hp>0).slice().sort((a,b)=>b.spd-a.spd||(a.side==='hero'?-1:1));
}
export function tickStatus(unit,log){
 const s=unit.status;
 if(s.burn){ unit.hp-=3; log.push(`${unit.name} burns −3 HP`); if(--s.burn<=0)delete s.burn; }
 if(s.slow){ if(--s.slow<=0)delete s.slow; }
 if(s.stun){ if(--s.stun<=0)delete s.stun; }
 unit.cds=unit.cds.map(c=>Math.max(0,c-1));
 unit.mpNow=Math.min(unit.mp??5,(unit.mpNow??0)+2);
}
export function statusLabel(u){
 const p=[]; if(u.status.burn)p.push('♨'+u.status.burn); if(u.status.stun)p.push('✦STUN');
 if(u.status.slow)p.push('🐌SLOW'); if(u.shield>0)p.push('⛨'+u.shield); return p.join(' ');
}
