const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/graph-colour-register/";
const known=new Set(fs.readdirSync(root,{recursive:true})
  .filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});

async function run(browser,url,width,motion){
  const c=await browser.newContext({viewport:{width,height:900},
    hasTouch:width<=390,reducedMotion:motion});
  const p=await c.newPage(),errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  assert.equal((await p.goto(url)).status(),200);
  const read=id=>p.locator("#"+id).textContent();
  const value=id=>p.locator("#"+id).inputValue();
  const click=async id=>{
    if(width<=390)await p.locator("#"+id).tap();
    else await p.locator("#"+id).click();
  };
  await p.waitForFunction(()=>document.getElementById("rows").children.length===5);
  const colors=id=>p.locator("#"+id+" [data-node]").evaluateAll(a=>a.map(x=>x.dataset.color));
  assert.deepEqual(await colors("exact"),["1","2","1","2","3"]);
  assert.equal(await p.locator("#exact line").count(),5);
  assert.equal(await p.locator("#trial .conflict").count(),1);
  assert.equal(await p.locator("#trial .conflict").getAttribute("data-edge"),"A–E");
  const geometry=await p.locator('#exact [data-edge="A–B"]').evaluate(el=>
    ["x1","y1","x2","y2"].map(k=>el.getAttribute(k)));
  assert.deepEqual(geometry,["120","28","207","92"]);
  assert.match(await read("applied-receipt"),/5 edges · chromatic number 3/);
  assert.equal(await read("conflict-receipt"),"Trial conflicts: 1 · A–E");
  await p.locator("#edge-3").focus();await p.keyboard.press("Space");
  assert.equal(await p.locator("#edge-3").isChecked(),false);
  assert.deepEqual(await colors("draft"),["1","2","1","2","1"]);
  assert.equal(await p.locator("#exact line").count(),5);
  await click("apply");
  assert.equal(await p.locator("#exact line").count(),4);
  assert.equal(await read("conflict-receipt"),"Trial conflicts: 0 · proper coloring");
  assert.match(await read("applied-receipt"),/chromatic number 2/);
  assert.equal(await read("history"),"1");
  await click("undo");assert.equal(await p.locator("#trial .conflict").count(),1);
  await p.locator("#color-4").selectOption("3");await click("apply");
  assert.equal(await p.locator("#trial .conflict").count(),0);
  await click("preset-1");await click("apply");
  assert.equal(await p.locator("#exact line").count(),10);
  assert.deepEqual(await colors("exact"),["1","2","3","4","5"]);
  assert.match(await read("applied-receipt"),/chromatic number 5/);
  await click("preset-2");await click("apply");
  assert.equal(await p.locator("#exact line").count(),0);
  assert.deepEqual(await colors("exact"),["1","1","1","1","1"]);
  assert.match(await read("applied-receipt"),/chromatic number 1/);
  await click("reset");assert.equal(await read("history"),"0");
  assert.equal(await p.locator("#trial .conflict").count(),1);
  const layout=await p.evaluate(()=>({viewport:innerWidth,width:document.documentElement.scrollWidth,
    table:document.querySelector(".tablewrap").clientWidth,
    tableScroll:document.querySelector(".tablewrap").scrollWidth}));
  assert.ok(layout.width<=layout.viewport,JSON.stringify({width,motion,layout}));
  if(width===320)assert.ok(layout.tableScroll>layout.table);
  assert.equal((await p.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await c.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    headless:true,args:["--no-sandbox"]});
  try{
    for(const width of [1280,768,390,320]){
      for(const motion of ["reduce","no-preference"]){
        await run(browser,"http://127.0.0.1:"+server.address().port+prefix,width,motion);
      }
    }
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
