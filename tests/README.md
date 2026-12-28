# CTT tests

Automated browser checks for Chiaro Tinker Tools. They open the real app in
a hidden Chromium, click and type like a person, and check what happened.
Run them before every merge. Add checks with every change.

```bash
cd tests
npm test                  # everything (~1–2 min)
npm test -- closing       # only suites whose file name matches
npm run test:desktop      # everything again, under the desktop app's security policy
```

`test:desktop` serves every page with the exact Content-Security-Policy in
`src-tauri/tauri.conf.json`. Any script, style, font or inline button the
policy would block in the Mac or Windows app fails a check. That's how the
policy was proven (it caught Gertie's Google Fonts before shipping).

**First time on a machine:** `npm install && npx playwright install chromium`.
In the Claude cloud sessions, Playwright and Chromium are pre-installed, so
`npm test` works straight away. Don't reinstall there.

## What's here

- `run.js`: the runner.
  - It serves `../src` (exactly what Cloudflare publishes) on a local port.
  - It gives each suite a fresh browser with clean storage, and collects
    page errors.
  - It prints ✓ / ✗ per check and exits non-zero on any failure.
- `suites/NN-name.test.js`: one area of the app each. Every suite also
  fails on any uncaught page error.

| Suite | Covers |
|---|---|
| 01-data | fresh boot, schema version, defaults; old-shaped data gains defaults and keeps unknown fields; notes → items (once); ids, tags and block links survive reload |
| 02-nav-opening | room order, Catch it, Scratch button, ✦ fan |
| 03-week | board, the full-width panel, live mirroring, move / carry / no-duplicate, ① ② ③, W/P and the filter, ⏱ sort, ✕, + add, ⋯ menu, ✓ Done this week + Copy |
| 04-daymap | quick adds, one name per item, sketch-drag, card drop, move, stretch (bottom and top), Now card, Copy Day Map, ✕ |
| 05-closing | folded lists, fits one screen, check off, send one / all, next-workday skip, the next workday's three, "It was enough." |
| 06-scratch | formulas and errors, + / − formulas, keyboard pointing, ranges, Escape (two stages), cell layout, reload |
| 07-timecard-bell | the Time Card's ◀ ▶ (see below), the bell ringing quietly in the page |
| 08-workshops | Pips counts a day; Sandwich Tour and Gertie open |

## Writing a check

```js
module.exports = { name: 'My area', async run(t) {
  await t.open('/index.html', seedDb);         // boot the app on known data (or null for a clean start)
  await t.click('#someButton');                 // real mouse
  await t.type('hello'); await t.press('Enter'); // real keyboard
  t.ok(await t.ev(() => db.something === 1), 'what should be true, in words');
}};
```

`t.ev(fn, arg)` runs `fn` inside the page. `t.drag`, `t.box`, `t.shot(name)`
(screenshots go to `tests/artifacts/`, which is git-ignored) and `t.eq(a, b, msg)`
are there too.

## Proving a check works

`CTT_SRC=/path/to/a/copy npm test -- timecard` runs the checks against
another copy of the app. Plant the bug you're guarding against in a copy and
make sure the check goes red. This was done for the Time Card stepper: a
second `shiftDay(ds,n)` declaration (the Nov 30 bug that hid for two weeks)
turns `◀ steps back a day` and the page-error check red.

## Why this exists

The checks used to live in a cloud session's temporary folder and were lost
twice when the machine was replaced, so nothing re-checked older features.
A real bug slipped through that way: the Time Card's day buttons were broken
for two weeks. Here, they live with the code.
