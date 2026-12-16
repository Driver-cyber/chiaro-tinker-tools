# Scratch Sheet — handoff

*A small spreadsheet for checking numbers: written for a fresh Claude session
in another project. It comes from Chiaro Tinker Tools (CTT), a personal
single-file HTML app, where it has been used every day since July 2026 and
refined from real use. Section 8 has the complete working source, copied
straight from CTT. Port that; don't rewrite it from this description.*

---

## 1. What it is (and is deliberately not)

An **8 × 25 grid (A1–H25)** for checking numbers, so you don't have to hold
them in your head. It opens as an **overlay over whatever screen you're on**,
and closes back to it untouched.

- **Text and numbers.** Type them as usual. Commas are fine (`1,234.50`).
- **Formulas.** Start with `=` (or `+` / `-`, Excel-style). They support:
  - `+ - * /` and parentheses;
  - cell refs (`B2`);
  - `SUM / AVG / MIN / MAX` over a range or a list (`=SUM(B2:B9)`,
    `=MAX(A1,B4,C2)`).
- **Accounting display.** Every number shows with thousands commas and two
  decimals (`1,234,567.50`). This is display only; the stored text is what
  you typed.
- **It saves.** Cells persist as **raw strings**. Computed values are never
  stored: every value is recalculated from raw text each time.

**Not a spreadsheet product, on purpose.** There's no formatting, no extra
rows or sheets, no charts, no sorting and no dependency on a library. It's a
paper napkin with a calculator in it. Each time someone wanted more, the
answer was a better napkin, not a bigger one.

## 2. The rules (napkin rules, not Excel rules)

| Situation | Behavior |
|---|---|
| Blank or text cell used in a formula | counts as **0** |
| Bad syntax | `#ERR` |
| Ref outside A1–H25 | `#REF` |
| Division by zero / non-finite | `#DIV0` |
| A formula that refers to itself, directly or indirectly | `#CYCLE` |
| Any error | the **typed text is never lost**; focus the cell and it's there |
| `+5`, `-12`, `-1,200.50` | numbers (stay as typed) |
| `+B6+B5`, `-C2*B2` | formulas, **stored as `=+B6+B5` / `=-C2*B2`** on commit (Excel does the same) |
| `- call the bank` (dash-led text) | stays **text**: it only becomes a formula if it parses as one |

## 3. Keyboard and mouse map

**Moving around** (no formula in progress)

| Key | Does |
|---|---|
| ↑ ↓ | move to the cell above / below (no wrap at the edges) |
| ← → | move sideways **only from the text's edge** (or with the whole value selected, as right after focus); mid-text they move the caret, so editing never fights navigation |
| Enter | commit and move **down** a row |
| Escape (cell edited) | **abandon the edit**, restore the raw value, stay on the sheet |
| Escape (nothing to abandon) | falls through and **closes the sheet** (but an open modal closes first) |

**Pointing** (composing a formula)

"Pointing" is active when the text starts with `=`, `+` or `-` **and** the
caret sits right after `=`, an operator (`+ - * /`), `(`, `,` or `:`.

| Action | Does |
|---|---|
| Arrow key | **inserts a cell ref** instead of leaving the cell; more presses move the pointer and **replace** that ref |
| Typing anything | ends the pointing span |
| Next point after an operator | **continues from the last cell pointed at in this edit**, so `+ ↑ ↑ + ↑` in B7 builds `+B5+B4` (Excel restarts from the active cell; we chose to continue) |
| Click a cell | inserts its ref (consecutive clicks replace it while you hunt); a clicked cell also counts as "last pointed" |
| `(` then arrows, `:` then arrows | builds ranges: `=SUM(` ↑…`:`↑…`)` → `=SUM(B5:B2)` |
| A **finished** formula plus an arrow or click | commits and moves, as Excel does |
| Shift / Ctrl / Alt / Meta plus arrows | never hijacked |

**Seeing what you're doing**

- The **focused cell** gets a 2px accent ring around the whole cell.
- Every cell the formula uses is **outlined** (source highlighting, with
  ranges expanded), and the cell being pointed at gets a **dashed** outline
  and scrolls into view.
- A **composition bar** above the grid mirrors the cell being edited, with
  its ref on the left. Long formulas are written there, and pointing works
  from the bar too. Enter in the bar commits and steps down.

**Clearing:** "Clear sheet" is a **two-tap arm** ("Really clear?" for 2.6s),
not a modal.

## 4. Architecture (why it's built this way)

- **Raw strings in, display out.** Storage is `{ "A1": "70.80", "B7": "=+B5+B4" }`.
  `scDisplay()` computes what to show on every recalculation. Raw is the only
  truth, so there's no stale-value class of bug.
- **A hand-rolled recursive-descent evaluator** (`scEvalExpr`, about 50
  lines): `expr → term → factor`, with unary ±, parentheses, functions, refs
  and numbers. Errors are thrown `{err:'#…'}` objects. Values resolve
  through a callback, so the evaluator itself is pure.
- **Memoised recursive cell values** (`scCellValue`) with a `visiting` set
  for cycle detection. They're recomputed fresh on every `scRecalc()`; at
  200 cells that's instant.
- **Focus shows raw, blur shows computed.** `scRecalc()` **never overwrites
  the cell being edited.**
- **The DOM is built once** (`scratchBuild()`), as a table of `<input>`s keyed
  by ref in `_scEls`. After that, only values and classes change.
- **One persistence seam.** All writes go through `scCommit()` → `save()`. In
  CTT, `save()` is the app's single storage function. Wire it to whatever
  your app uses.

## 5. Lessons learned (each one cost a bug; keep them)

1. **Clear the point span on `input`, not just `keydown`.** IME, autocomplete
   and paste fire `input` with no keydown. Because the programmatic insert
   doesn't fire `input`, pointing still chains.
2. **Escape has two stages.** Escape in a cell used to bubble up and close the
   whole tool, losing the user's place. Abandon the edit first, and only close
   when there's nothing to abandon.
3. **Truncate honestly.** A number too wide for its cell used to clip
   silently: `4,959,665.82` read as `4,959,665.8`, a plausible wrong number,
   which for an accountant is worse than an obvious one. Use
   `text-overflow: ellipsis` so a cut figure shows `…`; the bar shows the
   whole value.
4. **Put the focus ring on the cell, not the input.** Inputs had a fixed
   104px width inside columns the table stretched wider, so the outline drew
   a smaller box inside the cell, and right-aligned numbers stopped short of
   the edge. The fix: `input { width:100%; min-width:104px }` and
   `td:focus-within { box-shadow: inset 0 0 0 2px accent }`.
5. **`+` formulas must not swallow text.** Normalise a leading `+`/`-` to
   `=` only when it isn't a plain number **and** it parses
   (`scEvalExpr(t, ()=>0)`). Otherwise "- call the bank" becomes `#ERR`.
6. **Never store computed values.** Display formatting is display only. Focus
   always shows exactly what was typed.
7. **Pre-emptive, for when you add copy-to-clipboard:**
   - **formulas must copy as results** (this formula dialect isn't Excel's);
   - **numbers must copy raw, not as displayed.** `1,234,567.50` pastes as
     *text* in any locale that doesn't group with commas.

   Silently wrong totals is the worst possible failure for an accountant's
   tool.
8. **In a single-file app, grep for a name before you declare a function.**
   JavaScript lets a later `function foo()` silently replace an earlier one.
   CTT lost a working feature for two weeks that way (an unrelated
   `shiftDay`). Prefix the scratch code (`sc…`, `scratch…`) as it is here.
9. **Touch screens:** inputs need `font-size: 16px` or iOS zooms on focus.
   On phones CTT uses fixed cell widths (84px, or 112px on coarse pointers)
   and lets the table scroll sideways instead of stretching.

## 6. The pocket-tool pattern (how it sits in an app)

- It's **not a page/tab**. A scratch sheet isn't a place; numbers come up
  anywhere. A small button (`▦ Scratch`) summons it as an **overlay** from
  any screen, and ✕, the backdrop or Escape puts it away. The screen
  underneath never moves.
- **Escape yields to modals:** an open modal closes first, then the sheet.
- The grid builds lazily on first open.
- Z-order in CTT: overlay at 70, below modals (99).

## 7. How to verify a port (the test list that earned its keep)

Use real browser input events (Playwright, or CDP `Input.dispatchKeyEvent` /
`dispatchMouseEvent`), not `el.value = …`. **Headless scar:** an unfocused
headless page moves `activeElement` on `focus()` but **doesn't fire
focus/blur events**, so commit handlers never run and you chase phantom "it
doesn't save" bugs. Enable focus emulation
(`Emulation.setFocusEmulationEnabled`) before any focus-driven test.

Checks worth keeping:
- **Formulas:** SUM / AVG / MIN / MAX, parentheses, division, values flowing
  between cells, and every error (`#CYCLE`, `#ERR`, `#DIV0`, `#REF`).
- **Focus:** focus shows raw text and blur shows the computed value; Enter
  moves down; all four arrows, including Left/Right moving only from the text
  edge.
- **Pointing:** B7: `+` ↑ ↑ `+` ↑ → `+B5+B4`; Enter → stored `=+B5+B4`,
  displays the sum.
- **Finished formulas:** `+B2` then ↓ commits and moves.
- **Numbers vs. text:** `-5` and `+5` stay numbers; `- call the bank` stays
  text.
- **Ranges and sideways pointing:** `=SUM(` ↑↑↑↑ `:` ↑↑↑ `)` →
  `=SUM(B5:B2)`; `-` ← ← `*` ← → `-C2*B2`.
- **Mouse:** click-to-point after `+`, then arrows continue from the clicked
  cell.
- **The bar:** pointing from the composition bar.
- **Escape:** both stages. Pointing clamps at the sheet's edges.
- **Display:** every input fills its cell (input width ≈ cell width), and the
  focus ring is on the cell.
- **Persistence:** formulas survive a reload.

## 8. Complete source (verbatim from CTT, tested)

*Verified portable (2026-12-16):* the four code blocks below were pasted
into an **empty HTML page** with only a stub `db` and `save()`, and passed
8/8 browser checks with real input:
- it opens and formats;
- `+ ↑ ↑ + ↑` → `+B5+B4`, stored as `=+B5+B4` → 65.00, and the host's
  `save()` is called;
- `=SUM(B5:B2)` built with arrows → 160.80;
- `#CYCLE`;
- dash-led text stays text;
- Escape abandons an edit.

They need nothing else from CTT.

**Host contract.** The code expects these from the surrounding app; swap them
for your own:
- **`db.scratch.cells`**: a plain object that persists. Initialise it once,
  e.g. `db.scratch = db.scratch || {cells:{}}`.
- **`save()`**: your app's one persistence call (localStorage, an API,
  whatever you use).
- **CSS variables:** `--panel`, `--border`, `--accent`, `--muted`, `--danger`,
  and button classes `.ghost.small`. Map these to your design system.
- **Any button can open it:** `onclick="scratchToggle(true)"`.

### 8a. CSS
```css
.scratch-over{position:fixed;inset:0;background:rgba(5,4,2,.62);display:none;z-index:70;padding:26px 18px;overscroll-behavior:contain;}
.scratch-over.open{display:flex;align-items:flex-start;justify-content:center;}
.scratch-panel{background:var(--panel);border:1px solid var(--border);border-radius:14px;max-width:100%;max-height:calc(100vh - 60px);display:flex;flex-direction:column;box-shadow:0 18px 60px rgba(0,0,0,.45);}
.scratch-head{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid var(--border);flex-wrap:wrap;}
.scratch-head h3{margin:0;font-size:16px;}
.scratch-head .muted{font-size:12px;}
.scratch-bar{display:flex;gap:8px;align-items:center;padding:8px 12px;border-bottom:1px solid var(--border);}
.scratch-bar .sc-cur{min-width:32px;text-align:center;color:var(--muted);font-size:12px;font-variant-numeric:tabular-nums;}
.scratch-bar input{flex:1;font-size:13px;font-variant-numeric:tabular-nums;padding:6px 8px;}
.scratch-wrap{overflow:auto;padding:8px 12px 12px;}
table.scratch{border-collapse:separate;border-spacing:0;}
table.scratch th{background:var(--panel);color:var(--muted);font-weight:400;font-size:11px;padding:2px 7px;position:sticky;z-index:2;}
table.scratch thead th{top:0;}
table.scratch tbody th{left:0;text-align:right;}
table.scratch td{border:1px solid var(--border);padding:0;}
table.scratch td input{width:100%;min-width:104px;box-sizing:border-box;border:none;border-radius:0;background:transparent;padding:6px 8px;font-size:13px;font-variant-numeric:tabular-nums;display:block;text-overflow:ellipsis;}
table.scratch td input:focus{outline:none;}
table.scratch td:focus-within{box-shadow:inset 0 0 0 2px var(--accent);background:rgba(242,162,74,.06);}
table.scratch td.sc-src{box-shadow:inset 0 0 0 2px var(--accent);background:rgba(242,162,74,.09);}
table.scratch td.sc-pt{box-shadow:inset 0 0 0 2px var(--accent);background:rgba(242,162,74,.18);outline:2px dashed var(--accent);outline-offset:-5px;}   /* the cell the arrow keys are pointing at */
table.scratch td input.sc-num{text-align:right;}
table.scratch td input.sc-err{color:var(--danger);text-align:center;}
```

### 8b. Markup
```html
<div class="scratch-over" id="scratchOver" onclick="if(event.target===this) scratchToggle(false)">
  <div class="scratch-panel">
    <div class="scratch-head">
      <h3>▦ Scratch sheet</h3>
      <span class="muted">=A1*B2 or +B6+B5 &nbsp;·&nbsp; after an operator, arrows point at cells &nbsp;·&nbsp; SUM · AVG · MIN · MAX (A1:A9) — numbers you don't have to hold in your head</span>
      <span style="flex:1"></span>
      <button class="ghost small" onclick="scratchClear(this)">Clear sheet</button>
      <button class="ghost small" onclick="scratchToggle(false)" title="Back in the pocket (Esc)">✕</button>
    </div>
    <!-- composition bar: a wide mirror of the cell being edited, for
         formulas longer than a cell. Pointing at cells works from here too. -->
    <div class="scratch-bar"><span class="sc-cur" id="scBarRef">A1</span><input id="scBarInput" autocomplete="off" spellcheck="false" placeholder="Compose here — =SUM(A1:A9); mid-formula, click cells to add their refs"></div>
    <div class="scratch-wrap" id="scratchWrap"></div>
  </div>
</div>
```

### 8c. Script
```js
const SC_COLS=['A','B','C','D','E','F','G','H'], SC_ROWS=25;
function scCells(){ return db.scratch.cells; }
function scRaw(ref){ const v=scCells()[ref]; return v==null?'':String(v); }
// A formula can start with = or, Excel-style, with + or − (pointing and
// highlighting treat all three alike; a +/− formula is stored with its = on commit).
const scIsFormula=v=>/^\s*[=+\-]/.test(String(v||''));

/* tiny recursive-descent evaluator. resolve(ref) supplies cell values;
   throws {err:'#…'} objects for anything unspeakable. */
function scEvalExpr(s, resolve){
  let i=0;
  const ws=()=>{ while(i<s.length && s[i]===' ') i++; };
  function expr(){ let v=term(); ws();
    while(i<s.length && (s[i]==='+'||s[i]==='-')){ const op=s[i++]; const r=term(); v=(op==='+')?v+r:v-r; ws(); }
    return v; }
  function term(){ let v=factor(); ws();
    while(i<s.length && (s[i]==='*'||s[i]==='/')){ const op=s[i++]; const r=factor(); v=(op==='*')?v*r:v/r; ws(); }
    return v; }
  function factor(){ ws();
    if(s[i]==='('){ i++; const v=expr(); ws(); if(s[i]!==')') throw {err:'#ERR'}; i++; return v; }
    if(s[i]==='-'){ i++; return -factor(); }
    if(s[i]==='+'){ i++; return factor(); }
    const fn=/^(SUM|AVG|MIN|MAX)\(/i.exec(s.slice(i));
    if(fn){ i+=fn[0].length; const vals=[];
      for(;;){ ws();
        const rng=/^([A-Ha-h])([0-9]{1,2})\s*:\s*([A-Ha-h])([0-9]{1,2})/.exec(s.slice(i));
        if(rng){ i+=rng[0].length;
          const c1=SC_COLS.indexOf(rng[1].toUpperCase()), c2=SC_COLS.indexOf(rng[3].toUpperCase());
          const r1=parseInt(rng[2],10), r2=parseInt(rng[4],10);
          if(r1<1||r1>SC_ROWS||r2<1||r2>SC_ROWS) throw {err:'#REF'};
          for(let c=Math.min(c1,c2); c<=Math.max(c1,c2); c++)
            for(let r=Math.min(r1,r2); r<=Math.max(r1,r2); r++) vals.push(resolve(SC_COLS[c]+r));
        } else vals.push(expr());
        ws(); if(s[i]===','){ i++; continue; } break; }
      if(s[i]!==')') throw {err:'#ERR'}; i++;
      const f=fn[1].toUpperCase();
      if(!vals.length) return 0;
      if(f==='SUM') return vals.reduce((a,b)=>a+b,0);
      if(f==='AVG') return vals.reduce((a,b)=>a+b,0)/vals.length;
      if(f==='MIN') return Math.min.apply(null,vals);
      return Math.max.apply(null,vals); }
    const ref=/^([A-Ha-h])([0-9]{1,2})(?![0-9A-Za-z])/.exec(s.slice(i));
    if(ref){ i+=ref[0].length; const r=parseInt(ref[2],10);
      if(r<1||r>SC_ROWS) throw {err:'#REF'};
      return resolve(ref[1].toUpperCase()+r); }
    const num=/^[0-9]*\.?[0-9]+/.exec(s.slice(i));
    if(num){ i+=num[0].length; return parseFloat(num[0]); }
    throw {err:'#ERR'}; }
  const v=expr(); ws();
  if(i<s.length) throw {err:'#ERR'};
  return v;
}

/* cell value with memo + cycle detection. Blank and text cells count as 0 —
   napkin rules, not Excel rules. Errors propagate as thrown {err} objects. */
function scCellValue(ref, visiting, memo){
  if(memo.has(ref)){ const m=memo.get(ref); if(m && m.err) throw m; return m; }
  const raw=scRaw(ref).trim();
  if(raw===''){ memo.set(ref,0); return 0; }
  if(raw[0]==='='){
    if(visiting.has(ref)) throw {err:'#CYCLE'};
    visiting.add(ref);
    let v;
    try{ v=scEvalExpr(raw.slice(1), r=>scCellValue(r,visiting,memo)); }
    catch(e){ visiting.delete(ref); const er=(e&&e.err)?e:{err:'#ERR'}; memo.set(ref,er); throw er; }
    visiting.delete(ref);
    if(!isFinite(v)){ const er={err:'#DIV0'}; memo.set(ref,er); throw er; }
    memo.set(ref,v); return v; }
  const n=Number(raw.replace(/,/g,''));
  const v=isNaN(n)?0:n;
  memo.set(ref,v); return v;
}
/* accounting face: thousands commas + a fixed two decimals, everywhere a
   number is DISPLAYED. Raw cell text is never touched — focus shows what
   was typed. Minus sign for negatives (not parens) — Chad's call to make. */
function scFmt(v){ return v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}); }
function scDisplay(ref, visiting, memo){
  const raw=scRaw(ref);
  if(raw.trim()==='') return {text:'',cls:''};
  if(raw.trim()[0]==='='){
    try{ return {text:scFmt(scCellValue(ref,visiting,memo)), cls:'sc-num'}; }
    catch(e){ return {text:(e&&e.err)||'#ERR', cls:'sc-err'}; } }
  const n=Number(raw.replace(/,/g,''));
  return isNaN(n)?{text:raw,cls:''}:{text:scFmt(n),cls:'sc-num'};
}

/* While a formula is being composed (in a cell or the bar), outline every
   cell it draws from — so "which numbers am I using?" is answered by looking,
   not by parsing. Pure display: reads the in-progress text, touches nothing. */
function scHilite(text){
  if(!_scEls) return;
  Object.keys(_scEls).forEach(r=>{ const td=_scEls[r].parentNode; if(td) td.classList.remove('sc-src'); });
  Object.keys(_scEls).forEach(r=>{ const td=_scEls[r].parentNode; if(td) td.classList.remove('sc-pt'); });
  const t=String(text||'');
  if(!scIsFormula(t)) return;
  const body=t.trim().replace(/^=/,'');
  const lit=new Set();
  /* ranges first (A1:B3), then any remaining single refs */
  const rest=body.replace(/([A-Ha-h])([0-9]{1,2})\s*:\s*([A-Ha-h])([0-9]{1,2})/g,(m,c1,r1,c2,r2)=>{
    const a=SC_COLS.indexOf(c1.toUpperCase()), b=SC_COLS.indexOf(c2.toUpperCase());
    const x=parseInt(r1,10), y=parseInt(r2,10);
    if(x>=1&&x<=SC_ROWS&&y>=1&&y<=SC_ROWS)
      for(let c=Math.min(a,b);c<=Math.max(a,b);c++) for(let r=Math.min(x,y);r<=Math.max(x,y);r++) lit.add(SC_COLS[c]+r);
    return ' '.repeat(m.length); });
  let m2; const re=/([A-Ha-h])([0-9]{1,2})(?![0-9A-Za-z])/g;
  while((m2=re.exec(rest))){ const r=parseInt(m2[2],10);
    if(r>=1&&r<=SC_ROWS) lit.add(m2[1].toUpperCase()+r); }
  lit.forEach(r=>{ const el=_scEls[r]; if(el && el.parentNode) el.parentNode.classList.add('sc-src'); });
}
let _scEls=null;   /* ref -> its input; grid DOM is built once and kept */
/* Excel-style pointing: while a cell holds an unfinished formula (caret right
   after = or an operator), clicking another cell INSERTS its ref instead of
   moving focus; consecutive clicks replace the last pointed ref while you
   hunt. A complete formula behaves like Excel too — the click just commits
   and moves on. */
let _scPoint={active:false};
let _scLastPt={el:null,ref:null};   /* the last cell pointed at in this edit — a new point continues from there */
/* Keyboard pointing (v0.14.8): in a formula, with the caret right after =, an
   operator, ( , or :, the arrow keys don't leave the cell — they point. The
   first press steps from the last cell pointed at in this edit (or from the
   cell being edited), inserting its ref; more presses move the pointer and
   replace that ref. Typing anything ends the span, so "+ ↑ ↑ + ↑" in B7
   builds +B5+B4. Works in a cell or in the composition bar. */
function scPointKey(el,ev,origin){
  const d={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[ev.key];
  if(!d||ev.altKey||ev.ctrlKey||ev.metaKey||ev.shiftKey) return false;
  const v=el.value; if(!scIsFormula(v)) return false;
  let s,e,from;
  if(_scPoint.active&&_scPoint.el===el&&_scPoint.ref){ s=_scPoint.start; e=_scPoint.end; from=_scPoint.ref; }
  else { s=el.selectionStart; e=el.selectionEnd; if(s!==e) return false;
    if(!/[=+\-*/(,:]\s*$/.test(v.slice(0,s))) return false;   /* a finished formula: the arrow commits and moves, as in Excel */
    from=(_scLastPt.el===el&&_scLastPt.ref)||origin; }
  const m=/^([A-H])([0-9]+)$/.exec(from||''); if(!m) return false;
  const ci=Math.max(0,Math.min(SC_COLS.length-1,SC_COLS.indexOf(m[1])+d[1])), r=Math.max(1,Math.min(SC_ROWS,+m[2]+d[0])), nref=SC_COLS[ci]+r;
  ev.preventDefault();
  el.value=v.slice(0,s)+nref+v.slice(e); const ne=s+nref.length; el.setSelectionRange(ne,ne);
  _scPoint={active:true,el:el,start:s,end:ne,ref:nref}; _scLastPt={el:el,ref:nref};
  const bi=document.getElementById('scBarInput'); if(bi && el!==bi) bi.value=el.value;
  scHilite(el.value);
  const tgt=_scEls[nref]; if(tgt&&tgt.parentNode){ tgt.parentNode.classList.add('sc-pt'); try{ tgt.parentNode.scrollIntoView({block:'nearest',inline:'nearest'}); }catch(_){} }
  return true; }
let _scCur=null;   /* the ref the composition bar mirrors/edits */
function scratchBuild(){
  if(_scEls) return;
  _scEls={};
  const wrap=document.getElementById('scratchWrap');
  const tbl=document.createElement('table'); tbl.className='scratch';
  const thead=document.createElement('thead'); const hr=document.createElement('tr');
  hr.appendChild(document.createElement('th'));
  SC_COLS.forEach(c=>{ const th=document.createElement('th'); th.textContent=c; hr.appendChild(th); });
  thead.appendChild(hr); tbl.appendChild(thead);
  const tb=document.createElement('tbody');
  for(let r=1;r<=SC_ROWS;r++){
    const tr=document.createElement('tr');
    const th=document.createElement('th'); th.textContent=r; tr.appendChild(th);
    SC_COLS.forEach(c=>{ const ref=c+r;
      const td=document.createElement('td');
      const inp=document.createElement('input');
      inp.dataset.ref=ref; inp.autocomplete='off'; inp.spellcheck=false;
      inp.addEventListener('focus',()=>{ _scPoint.active=false; _scLastPt={el:null,ref:null}; inp.value=scRaw(ref); inp.select();
        _scCur=ref; const br=document.getElementById('scBarRef'), b=document.getElementById('scBarInput');
        if(br) br.textContent=ref; if(b) b.value=inp.value; scHilite(inp.value); });
      inp.addEventListener('blur',()=>{ _scPoint.active=false; scCommit(ref,inp.value); scHilite(''); });
      /* any USER edit ends the last point-span (keydown alone misses IME/
         autocomplete/paste, which fire input without a keydown) — the
         programmatic insert itself doesn't fire 'input', so it survives */
      inp.addEventListener('input',()=>{ _scPoint.active=false;
        const b=document.getElementById('scBarInput'); if(b) b.value=inp.value; scHilite(inp.value); });
      inp.addEventListener('keydown',ev=>{
        if(scPointKey(inp,ev,ref)) return;
        _scPoint.active=false;
        const ci=SC_COLS.indexOf(c);
        const go=(rr,cc)=>{ const nx=_scEls[SC_COLS[cc]+rr]; if(nx){ ev.preventDefault(); nx.focus(); } };
        if(ev.key==='Enter'){ ev.preventDefault();
          const nx=_scEls[c+((r<SC_ROWS)?r+1:1)]; if(nx) nx.focus(); return; }
        /* Excel's rule: Escape abandons an in-progress cell edit and stays in
           the sheet. With nothing to abandon it falls through to the document
           handler, which puts the pocket tool away. */
        if(ev.key==='Escape'){
          if(inp.value!==scRaw(ref)){ ev.preventDefault(); ev.stopPropagation();
            inp.value=scRaw(ref); inp.select();
            const b=document.getElementById('scBarInput'); if(b) b.value=inp.value;
            scHilite(inp.value); }
          return; }
        if(ev.key==='ArrowDown'){ if(r<SC_ROWS) go(r+1,ci); return; }
        if(ev.key==='ArrowUp'){ if(r>1) go(r-1,ci); return; }
        /* Left/Right leave the cell only from the text's edge (or with the
           whole value selected, as right after focus) — mid-text they stay
           caret moves, so editing a formula never fights navigation */
        const full=(inp.selectionStart===0 && inp.selectionEnd===inp.value.length);
        if(ev.key==='ArrowLeft'  && (full || (inp.selectionStart===0 && inp.selectionEnd===0))){ if(ci>0) go(r,ci-1); return; }
        if(ev.key==='ArrowRight' && (full || (inp.selectionStart===inp.value.length && inp.selectionEnd===inp.value.length))){ if(ci<SC_COLS.length-1) go(r,ci+1); return; } });
      inp.addEventListener('mousedown',ev=>{
        const act=document.activeElement;
        const isCell=!!(act && act.dataset && act.dataset.ref), isBar=!!(act && act.id==='scBarInput');
        if(!act || act===inp || (!isCell && !isBar)) return;
        const v=act.value; if(!scIsFormula(v)) return;
        let s=act.selectionStart, e=act.selectionEnd;
        if(_scPoint.active && _scPoint.el===act){ s=_scPoint.start; e=_scPoint.end; }
        const before=v.slice(0,s);
        if(!/[=+\-*/(,:\s]$/.test(before)) return;   /* formula is complete here → let the click commit & move */
        ev.preventDefault();                          /* keep focus in the formula cell */
        act.value=before+ref+v.slice(e);
        const ne=s+ref.length;
        act.setSelectionRange(ne,ne);
        _scPoint={active:true, el:act, start:s, end:ne, ref:ref}; _scLastPt={el:act,ref:ref};
        const bi=document.getElementById('scBarInput'); if(bi && act!==bi) bi.value=act.value;
        scHilite(act.value); });
      td.appendChild(inp); tr.appendChild(td); _scEls[ref]=inp; });
    tb.appendChild(tr); }
  tbl.appendChild(tb); wrap.appendChild(tbl);
  /* wire the composition bar (once — scratchBuild is once). Enter commits
     and steps down a row; Escape reverts the edit and returns to the cell
     (without closing the sheet); blur commits. Pointing keeps focus here. */
  const bar=document.getElementById('scBarInput'), barRef=document.getElementById('scBarRef');
  if(bar && !bar.dataset.wired){
    bar.dataset.wired='1';
    _scCur=_scCur||'A1'; barRef.textContent=_scCur; bar.value=scRaw(_scCur);
    bar.addEventListener('focus',()=>{ _scPoint.active=false; _scLastPt={el:null,ref:null}; if(_scCur) bar.value=scRaw(_scCur); scHilite(bar.value); });
    bar.addEventListener('input',()=>{ _scPoint.active=false; scHilite(bar.value); });
    bar.addEventListener('blur',()=>{ _scPoint.active=false; if(_scCur) scCommit(_scCur,bar.value); scHilite(''); });
    bar.addEventListener('keydown',ev=>{
      if(scPointKey(bar,ev,_scCur)) return;
      if(ev.key==='Enter'){ ev.preventDefault();
        if(_scCur){ scCommit(_scCur,bar.value);
          const m=/^([A-H])([0-9]+)$/.exec(_scCur);
          if(m){ const nr=(+m[2]<SC_ROWS)?(+m[2]+1):1; const nx=_scEls[m[1]+nr]; if(nx) nx.focus(); } }
        return; }
      if(ev.key==='Escape'){
        if(_scCur && bar.value!==scRaw(_scCur)){ ev.preventDefault(); ev.stopPropagation();
          bar.value=scRaw(_scCur); scHilite(bar.value);
          const cx=_scEls[_scCur]; if(cx) cx.focus(); }
        return; }
      _scPoint.active=false; });
  }
  scRecalc();
}
function scCommit(ref,val){
  let v=String(val); const t=v.trim();
  /* "+B6+B5" or "-B4*2" → "=+B6+B5" (Excel does the same). Plain numbers
     (+5, -12, -1,200.50) stay numbers; text that merely starts with a dash
     ("- call the bank") stays text, because it doesn't parse as a formula. */
  if(/^[+\-]/.test(t) && t.length>1 && isNaN(Number(t.replace(/,/g,'')))){
    try{ scEvalExpr(t,()=>0); v='='+t; }catch(e){ if(e&&e.err&&e.err!=='#ERR') v='='+t; } }
  if(v!==scRaw(ref)){
    if(v.trim()==='') delete scCells()[ref]; else scCells()[ref]=v;
    save(); }
  scRecalc();
}
function scRecalc(){
  if(!_scEls) return;
  const memo=new Map(), visiting=new Set();
  Object.keys(_scEls).forEach(ref=>{
    const inp=_scEls[ref];
    if(document.activeElement===inp) return;   /* never clobber a cell mid-edit */
    const d=scDisplay(ref,visiting,memo);
    inp.value=d.text; inp.className=d.cls; });
}
function scratchToggle(force){
  const o=document.getElementById('scratchOver');
  const open=(force!=null)?force:!o.classList.contains('open');
  if(open){ scratchBuild(); scRecalc(); }
  else if(document.activeElement && ((document.activeElement.dataset && document.activeElement.dataset.ref) || document.activeElement.id==='scBarInput')){ document.activeElement.blur(); }
  o.classList.toggle('open',open);
}
/* clearing is a two-tap arm, not a modal — fewer ways to lose a napkin by accident */
let _scArm=null;
function scratchClear(b){
  if(_scArm){ clearTimeout(_scArm); _scArm=null;
    db.scratch.cells={}; save(); scRecalc(); b.textContent='Clear sheet'; return; }
  b.textContent='Really clear?';
  _scArm=setTimeout(()=>{ _scArm=null; b.textContent='Clear sheet'; },2600);
}
```

### 8d. Escape wiring (simplified from CTT's global key handler)
```js
document.addEventListener('keydown',e=>{ if(e.key!=='Escape') return;
  // pocket tools yield to modals: Escape closes an open modal first, the scratch sheet otherwise.
  // (A cell mid-edit handles Escape itself first and stops propagation — see the cell keydown.)
  const so=document.getElementById('scratchOver');
  if(so && so.classList.contains('open') && !document.querySelector('.modal-bg.open')) scratchToggle(false);
});
```

## 9. If you extend it

These are ideas CTT parked, not commitments:
- **Copy as TSV for pasting into Excel.** Follow lesson 7: results, not
  formulas, and raw numbers, not displayed ones.
- Negatives in parentheses `(1,234.50)` as an option (accountant's choice).
- More rows. The 25-row limit was a choice to keep it a napkin; make it a
  constant if your use is different.

Keep the spirit: **a napkin with a calculator in it.**
