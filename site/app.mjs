import {names,points,pairs,initial,presets,inspect,commit,undo,equal} from "./model.mjs";
const $=id=>document.getElementById(id);
const clone=s=>({mask:s.mask,trial:[...s.trial]});
let applied=clone(initial),draft=clone(initial),history=[];
const text=(id,s)=>{$(id).textContent=s};
const ns="http://www.w3.org/2000/svg";
function node(tag,attrs){
 const el=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 return el;
}
const label=pair=>pair.map(i=>names[i]).join("–");
function draw(id,links,colors,bad=[]){
 const svg=$(id);svg.replaceChildren();
 for(const [a,b] of links){
  const [x1,y1]=points[a],[x2,y2]=points[b];
  const conflict=bad.some(p=>p[0]===a&&p[1]===b);
  svg.append(node("line",{x1,y1,x2,y2,class:conflict?"conflict":"edge","data-edge":label([a,b])}));
 }
 points.forEach(([x,y],i)=>{
  const g=node("g",{"data-node":names[i],"data-color":colors[i]});
  g.append(node("circle",{cx:x,cy:y,r:20,class:"color-"+colors[i]}));
  const t=node("text",{x,y:y+4,"text-anchor":"middle"});
  t.textContent=names[i]+":"+colors[i];g.append(t);svg.append(g);
 });
}
function receipt(r){return r.links.length+" edges · chromatic number "+r.count+
 " · "+r.coloring.map((c,i)=>names[i]+":"+c).join(" ");}
function conflictText(r){
 return "Trial conflicts: "+r.trialConflicts.length+
  (r.trialConflicts.length?" · "+r.trialConflicts.map(label).join(", "):" · proper coloring");
}
function table(r){
 $("rows").replaceChildren();
 for(let i=0;i<5;i++){
  const tr=document.createElement("tr");
  for(const val of [names[i],r.coloring[i],applied.trial[i]]){
   const td=document.createElement("td");td.textContent=val;tr.append(td);
  }
  $("rows").append(tr);
 }
}
function sync(){
 pairs.forEach((_,i)=>{$("edge-"+i).checked=Boolean(draft.mask&(1<<i));});
 names.forEach((_,i)=>{$("color-"+i).value=String(draft.trial[i]);});
}
function refresh(message){
 const a=inspect(applied),d=inspect(draft);
 draw("exact",a.links,a.coloring);draw("trial",a.links,applied.trial,a.trialConflicts);
 draw("draft",d.links,d.coloring);
 table(a);text("applied-receipt",receipt(a));text("conflict-receipt",conflictText(a));
 text("draft-receipt",receipt(d)+" · "+conflictText(d));
 $("apply").disabled=equal(applied,draft);$("undo").disabled=history.length===0;
 text("history",history.length);text("status",message);
}
pairs.forEach((p,i)=>{
 const l=document.createElement("label"),input=document.createElement("input");
 input.type="checkbox";input.id="edge-"+i;
 input.addEventListener("change",()=>{
  draft.mask=input.checked?draft.mask|(1<<i):draft.mask&~(1<<i);refresh("Draft edge changed");
 });
 l.append(input,document.createTextNode(label(p)));$("edges").append(l);
});
names.forEach((name,i)=>{
 const l=document.createElement("label"),select=document.createElement("select");
 l.textContent=name;select.id="color-"+i;
 for(let c=1;c<=5;c++){
  const o=document.createElement("option");o.value=String(c);o.textContent=c;select.append(o);
 }
 select.addEventListener("change",()=>{draft.trial[i]=Number(select.value);refresh("Trial drafted");});
 l.append(select);$("colors").append(l);
});
presets.forEach((p,i)=>{
 const b=document.createElement("button");b.id="preset-"+i;
 b.textContent=["Five-cycle","Complete","Edgeless","Path"][i];
 b.addEventListener("click",()=>{draft=clone(p);sync();refresh("Preset drafted");});
 $("presets").append(b);
});
$("apply").addEventListener("click",()=>{
 ({applied,history}=commit(applied,draft,history));refresh("Applied");
});
$("undo").addEventListener("click",()=>{
 ({applied,history}=undo(applied,history));draft=clone(applied);sync();refresh("Undone");
});
$("reset").addEventListener("click",()=>{
 applied=clone(initial);draft=clone(initial);history=[];sync();refresh("Reset");
});
sync();refresh("Ready");
