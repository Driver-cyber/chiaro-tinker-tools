#!/usr/bin/env node
/* =====================================================================
   CTT test harness — one command runs every check:   cd tests && npm test
   (just some suites:  npm test -- closing scratch)

   - Serves ../src on a local port (no Python, no build), exactly the files
     Cloudflare publishes.
   - Each suite in suites/*.test.js gets a fresh browser context (clean
     localStorage) and drives the app with REAL input (mouse, keyboard)
     through Playwright, then asserts with t.ok().
   - Any uncaught page error fails its suite: "no errors" is always a check.
   - Screenshots from t.shot() land in tests/artifacts/ (git-ignored).
   On a new machine:  npm install && npx playwright install chromium
   ===================================================================== */
const http=require('http'), fs=require('fs'), path=require('path');
const ROOT=path.resolve(process.env.CTT_SRC||path.join(__dirname,'..','src')),   // CTT_SRC: point at another copy (e.g. to prove a check catches a planted bug)
 ART=path.join(__dirname,'artifacts');
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.jpg':'image/jpeg'};
// CTT_CSP=tauri serves every page under the desktop app's exact Content-Security-Policy
// (read from src-tauri/tauri.conf.json), so the whole suite proves the policy blocks nothing CTT needs.
const CSP=process.env.CTT_CSP==='tauri'?JSON.parse(fs.readFileSync(path.join(__dirname,'..','src-tauri','tauri.conf.json'),'utf8')).app.security.csp:null;
function serve(){ return new Promise(res=>{ const srv=http.createServer((req,rsp)=>{
    let p=decodeURIComponent(req.url.split('?')[0]); if(p.endsWith('/')) p+='index.html';
    const f=path.join(ROOT,p); if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){ rsp.writeHead(404); return rsp.end('not found'); }
    const hd={'Content-Type':TYPES[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'}; if(CSP&&f.endsWith('.html')) hd['Content-Security-Policy']=CSP; rsp.writeHead(200,hd); fs.createReadStream(f).pipe(rsp); });
  srv.listen(0,'127.0.0.1',()=>res(srv)); }); }

(async()=>{
  const { chromium }=require('playwright');
  const filters=process.argv.slice(2).map(s=>s.toLowerCase());
  const files=fs.readdirSync(path.join(__dirname,'suites')).filter(f=>f.endsWith('.test.js')).sort()
    .filter(f=>!filters.length||filters.some(q=>f.toLowerCase().includes(q)));
  fs.mkdirSync(ART,{recursive:true});
  const srv=await serve(), base='http://127.0.0.1:'+srv.address().port;
  const opts={}; if(process.env.CHROMIUM_PATH) opts.executablePath=process.env.CHROMIUM_PATH;
  const browser=await chromium.launch(opts);
  let total=0, failed=0; const failures=[];
  for(const file of files){
    const suite=require(path.join(__dirname,'suites',file));
    const ctx=await browser.newContext({viewport:suite.viewport||{width:1440,height:1100},timezoneId:'America/Los_Angeles',...(suite.context||{})});
    const page=await ctx.newPage(); const errors=[];
    page.on('pageerror',e=>errors.push(String(e&&e.message||e)));
    page.on('dialog',d=>d.dismiss().catch(()=>{}));
    page.on('console',m=>{ if(CSP&&/Content Security Policy/i.test(m.text())) errors.push('CSP: '+m.text().slice(0,160)); });   // a blocked script, style or handler fails the suite
    let n=0, bad=0;
    const t={ page, base,
      ok(cond,msg){ n++; total++; if(cond) console.log('  \x1b[32m✓\x1b[0m '+msg); else { bad++; failed++; failures.push(file+': '+msg); console.log('  \x1b[31m✗ '+msg+'\x1b[0m'); } },
      eq(a,b,msg){ const pass=JSON.stringify(a)===JSON.stringify(b); this.ok(pass,msg+(pass?'':'  (got '+JSON.stringify(a)+', want '+JSON.stringify(b)+')')); },
      ev(fn,arg){ return page.evaluate(fn,arg); },
      sleep(ms){ return page.waitForTimeout(ms); },
      // open a page of the site with a known db (or a clean one): the app boots on it
      async open(p,seed,key){ await page.goto(base+(p||'/index.html')); await page.evaluate(([s,k])=>{ localStorage.clear(); if(s) localStorage.setItem(k||'ctt_v1',JSON.stringify(s)); },[seed||null,key||null]);
        await page.goto(base+(p||'/index.html')); await page.waitForTimeout(400); },
      async click(sel){ await page.locator(sel).first().click(); await page.waitForTimeout(120); },
      async drag(x1,y1,x2,y2,steps){ await page.mouse.move(x1,y1); await page.mouse.down(); await page.mouse.move(x2,y2,{steps:steps||8}); await page.mouse.up(); await page.waitForTimeout(200); },
      async box(sel){ return page.locator(sel).first().boundingBox(); },
      async type(text){ await page.keyboard.type(text,{delay:8}); },
      async press(k){ await page.keyboard.press(k); await page.waitForTimeout(80); },
      async shot(name){ await page.screenshot({path:path.join(ART,name+'.png')}); } };
    console.log('\n\x1b[1m'+(suite.name||file)+'\x1b[0m');
    try{ await suite.run(t); }
    catch(e){ bad++; failed++; total++; failures.push(file+': crashed — '+(e&&e.message||e)); console.log('  \x1b[31m✗ suite crashed: '+(e&&e.stack||e)+'\x1b[0m'); }
    t.ok(errors.length===0,'no uncaught page errors'+(errors.length?': '+errors.join(' | '):''));
    await ctx.close();
  }
  await browser.close(); srv.close();
  if(CSP) console.log('\n(ran under the desktop app’s Content-Security-Policy)');
  console.log('\n'+(failed?'\x1b[31m':'\x1b[32m')+(total-failed)+' passed, '+failed+' failed\x1b[0m'+(failed?'\n  '+failures.join('\n  '):''));
  process.exit(failed?1:0);
})().catch(e=>{ console.error(e); process.exit(1); });
