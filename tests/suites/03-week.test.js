// Blueprint · Week: the board, the full-width panel, moving, carrying,
// priorities, tags, the filter, the time sort, and ✓ Done this week.
const I=(t,id,done,extra)=>Object.assign({id:id,text:t,done:!!done},extra||{}), E={text:'',done:false};
const MON='2026-12-07', TUE='2026-12-08', WED='2026-12-09', THU='2026-12-10', SUN='2026-12-06';
module.exports={ name:'Blueprint · Week board and panel', async run(t){
  await t.open('/index.html',{schema:'ctt-1',lastEdit:1,journal:{projects:[]},
    weeks:{[SUN]:{focus:[{text:'Sharepoint',done:true},{text:'Family time',done:false}]}},
    timecard:{days:{
      [MON]:{dayStart:'08:00',codes:[],entries:[],win:[I('FSI TB Import','m1',1),I('CSL Receipt','m2'),I('RMG Checklist','m3'),I('Brandon checkin','m4'),I('2p - Joelle gifts','m5'),I('Lunch','m6',1),I('UKG time off','m7')]},
      [TUE]:{dayStart:'08:00',codes:[],entries:[],win:[E,I('Tue two','t2'),E,I('Tue extra','t4')]},
      [THU]:{dayStart:'08:00',codes:[],entries:[],win:[I('Thu one','h1'),I('Thu two','h2'),I('Thu three','h3')]} }},
    blocks:{[MON]:[{id:'bl',s:780,e:840,text:'Lunch',ref:'m6'},{id:'bu',s:600,e:630,text:'UKG time off',ref:'m7'}]}});
  await t.ev(a=>{ switchMain('blueprint'); weekAnchor=a; setBpMode('week'); },MON); await t.sleep(250);
  const mark=async(text,k)=>{ await t.ev(([x,k])=>{ const r=[...document.querySelectorAll('#wbMorePanel .wbm-row')].find(r=>r.querySelector('input').value===x); if(r) r.dataset.t=k; },[text,k]); return '#wbMorePanel .wbm-row[data-t="'+k+'"]'; };
  const win=d=>t.ev(x=>(db.timecard.days[x]||{win:[]}).win.map(w=>w.text+(w.done?'*':'')),d);

  t.ok(await t.ev(()=>document.querySelectorAll('.wb-day').length===7&&[...document.querySelectorAll('.wb-day')].every(c=>c.querySelectorAll('.wb-slot').length===3)), 'seven day columns, three slots each');
  t.eq(await t.ev(()=>[...document.querySelectorAll('.wb-more-btn')].map(b=>b.textContent.replace(/[▸▾]\s*/,'').trim())),['more','4 more','1 more','more','more','more','more'], 'each day shows its more count');
  await t.click(`.wb-day[data-ds="${MON}"] .wb-more-btn`);
  t.ok(await t.ev(()=>document.querySelectorAll('#wbMorePanel .wbm-row.three').length===3&&document.querySelectorAll('#wbMorePanel .wbm-row:not(.three)').length===4), 'Monday’s panel: the three, then its 4 more, across the full width');
  // typing mirrors live between panel and column
  await t.click('#wbMorePanel input[data-wb="'+MON+':1"]'); await t.press('End'); await t.type(' & Accruals');
  t.ok(await t.ev(d=>document.querySelector('.wb-day[data-ds="'+d+'"] input[data-wb="'+d+':1"]').value==='CSL Receipt & Accruals',MON), 'typing in the panel shows in the column as you type');
  // move an unchecked more item to Wednesday
  await t.click((await mark('Brandon checkin','br'))+' .wbm-chip:nth-child(4)');
  t.ok((await win(WED)).includes('Brandon checkin')&&!(await win(MON)).includes('Brandon checkin'), 'a day chip moves an unchecked item (Mon → Wed)');
  // carry a checked one: copy, unchecked, original stays
  await t.click((await mark('Lunch','lu'))+' .wbm-chip:nth-child(3)');
  t.ok((await win(TUE)).includes('Lunch')&&(await win(MON)).includes('Lunch*'), 'a checked item carries: an unchecked copy on Tue, still checked on Mon');
  await t.click((await mark('Lunch','lu2'))+' .wbm-chip:nth-child(3)');
  t.eq((await win(TUE)).filter(x=>x==='Lunch').length,1, 'carrying it again doesn’t pile up a duplicate');
  // priorities
  await t.click((await mark('UKG time off','uk'))+' .wbm-pri button:nth-child(2)');
  t.eq(await win(MON),['FSI TB Import*','UKG time off','RMG Checklist','2p - Joelle gifts','Lunch*','CSL Receipt & Accruals'], '② on a more item swaps it with #2 (the old #2 drops into its spot in more)');
  await t.ev(()=>{ const r=document.querySelectorAll('#wbMorePanel .wbm-row.three')[1]; r.dataset.t='p2'; });
  await t.click('#wbMorePanel .wbm-row[data-t="p2"] .wbm-pri button.on');
  t.eq(await win(MON),['FSI TB Import*','','RMG Checklist','UKG time off','2p - Joelle gifts','Lunch*','CSL Receipt & Accruals'], 'tapping its lit ② sends it back to the top of more; #2 opens');
  // tags + filter + sort
  t.eq(await t.ev(()=>[...document.querySelectorAll('#wbMorePanel .wbm-filter')[0].querySelectorAll('button')].map(b=>b.textContent)),['All 4','Work 3','Personal 1'], 'the More line counts All / Work / Personal (“2p - …” reads as personal)');
  await t.click('#wbMorePanel .wbm-filter button:nth-child(3)');
  t.eq(await t.ev(()=>[...document.querySelectorAll('#wbMorePanel .wbm-row:not(.three) input')].map(i=>i.value)),['2p - Joelle gifts'], 'Personal shows only the personal item; the three stay');
  await t.click('#wbMorePanel .wbm-filter button:nth-child(1)');
  await t.click((await mark('CSL Receipt & Accruals','cs'))+' .wbm-tag button:nth-child(2)');
  t.ok(await t.ev(d=>db.timecard.days[d].win.find(w=>w.id==='m2').tag==='p',MON), 'P tags an item personal');
  await t.click('#wbMorePanel .wbm-sub.has-filter .wbm-filter:last-child button');
  t.eq(await t.ev(()=>[...document.querySelectorAll('#wbMorePanel .wbm-row:not(.three) input')].map(i=>i.value)[0]),'UKG time off', '⏱ by time puts the scheduled item first');
  t.ok(await t.ev(()=>[...document.querySelectorAll('#wbMorePanel .wbm-row')].some(r=>r.querySelector('input').value==='UKG time off'&&/10 AM/.test((r.querySelector('.wbm-time')||{}).textContent||''))), 'a scheduled item shows its time');
  // ✕ and add
  await t.click((await mark('2p - Joelle gifts','jg'))+' .wbm-x');
  t.ok(!(await win(MON)).includes('2p - Joelle gifts'), '✕ removes an item');
  await t.click('#wbMorePanel .wb-add'); await t.type('Call the bank'); await t.press('Enter');
  t.ok((await win(MON)).includes('Call the bank'), '“+ add” adds to the day’s more');
  // ⋯ menu on a column item
  await t.click(`.wb-day[data-ds="${THU}"] .wb-slot:nth-of-type(1) .wb-opt`);
  t.ok(await t.ev(()=>/Move to Fri/.test(document.getElementById('wbMenu').textContent)), 'the ⋯ menu offers moves a day either way');
  await t.click('#wbMenu button:nth-child(2)');
  t.ok((await win('2026-12-11')).includes('Thu one'), '⋯ → Move to Fri works');
  // ✓ Done this week
  await t.click('#bpDoneBtn');
  t.eq(await t.ev(()=>[...document.querySelectorAll('#doneBody .done-item .tx')].map(x=>x.textContent)),['Sharepoint','FSI TB Import','Lunch'], '✓ Done this week lists the week focus and checked items, by day');
  t.ok(await t.ev(()=>[...document.querySelectorAll('#doneBody .done-item .tx')].every(x=>getComputedStyle(x).textDecorationLine==='none')), 'no strikethrough there');
  await t.ev(()=>{ window.__copied=null; window.copyText=x=>{ window.__copied=x; }; });
  await t.click('#doneModalBg .modal-actions button:last-child');
  t.ok(/^Week of Dec 6\n\nWeek focus\n- Sharepoint\n\nMonday, Dec 7\n- FSI TB Import\n- Lunch$/.test(await t.ev(()=>window.__copied)), 'Copy list gives a paste-ready text list');
  await t.click('#doneModalBg .modal-actions button:first-child');
  // reload keeps it all
  await t.page.reload(); await t.sleep(300);
  t.ok((await win(WED)).includes('Brandon checkin')&&(await win(MON)).includes('Call the bank'), 'everything survives a reload');
  await t.ev(a=>{ switchMain('blueprint'); weekAnchor=a; setBpMode('week'); wbToggleMore(a); },MON); await t.sleep(200); await t.shot('week-panel');
} };
