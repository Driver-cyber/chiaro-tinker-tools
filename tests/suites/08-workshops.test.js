// The workshop apps open cleanly; Pips counts a day.
module.exports={ name:'Workshops · Pips, Sandwich Tour, Gertie', viewport:{width:390,height:844}, async run(t){
  await t.page.goto(t.base+'/pips/'); await t.ev(()=>localStorage.clear()); await t.page.goto(t.base+'/pips/'); await t.sleep(500);
  t.ok(await t.ev(()=>/Day 1 is ready/.test(document.getElementById('counter').textContent)&&document.querySelectorAll('#stage .b1').length===1), 'Pips: a fresh start offers Day 1');
  await t.click('#stage .b1'); await t.sleep(1100);
  t.ok(await t.ev(()=>JSON.parse(localStorage.getItem('pips-v1')).days.length===1&&!!document.querySelector('#stage .summary')), 'Pips: popping it counts today');
  await t.page.goto(t.base+'/sandwich-tour/'); await t.sleep(500);
  t.ok(await t.ev(()=>document.title.length>0&&document.body.innerText.length>20), 'Sandwich Tour opens');
  await t.page.goto(t.base+'/gertie/'); await t.sleep(500);
  t.ok(await t.ev(()=>document.title.length>0&&document.body.innerText.length>20), 'Gertie opens');
} };
