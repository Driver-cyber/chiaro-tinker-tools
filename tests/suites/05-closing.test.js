// Closing: folded lists, check off, send one / send all, the next workday's three.
const I=(t,id,done)=>({id:id,text:t,done:!!done});
module.exports={ name:'Closing', viewport:{width:1440,height:1000}, async run(t){
  await t.open('/index.html',null);
  const T=await t.ev(()=>todayStr()), N=await t.ev(()=>nextWorkday(todayStr()));
  await t.open('/index.html',{schema:'ctt-1',lastEdit:1,journal:{projects:[]},timecard:{days:{
    [T]:{dayStart:'08:00',codes:[],entries:[],win:[I('Check run','a',1),I('RMG Nov USB Rec','b'),I('Lunch','c',1),I('CSL AR review','d'),I('BR Checkin','e'),I('Pick up dry cleaning','f')]},
    [N]:{dayStart:'08:00',codes:[],entries:[],win:[I('Already planned','z'),{text:'',done:false},{text:'',done:false},I('waiting','y')]} }}});
  await t.click('.maintab[data-m="closing"]'); await t.sleep(300);
  t.ok(await t.ev(()=>/reward of a thing well done/.test(document.querySelector('.close-title').textContent)), 'Emerson heads the room');
  t.ok(await t.ev(()=>!document.querySelector('#closeLedger .close-row')&&document.querySelectorAll('#closeLedger .close-sum').length===2), 'Done today and Still open start folded, one line each');
  t.ok(await t.ev(()=>/Still open ?· 4 ?▸/.test(document.querySelectorAll('#closeLedger .close-tog')[1].textContent)&&/Send all 4 to/.test(document.querySelector('#closeLedger .close-act').textContent)), '“Still open · 4 ▸” with Send all beside it');
  const lastIn=await t.page.locator('#closeLedger .close-three input').nth(2).boundingBox(), enough=await t.box('.close-enough .ck');
  t.ok(lastIn.y+lastIn.height<=1000&&enough.y+enough.height<=1000, 'the next workday’s three and “It was enough.” fit without scrolling');
  t.ok(await t.ev(()=>['2026-12-11','2026-12-12'].every(d=>nextWorkday(d)==='2026-12-14')&&nextWorkday('2026-12-09')==='2026-12-10'), 'the next workday skips the weekend');
  await t.click('#closeLedger .close-sec:nth-child(2) .close-tog');
  t.ok(await t.ev(()=>document.querySelectorAll('#closeLedger .close-sec:nth-child(2) .close-row').length===4), 'tapping “Still open” unfolds the list');
  await t.ev(()=>{ const r=[...document.querySelectorAll('#closeLedger .close-row')].find(r=>/BR Checkin/.test(r.textContent)); r.dataset.t='br'; });
  await t.click('#closeLedger .close-row[data-t="br"] .ck'); await t.sleep(900);
  t.ok(await t.ev(d=>db.timecard.days[d].win.find(w=>w.id==='e').done===true,T), 'checking one off here checks it on the Blueprint');
  await t.ev(()=>{ const r=[...document.querySelectorAll('#closeLedger .close-row')].find(r=>/RMG Nov USB Rec/.test(r.textContent)); r.dataset.t='rmg'; });
  await t.click('#closeLedger .close-row[data-t="rmg"] .close-carry');
  t.ok(await t.ev(([a,b])=>db.timecard.days[a].win[1].text===''&&db.timecard.days[b].win[1].text==='RMG Nov USB Rec'&&db.timecard.days[b].win[1].id==='b',[T,N]), 'its → sends #2 to the next workday’s empty #2 (same id)');
  await t.click('#closeLedger .close-act');
  t.ok(await t.ev(([a,b])=>db.timecard.days[a].win.filter(w=>w&&(w.text||'').trim()&&!w.done).length===0&&['CSL AR review','Pick up dry cleaning'].every(x=>db.timecard.days[b].win.some(w=>w.text===x)),[T,N]), 'Send all rolls the rest forward');
  t.ok(await t.ev(()=>/Sent 2 to/.test(document.getElementById('saveStatus').textContent)&&/Clean bench/.test(document.getElementById('closeLedger').textContent)), 'one readable note, and “Clean bench.”');
  await t.ev(()=>{ document.querySelectorAll('#closeLedger .close-three input')[2].dataset.t='third'; });
  await t.click('#closeLedger .close-three input[data-t="third"]'); await t.type('Weekly check run training'); await t.press('Enter');
  t.ok(await t.ev(d=>db.timecard.days[d].win[2].text==='Weekly check run training'&&!!db.timecard.days[d].win[2].id,N), 'typing a third priority writes it to that day’s Blueprint #3');
  await t.click('#closeLedger .close-day button:last-child');
  t.ok(await t.ev(d=>closeTarget===dayPlus(d,1),N), '› steps to the following day');
  await t.click('.close-enough .ck'); await t.sleep(150);
  t.ok(await t.ev(d=>db.closing[d].enough===true,T), '“It was enough.” records the day');
  await t.shot('closing');
} };
