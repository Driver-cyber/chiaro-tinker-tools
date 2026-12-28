// Blueprint · Day map: quick adds, sketching, dropping cards, moving and
// stretching, one name per item, the Now card, Copy Day Map.
const I=(t,id,done)=>({id:id,text:t,done:!!done});
module.exports={ name:'Blueprint · Day map', viewport:{width:1440,height:1400}, async run(t){
  await t.open('/index.html',null); const D=await t.ev(()=>dayPlus(todayStr(),3));   // a day ahead: quick adds start from 9 AM there
  await t.open('/index.html',{schema:'ctt-1',lastEdit:1,journal:{projects:[]},timecard:{days:{[D]:{dayStart:'08:00',codes:[],entries:[],win:[I('Card one','c1'),I('RMG review','r'),{text:'',done:false},I('Jenny Teamflect','j')]}}},
    blocks:{[D]:[{id:'bj',s:570,e:615,text:'Jenny Teamflect',ref:'j'},{id:'br',s:615,e:675,text:'RMG review',ref:'r'}]}});
  await t.ev(d=>{ switchMain('blueprint'); openDayMap(d); },D); await t.sleep(300);
  const blk=x=>t.ev(([d,x])=>JSON.stringify(db.blocks[d].filter(b=>b.text===x).map(b=>[b.s,b.e])),[D,x]);
  const yAt=m=>t.ev(m=>{ const c=document.querySelector('#dmGrid .dm-col').getBoundingClientRect(); return [c.left+c.width/2, c.top+(m-dmR0)*DM_PPM]; },m);
  // quick adds
  t.eq(await t.ev(()=>['dmBreakBtn','dmLunchBtn','dmClosingBtn','dmQ30Btn','dmQ60Btn'].map(i=>document.getElementById(i).textContent.trim())),['☕ Break','🍽 Lunch','🌙 Closing','+ 30','+ 60'], 'five quick adds in the header');
  await t.click('#dmBreakBtn'); t.eq(await blk('Break'),'[[540,555]]', '☕ Break: 15 min at 9:00');
  await t.click('#dmLunchBtn'); t.eq(await blk('Lunch'),'[[675,735]]', '🍽 Lunch: the first full free hour (11:15)');
  await t.click('#dmClosingBtn'); t.eq(await blk('Closing'),'[[555,570]]', '🌙 Closing: the 9:15 gap');
  await t.click('#dmQ30Btn'); t.ok(await t.ev(d=>{ const b=db.blocks[d].find(b=>b.text===''&&b.e-b.s===30); return b&&b.s===735&&dmSel&&dmSel.id===b.id; },D), '+ 30: a blank half hour, selected for the timer');
  t.ok(await t.ev(()=>/Start timer · 30 min/.test(document.body.innerText)), '▶ Start timer · 30 min is one click away');
  // one name per item
  await t.ev(d=>editBlock(d,'bj'),D); await t.page.keyboard.press('Control+A'); await t.type('Jenny & Teamflect'); await t.press('Enter');
  t.ok(await t.ev(d=>db.timecard.days[d].win.find(w=>w.id==='j').text==='Jenny & Teamflect',D), 'renaming a linked block renames its item');
  t.ok(await t.ev(()=>[...document.querySelectorAll('#dmTray .dm-tcard')].some(c=>/Jenny & Teamflect/.test(c.textContent))), 'the list on the left follows');
  await t.ev(d=>{ db.timecard.days[d].win.find(w=>w.id==='r').text='RMG review + notes'; save(); renderDayMap(); },D);
  t.ok(await t.ev(()=>document.querySelector('#dmGrid .dm-item.blk[data-id="br"] .dm-title').textContent==='RMG review + notes'), 'an item renamed elsewhere shows on its block');
  const b30=await t.ev(d=>db.blocks[d].find(b=>b.text===''&&b.e-b.s===30).id,D);
  await t.ev(([d,id])=>editBlock(d,id),[D,b30]); await t.type('Draft the memo'); await t.press('Enter');
  t.ok(await t.ev(([d,id])=>{ const b=db.blocks[d].find(x=>x.id===id); const it=db.timecard.days[d].win.find(w=>w.id===b.ref); return !!it&&it.text==='Draft the memo'; },[D,b30]), 'naming a blank block makes it an item, linked');
  t.ok(await t.ev(d=>!db.timecard.days[d].win.some(w=>/^(Break|Lunch|Closing)$/.test(w.text)),D), 'Break, Lunch and Closing stay plain blocks');
  // sketch by dragging across empty hours
  let [x,y1]=await yAt(900); let [,y2]=await yAt(960);
  await t.drag(x,y1,x,y2);
  t.ok(await t.ev(d=>db.blocks[d].some(b=>b.s===900&&b.e===960)&&document.activeElement.tagName==='INPUT',D), 'dragging across empty hours sketches 3–4 PM and opens its name');
  await t.type('Gym'); await t.press('Enter');
  t.ok(await t.ev(d=>db.timecard.days[d].win.some(w=>w.text==='Gym'),D), 'naming the sketch adds it to the list');
  // drop a tray card on the hours
  const card=await t.box('#dmTray .dm-tcard[data-id="c1"]'); const [cx,cy]=await yAt(1020);
  await t.drag(card.x+card.width/2,card.y+card.height/2,cx,cy,12);
  t.ok(await t.ev(d=>{ const b=db.blocks[d].find(b=>b.ref==='c1'); return b&&b.e-b.s===30&&b.s>=1005&&b.s<=1035; },D), 'dragging a card onto 5 PM makes a linked 30-minute block');
  // move, stretch bottom, stretch top
  const gid=await t.ev(d=>db.blocks[d].find(b=>b.text==='Gym').id,D);
  let g=await t.box(`#dmGrid .dm-item.blk[data-id="${gid}"]`);
  await t.drag(g.x+g.width*0.4,g.y+g.height/2,g.x+g.width*0.4,g.y+g.height/2+48);
  t.ok(await t.ev(([d,id])=>{ const b=db.blocks[d].find(b=>b.id===id); return b.s===960&&b.e===1020; },[D,gid]), 'dragging a block’s middle moves it an hour');
  g=await t.box(`#dmGrid .dm-item.blk[data-id="${gid}"]`);
  await t.drag(g.x+g.width*0.4,g.y+g.height-5,g.x+g.width*0.4,g.y+g.height-5+24);
  t.ok(await t.ev(([d,id])=>db.blocks[d].find(b=>b.id===id).e===1050,[D,gid]), 'its bottom edge stretches it');
  g=await t.box(`#dmGrid .dm-item.blk[data-id="${gid}"]`);
  await t.drag(g.x+g.width*0.4,g.y+6,g.x+g.width*0.4,g.y+6-24);
  t.ok(await t.ev(([d,id])=>db.blocks[d].find(b=>b.id===id).s===930,[D,gid]), 'its top edge stretches it earlier');
  // Now card, Copy Day Map, ✕
  await t.ev(d=>{ dmSel={kind:'blk',id:'bj'}; renderDayMap(); },D); await t.sleep(120);
  t.ok(await t.ev(()=>/Jenny & Teamflect/.test(document.body.innerText.split('Start timer')[0].slice(-400))), 'the Now card shows the selected block’s item name');
  t.ok(await t.ev(()=>{ let got=''; const f0=showCopy; showCopy=(a,p)=>{ got=p; }; copyDayMap(); showCopy=f0; return /Jenny & Teamflect/.test(got)&&/Draft the memo/.test(got); }), 'Copy Day Map uses the current names');
  await t.ev(id=>document.querySelector('#dmGrid .dm-item.blk[data-id="'+id+'"] .dm-x').click(),gid); await t.sleep(120);
  t.ok(await t.ev(([d,id])=>!db.blocks[d].some(b=>b.id===id)&&db.timecard.days[d].win.some(w=>w.text==='Gym'),[D,gid]), '✕ removes a block; its item stays');
  await t.shot('day-map');
} };
