// Data: the app boots on empty storage, on OLD-shaped data (the load-bearing
// migration check from CLAUDE.md), and keeps what it doesn't know about.
const I=(t,id,done,extra)=>Object.assign({id:id,text:t,done:!!done},extra||{});
module.exports={ name:'Data · boot, defaults, migrations', async run(t){
  await t.open('/index.html',null);
  const fresh=await t.ev(()=>JSON.parse(localStorage.getItem('ctt_v1')||'null')||db);
  t.ok(fresh.schema==='ctt-1', 'a fresh boot carries the schema version ctt-1');
  t.ok(['scratch','blocks','weeks','primes','closing','intentions'].every(k=>k in fresh)&&fresh.scratch.cells&&fresh.primes.solved, 'a fresh boot has every default (scratch, blocks, weeks, primes, closing, intentions)');

  // legacy-shaped: none of the later defaults, a field the app doesn't know, and a day with notes
  const today=await t.ev(()=>todayStr());
  await t.open('/index.html',{ schema:'ctt-1', lastEdit:1, zCanary:'keep me',
    journal:{projects:[]}, timecard:{days:{[today]:{dayStart:'08:00',codes:[],entries:[],win:[I('One','a'),{text:'',done:false},{text:'',done:false}],note:'call the bank\nbuy stamps'}}} });
  const d=await t.ev(()=>db);
  t.ok(d.scratch&&d.scratch.cells&&d.blocks&&d.weeks&&d.primes&&d.primes.solved, 'old data boots and gains the later defaults');
  t.ok(d.zCanary==='keep me', 'a field the app doesn’t know survives (so a newer sibling’s data is never dropped)');
  const texts=d.timecard.days[today].win.map(w=>w.text);
  t.ok(texts.includes('call the bank')&&texts.includes('buy stamps')&&d.timecard.days[today].noteMoved==='call the bank\nbuy stamps', 'old free-form notes became items, line by line, and the move is recorded');
  await t.page.reload(); await t.sleep(300);
  t.eq(await t.ev(d=>db.timecard.days[d].win.filter(w=>w.text==='buy stamps').length,today),1, 'the notes move never repeats on a reload');

  // optional item fields (id, tag) and block links ride along untouched
  await t.open('/index.html',{schema:'ctt-1',lastEdit:1,journal:{projects:[]},timecard:{days:{[today]:{dayStart:'08:00',codes:[],entries:[],win:[I('Tagged','x',false,{tag:'p'})]}}},blocks:{[today]:[{id:'b',s:540,e:570,text:'Tagged',ref:'x'}]}});
  await t.ev(()=>{ save(); }); await t.page.reload(); await t.sleep(300);
  const x=await t.ev(d=>({w:db.timecard.days[d].win[0],b:db.blocks[d][0]}),today);
  t.ok(x.w.tag==='p'&&x.w.id==='x'&&x.b.ref==='x', 'item ids, tags and block links survive save and reload');
  t.ok(await t.ev(()=>Object.keys(localStorage).every(k=>/^ctt_/.test(k))), 'it only writes its own storage keys (ctt_…)');
} };
