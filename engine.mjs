export const POTS=[['성기훈','이한빈','양지수'],['김현기','남경동','이주영'],['황윤희','김지영','권수현'],['이정윤']];
export function randomIndex(n){const limit=Math.floor(4294967296/n)*n;const a=new Uint32Array(1);do{crypto.getRandomValues(a)}while(a[0]>=limit);return a[0]%n;}
export function nextDraw(history){const pot=history.length<9?Math.floor(history.length/3):3;if(history.length>=10)return null;const used=history.filter(x=>x.pot===pot);const names=POTS[pot].filter(n=>!used.some(x=>x.name===n));const teams=pot===3?[0,1,2]:[0,1,2].filter(t=>!used.some(x=>x.team===t));return {pot,name:names[randomIndex(names.length)],team:teams[randomIndex(teams.length)]};}
export function validHistory(h){if(!Array.isArray(h)||h.length>10)return false;const names=new Set();for(let i=0;i<h.length;i++){const x=h[i],pot=i<9?Math.floor(i/3):3;if(x.pot!==pot||!POTS[pot].includes(x.name)||names.has(x.name)||![0,1,2].includes(x.team)||h.slice(0,i).some(y=>y.pot===pot&&y.team===x.team))return false;names.add(x.name)}return true;}

