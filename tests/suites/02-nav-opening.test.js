// The rooms, the Opening and the pocket tools.
module.exports={ name:'Nav · Opening · pockets', async run(t){
  const today=await (async()=>{ await t.open('/index.html',null); return t.ev(()=>todayStr()); })();
  await t.open('/index.html',{schema:'ctt-1',lastEdit:1,journal:{projects:[]},timecard:{days:{[today]:{dayStart:'08:00',codes:[],entries:[],win:[{id:'a',text:'First',done:false}]}}}});
  t.eq(await t.ev(()=>[...document.querySelectorAll('.maintabs .maintab')].map(x=>x.textContent)),['Opening','Blueprint','Closing','Journal','Time Card','▦ Scratch'], 'nav: Opening · Blueprint · Closing, then Journal · Time Card · ▦ Scratch');
  t.ok(await t.ev(()=>document.querySelector('.maintab.active').dataset.m==='opening'), 'it opens on the Opening');
  t.ok(await t.ev(()=>!document.getElementById('intentionRows')&&!!document.getElementById('catchIn')&&!!document.getElementById('glanceRows')), 'Opening: Catch it and the week at a glance (no intentions)');
  await t.click('#catchIn'); await t.type('Pick up the dry cleaning'); await t.press('Enter');
  t.ok(await t.ev(d=>{ const w=db.timecard.days[d].win; const it=w[w.length-1]; return it.text==='Pick up the dry cleaning'&&!!it.id&&w.indexOf(it)>=3; },today), 'Catch it puts the line in today’s more on the Blueprint');
  t.ok(await t.ev(()=>/Pick up the dry cleaning/.test(document.getElementById('glanceRows').textContent)&&document.getElementById('catchIn').value===''), 'the week at a glance shows it and the box clears');
  await t.click('.maintab.pocket');
  t.ok(await t.ev(()=>document.getElementById('scratchOver').classList.contains('open')), '▦ Scratch opens the scratch sheet over the room');
  await t.press('Escape');
  t.ok(await t.ev(()=>!document.getElementById('scratchOver').classList.contains('open')), 'Escape puts it away');
  await t.ev(()=>fabToggle(true)); await t.sleep(350);
  t.eq(await t.ev(()=>[...document.querySelectorAll('#fab .fab-lbl')].map(l=>l.textContent)),['Scratch','Bell'], 'the ✦ fan holds Scratch and Bell');
  await t.ev(()=>fabToggle(false));
  for(const m of ['blueprint','closing','journal','timecard','opening']){ await t.ev(x=>switchMain(x),m); await t.sleep(150); }
  t.ok(true, 'every room opens');
} };
