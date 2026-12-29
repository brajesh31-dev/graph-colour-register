import test from "node:test";
import assert from "node:assert/strict";
import {initial,pairs,points,edges,valid,solve,inspect,commit,undo} from "../site/model.mjs";
const independentPairs=[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]];
function oracle(mask){
 const links=independentPairs.filter((_,i)=>Math.floor(mask/2**i)%2===1);
 for(let k=1;k<=5;k++){
  for(let code=0;code<k**5;code++){
   const colors=Array.from({length:5},(_,i)=>1+Math.floor(code/k**(4-i))%k);
   if(links.every(([a,b])=>colors[a]!==colors[b]))return {count:k,coloring:colors,links};
  }
 }
}
test("All 1024 graphs against independent complete assignment enumeration",()=>{
 const distribution=[0,0,0,0,0,0];
 assert.deepEqual(pairs,independentPairs);
 for(let mask=0;mask<=1023;mask++){
  const expected=oracle(mask),actual=solve(mask);
  assert.deepEqual(actual,expected);
  distribution[actual.count]++;
  assert.deepEqual(edges(mask),expected.links);
  const trial=[1,2,1,2,1],r=inspect({mask,trial});
  assert.deepEqual(r.trialConflicts,expected.links.filter(([a,b])=>trial[a]===trial[b]));
 }
 assert.deepEqual(distribution,[0,1,375,582,65,1]);
});
test("Known graphs, geometry and invalid bounds",()=>{
 assert.deepEqual(solve(initial.mask).coloring,[1,2,1,2,3]);
 assert.deepEqual(inspect(initial).trialConflicts,[[0,4]]);
 assert.equal(solve(657).count,2);
 assert.equal(solve(0).count,1);assert.equal(solve(1023).count,5);
 assert.equal(new Set(points.map(p=>p.join(","))).size,5);
 for(const p of points)assert.ok(p.every(v=>Number.isInteger(v)&&v>=20&&v<=220));
 assert.throws(()=>solve(1024),RangeError);
 assert.throws(()=>inspect({mask:0,trial:[1,1,1,1,6]}),RangeError);
 const sparse=[1,2,,4,5];
 for(const bad of [null,undefined,{mask:0,trial:Array(5)},{mask:0,trial:sparse}]){
  assert.equal(valid(bad),false);assert.throws(()=>inspect(bad),RangeError);
 }
});
test("Snapshot isolation, distinct Apply, Undo and capped history",()=>{
 let applied={mask:initial.mask,trial:[...initial.trial]},history=[],draft={mask:0,trial:[1,1,1,1,1]};
 ({applied,history}=commit(applied,draft,history));assert.equal(history.length,1);
 draft.trial[0]=2;assert.equal(applied.trial[0],1);
 ({applied,history}=commit(applied,{mask:0,trial:[1,1,1,1,1]},history));
 assert.equal(history.length,1);
 ({applied,history}=undo(applied,history));assert.deepEqual(applied,initial);
 for(let mask=0;mask<40;mask++)({applied,history}=commit(applied,{mask,trial:[1,1,1,1,1]},history));
 assert.equal(history.length,32);
});
