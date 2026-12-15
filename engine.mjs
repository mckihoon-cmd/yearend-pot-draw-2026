export const POTS=[['성기훈','이한빈','양지수'],['김현기','남경동','이주영'],['황윤희','김지영','권수현'],['이정윤']];
export function randomIndex(n){if(!Number.isInteger(n)||n<1)throw Error('Invalid pool');const limit=Math.floor(4294967296/n)*n;const a=new Uint32Array(1);do{crypto.getRandomValues(a)}while(a[0]>=limit);return a[0]%n;}
function permutations(a){if(!a.length)return [[]];return a.flatMap((x,i)=>permutations(a.filter((_,j)=>j!==i)).map(rest=>[x,...rest]));}
export function nextDraw(history){if(history.length>=10)return null;const pot=history.length<9?Math.floor(history.length/3):3;
 if(pot===3)return {pot,name:'이정윤',team:history.find(x=>x.name==='권수현').team};
 const used=history.filter(x=>x.pot===pot),names=POTS[pot].filter(n=>!used.some(x=>x.name===n)),teams=[0,1,2].filter(t=>!used.some(x=>x.team===t));
 const forbidden=history.find(x=>x.name==='성기훈')?.team;
 const options=permutations(teams).filter(order=>names.every((name,i)=>pot!==1||name!=='남경동'||order[i]!==forbidden));
 const order=options[randomIndex(options.length)],index=randomIndex(names.length);return {pot,name:names[index],team:order[index]};
}
export function validHistory(h){if(!Array.isArray(h)||h.length>10)return false;const names=new Set();for(let i=0;i<h.length;i++){const x=h[i],pot=i<9?Math.floor(i/3):3;if(x.pot!==pot||!POTS[pot].includes(x.name)||names.has(x.name)||![0,1,2].includes(x.team)||h.slice(0,i).some(y=>y.pot===pot&&y.team===x.team))return false;names.add(x.name)}const k=h.find(x=>x.name==='성기훈'),n=h.find(x=>x.name==='남경동'),s=h.find(x=>x.name==='권수현'),j=h.find(x=>x.name==='이정윤');return !(k&&n&&k.team===n.team)&&!(s&&j&&s.team!==j.team);}

