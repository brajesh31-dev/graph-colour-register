export const names=["A","B","C","D","E"];
export const points=[[120,28],[207,92],[174,195],[66,195],[33,92]];
export const pairs=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)pairs.push([i,j]);
export const initial={mask:665,trial:[1,2,1,2,1]};
export const presets=[initial,{mask:1023,trial:[1,2,3,4,5]},
 {mask:0,trial:[1,1,1,1,1]},{mask:657,trial:[1,2,1,2,1]}];
export function edges(mask){
 if(!Number.isInteger(mask)||mask<0||mask>1023)throw new RangeError("Invalid edge mask");
 return pairs.filter((_,i)=>Boolean(mask&(1<<i)));
}
export const valid=s=>s!==null&&typeof s==="object"&&Number.isInteger(s.mask)&&s.mask>=0&&s.mask<=1023&&
 Array.isArray(s.trial)&&s.trial.length===5&&
 [0,1,2,3,4].every(i=>Object.hasOwn(s.trial,i)&&Number.isInteger(s.trial[i])&&
  s.trial[i]>=1&&s.trial[i]<=5);
export const conflicts=(links,colors)=>links.filter(([a,b])=>colors[a]===colors[b]);
export function solve(mask){
 const links=edges(mask);
 for(let k=1;k<=5;k++){
  const colors=[];
  function visit(i){
   if(i===5)return [...colors];
   for(let color=1;color<=k;color++){
    if(links.some(([a,b])=>b===i&&colors[a]===color))continue;
    colors[i]=color;
    const found=visit(i+1);
    if(found)return found;
   }
   colors.length=i;
   return null;
  }
  const coloring=visit(0);
  if(coloring)return {count:k,coloring,links};
 }
 throw new Error("Five distinct colors must suffice");
}
export function inspect(s){
 if(!valid(s))throw new RangeError("Invalid graph state");
 const exact=solve(s.mask);
 return {...exact,trialConflicts:conflicts(exact.links,s.trial)};
}
export const equal=(a,b)=>a.mask===b.mask&&a.trial.every((v,i)=>v===b.trial[i]);
const snapshot=s=>({mask:s.mask,trial:[...s.trial]});
export function commit(applied,draft,history){
 inspect(draft);
 return equal(applied,draft)?{applied,history}:
  {applied:snapshot(draft),history:[...history,snapshot(applied)].slice(-32)};
}
export function undo(applied,history){
 return history.length?{applied:snapshot(history.at(-1)),history:history.slice(0,-1)}:
  {applied,history};
}
