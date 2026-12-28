// The scratch sheet: formulas, errors, + formulas, keyboard pointing, Escape, layout.
module.exports={ name:'Scratch sheet', async run(t){
  await t.open('/index.html',{schema:'ctt-1',lastEdit:1,journal:{projects:[]},timecard:{days:{}},scratch:{cells:{B2:'70.80',B3:'25',B4:'5',B5:'60',C2:'2',D2:'3'}}});
  await t.click('.maintab.pocket');
  const val=r=>t.ev(r=>_scEls[r].value,r), cell=r=>t.ev(r=>db.scratch.cells[r],r);
  t.ok(await val('B2')==='70.80'&&await val('B3')==='25.00', 'numbers display with two decimals');
  t.ok(await t.ev(()=>[...document.querySelectorAll('table.scratch td')].slice(0,16).every(td=>Math.abs(td.querySelector('input').getBoundingClientRect().width-td.clientWidth)<1.5)), 'every input fills its cell');
  await t.click('input[data-ref="B7"]'); await t.type('+'); await t.press('ArrowUp');
  t.ok(await val('B7')==='+B6'&&await t.ev(()=>document.activeElement.dataset.ref==='B7'), '“+” then ↑ points at B6 and stays in B7');
  await t.press('ArrowUp'); await t.type('+'); await t.press('ArrowUp');
  t.ok(await val('B7')==='+B5+B4', '+ ↑ ↑ + ↑ builds +B5+B4 (pointing continues)');
  await t.press('Enter');
  t.ok(await cell('B7')==='=+B5+B4'&&await val('B7')==='65.00'&&await t.ev(()=>document.activeElement.dataset.ref==='B8'), 'Enter stores =+B5+B4, shows 65.00, moves down');
  await t.click('input[data-ref="B9"]'); await t.type('=SUM('); for(let i=0;i<4;i++) await t.press('ArrowUp'); await t.type(':'); for(let i=0;i<3;i++) await t.press('ArrowUp'); await t.type(')'); await t.press('Enter');
  t.ok(await cell('B9')==='=SUM(B5:B2)'&&await val('B9')==='160.80', 'ranges by arrows: =SUM(B5:B2) → 160.80');
  await t.click('input[data-ref="E2"]'); await t.type('-'); await t.press('ArrowLeft'); await t.press('ArrowLeft'); await t.type('*'); await t.press('ArrowLeft'); await t.press('Enter');
  t.ok(await cell('E2')==='=-C2*B2'&&await val('E2')==='-141.60', '− formulas and sideways pointing: =-C2*B2 → -141.60');
  await t.click('input[data-ref="A1"]'); await t.type('- call the bank'); await t.press('Enter'); await t.type('-5'); await t.press('Enter');
  t.ok(await cell('A1')==='- call the bank'&&await val('A2')==='-5.00', 'dash-led text stays text; -5 stays a number');
  for(const [r,f,want] of [['F1','=F1','#CYCLE'],['F2','=1/0','#DIV0'],['F3','=Z9','#ERR'],['F4','=AVG(B2:B5)','40.20'],['F5','=MAX(B2,B3)*2','141.60']]){ await t.click('input[data-ref="'+r+'"]'); await t.type(f); await t.press('Enter'); t.ok(await val(r)===want, f+' → '+want); }
  await t.click('input[data-ref="C5"]'); await t.type('99'); await t.press('Escape');
  t.ok(await val('C5')===''&&await t.ev(()=>document.getElementById('scratchOver').classList.contains('open')), 'Escape mid-edit abandons it and keeps the sheet open');
  await t.press('Escape');
  t.ok(await t.ev(()=>!document.getElementById('scratchOver').classList.contains('open')), 'a second Escape closes the sheet');
  await t.page.reload(); await t.sleep(300);
  t.ok(await t.ev(()=>db.scratch.cells.B7==='=+B5+B4'&&db.scratch.cells.B9==='=SUM(B5:B2)'), 'formulas survive a reload');
} };
