// Time Card: its day stepper (broken by a name clash Nov 30 – Dec 14), and the bell in the page.
module.exports={ name:'Time Card · bell', async run(t){
  await t.open('/index.html',null);
  await t.ev(()=>{ switchMain('timecard'); db.timecard.currentDate='2026-12-14'; renderTimecard(); }); await t.sleep(200);
  await t.click('#main-timecard .datectrl button:first-child');
  t.eq(await t.ev(()=>db.timecard.currentDate),'2026-12-13', '◀ steps back a day');
  await t.click('#main-timecard .datectrl button:nth-of-type(2)');
  t.eq(await t.ev(()=>db.timecard.currentDate),'2026-12-14', '▶ steps forward');
  await t.ev(()=>{ bellSet(1,'A block'); bellStartPause(); bell.endAt=Date.now()+400; }); await t.sleep(1100);
  t.ok(await t.ev(()=>bell.rung&&bellEls().vis.classList.contains('rung')&&!document.getElementById('bellAlarm')), 'the bell rings in the page with its quiet pulse (no takeover outside the pop-out)');
  await t.ev(()=>bellReset());
  t.ok(await t.ev(()=>!bell.rung&&!bell.running), 'Reset settles it');
} };
