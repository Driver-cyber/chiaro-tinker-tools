# 🗺 Chiaro Tinker Tools — Evolution & Decision Log

> **Note to Claude:** This project is iterative by design. Read this log to
> understand the current vibe before suggesting changes. Settled decisions
> below shouldn't be relitigated without a real reason — but "we found a real
> reason" is always valid. Rules are defaults; judgment is primary.

## 🎯 The North Star (Current Goal)
* **Goal:** Chad's personal digital tool belt — timecard + project journal
  re-pointed at ORDO, growing into tasks and the tinker's bell.
* **Deeper mission:** trustworthy closure. Chiaro's real output is the room
  Chad walks into after he closes it — present with family, mind-space set
  down. Two good endings: **completed** (pride of a job done) and **entrusted**
  (open work made *bounded* instead of infinite — clay on a shelf with a note).
* **Vibe:** chiaroscuro, warm lamp in honored dark, myth-literate and
  unpretentious. Good enough is perfect; ship and discover the form.
* **Current phase:** Phase 0 (the Trophy) → Phase 1 (CTT MVP).

## 🛠 Active Tech Stack
* **App:** single-file HTML (`src/index.html`), vanilla JS, no framework, no build
* **State:** one in-memory `db` JSON object with schema version + `normalize()`
* **Persistence:** localStorage (new CTT key) + one-tap JSON export/import
* **Web deploy:** Cloudflare Pages auto-deploy from `main`; PWA early in Phase 1
* **Desktop:** Tauri 2 (Phase 0 targets macOS `.dmg`; Windows heritage retired)
* **Repo:** `Driver-cyber/chiaro-tinker-tools` (public; zero secrets in source)

## 📝 Change Log (Decisions)

* **[2026-07-18] Project founded.** Fork of PJT (Chad's firm-facing single-file
  timecard/journal, Windows/Tauri). CTT is the personal re-point.
    * *Decision — Phase 0 "Trophy" first:* wrap the repo as-is (PJT branding,
      demo data) as a macOS `.dmg`. Showpiece for family + first live test of
      the macOS Tauri toolchain on a known-good artifact. Tag `pjt-trophy`.
      Gatekeeper right-click-open is acceptable; signing deliberately deferred.
    * *Decision — platform order:* web app on Cloudflare Pages → PWA early →
      macOS wrap of CTT → iPhone (native or PWA-supreme) later. Design for
      MacBook first, phone second.
    * *Decision — MVP scope (Phase 1):* re-point at ORDO. Strip audit-binder
      defaults; free-form custom-step projects. Drop billable/nonbillable/
      unpaid time types entirely; lean codes whose one job is **admin vs.
      client-deliverable** separation. New storage key + schema version.
      Export/import from day one (non-negotiable).
    * *Decision — sync parked, seam preserved:* localStorage + export is the
      MVP posture on the Mac. Keep the single write/read storage seam clean so
      Worker+KV or Gist sync slots in later without a rewrite. Hard gate:
      off-device durability required before iPhone becomes a primary device
      (iOS PWA storage eviction risk).
    * *Decision — encryption deferred:* PJT's Web Crypto machinery exists and
      is proven; a single-user local tool doesn't need it yet. Revisit with sync.
    * *Decision — anti-engagement ethos is architecture:* no streaks, badges,
      guilt, or re-engagement mechanics, ever. Closing is a success state.
    * *Decision — open/close lens adopted:* every feature must answer "what am
      I looking for on open?" and "how should it feel to close?" A feature that
      can't answer the second probably doesn't ship.
    * *Decision — clutter lives at the edges:* personality, trinkets, and
      lived-in warmth belong in empty states, the guide, the bell, the naming.
      Working surfaces (day grid, project steps) stay crisp. That's the line.
    * *Decision — founding docs:* CLAUDE.md + DECISIONS.md + tracker created
      per house standard. Deeper docs (ARCHITECTURE, DATA-MODEL, BRAND) are
      generated and maintained by Claude Code during the build, when code can
      be their source of truth.

* **[2026-07-21] Phase 1 build underway (Claude Code, in-repo).**
    * *Storage seam (L1):* new localStorage key `ctt_v1` + `schema:'ctt-1'` +
      `normalize()` forward-compat path; CTT starts clean, never adopts PJT
      data. Clarified: the "storage key" is *browser localStorage*, not a gist —
      cloud sync (gist or Worker+KV) stays parked until a second device joins.
    * *Templates + types (L2a):* two orthogonal dimensions. **Template** =
      structure — ORDO Monthly (7 steps → future codes 1–7: reconcile, month
      close, filings, financial analysis & forecasting, meeting agenda prep,
      present/host meeting, follow-up), Simple (Plan · Execute · Review), and
      Audit (kept as an option, no longer default). **Type** = life-domain for
      organizing/filtering: ORDO · Tinker · Family · Personal — a project
      property + filter chips (not separate tab-screens; reversible, tab-split
      parked). Non-audit templates render as a clean flat list; audit keeps its
      grouped A–Z binder. Dropped PJT's audit-section backfill migrations.
    * *Carry-forward (planned L4):* dual checkbox per open note — left "carry"
      (default on), right "resolved" (checking it clears carry); resolving is a
      completion, so it gets the happy animation. One reusable animated-checkbox
      primitive for all of Chiaro; lives at the month-close threshold, not the
      day-grid.
    * *Single-file reaffirmed:* stay single-file HTML through Phase 1–2; revisit
      only when the ritual engine + bell push editing size, or a real PWA build
      pipeline is wanted. Chad is open to splitting if a constraint appears.

* **[2026-07-21] Cloud sync live + five categories + chiaroscuro v0.1.0.**
    * *Sync (SHIPPED, un-parked):* Cloudflare Worker + KV (`sync/`), deployed by
      Chad (`chiaro-sync.cstewch.workers.dev`) and verified across devices.
      Secrets stay out of the repo: URL + secret entered at runtime, stored
      per-device; a one-paste **Sync code** (`CHIARO1-…`) onboards a new device.
      This clears the constitution's off-device-durability gate — the iPhone
      may now graduate to primary whenever Chad wants.
    * *Time categories:* codes now carry a **derived** category — the linked
      project's type (ORDO/Tinker/Family/Personal), else Admin. Summary is one
      clickable **Total**; a resizable popup shows the 5-way breakdown. Standard
      codes trimmed to Admin + Break (baked-in, out of the way). Lunch dropped.
    * *Notes model:* Preparer/Reviewer retired (legacy data preserved, exports
      label it "legacy"); one **Scratchpad** per step — named for creative space,
      not "Open Items" open-endedness. **Auto-save everywhere**: inline and
      expanded editor commit as you type (~0.8s debounce); closing the editor
      any way (button/backdrop/Escape) commits first. Editor button is just
      "Close." Fixes a real data-loss bug Chad hit while dogfooding.
    * *Chiaroscuro shipped (CTT v0.1.0):* dark is the material — near-black
      walnut field, one amber lamp (#F2A24A), lamp-glyph brand, serif titles,
      happy checkbox now glows amber. "Light mode" is now **Cream** — ink on
      parchment, per the brand's export face. One-time migration lands everyone
      on dark; the toggle (🕯 Dark / Cream) remains.

* **[2026-07-22] Daily W.I.N. retired · Blueprint · recurring carry-forward ritual (v0.2.0).**
    * *Daily W.I.N. removed on sight:* firm-specific form Chad explicitly hates —
      the moniker and the daily imposition, not the idea of naming intentions.
      Replaced by **Blueprint**: a 7-day board (Sun–Sat), **three slots per day**,
      happy checkboxes, week nav, Copy Week Plan. Fill it Sunday; return to it
      when the day goes sideways to re-ground instead of spiraling. Data note:
      slots reuse the legacy `day.win` field (existing entries preserved; legacy
      days with >3 filled slots still show them all). "Today's three" mini panel
      stays on the Time Card.
    * *Carry-forward generalized (L4 SHIPPED):* not ORDO-only — any project can
      toggle **Recurring** (project header + create modal; ORDO template defaults
      on, cadence is Chad's business — monthly close, weekly budget, whatever).
      Recurring projects get **🔄 Start next period**: the ritual lists every
      scratchpad line with dual checks — *Carry* (default on, the safeguard) and
      *Resolved* (strikes ✓ into the archive, with the happy animation; checking
      one unchecks the other). Begin → old period archives, steps reset, carried
      lines land in the fresh period, time codes re-seed, name auto-bumps
      (July→August, 2026-07→2026-08).
    * *Next big move — Open/Close tab architecture:* Chad's direction: open and
      close the day on purpose — fear is the torrent. Cannibalize his
      `garden-app` (calm screen) and `project-dashboard` (der Hain grove) for
      the Closing surface. **Revised (Chad, same day):** the original
      "returning or starting?" popup idea is retired — a gate is a wall, not a
      mirror. Opening is a *tab* and the default landing, never a click-through.

* **[2026-07-22] Opening tab shipped (v0.3.0).**
    * *The threshold room:* new first tab, **default on every load**. The
      single-line Thinker (from `assets/`, inlined — no external calls) draws
      himself in over ~6s, tap to pause; an intention prompt fades in, drawn
      at random from a growable pool in the db (`db.prompts.open`).
    * *Today's intentions:* up to three, each with a from→to time box
      (e.g. 1100 → 1230) and the happy checkbox; progress reads "n / m met."
      Stored per-date in `db.intentions` — **deliberately separate from the
      Blueprint** (Chad: the board holds the week's small reminders; Opening
      names today's few big rocks; no merging or overriding). A read-only
      "week at a glance" panel mirrors the Blueprint with a jump link.
    * *Mask + glow:* original plague-mask glyph (line style, amber) is now the
      favicon — first appearance of Plagued-by-Concepts in the app chrome. The
      brand lamp breathes on an 8s flicker. Both honor reduced-motion.
    * *Still open:* Closing tab (calm screen) — waiting on repo access to
      `garden-app` / `project-dashboard` to study what to cannibalize.

* **[2026-07-22] Closing tab shipped (v0.4.0) — the log-off room.**
    * *Phase-gate red team (before building):* **Confirmed** — Closing is a tab,
      not a summonable ritual (inspectable, skippable, never modal; matches the
      Opening-tab architecture). **Confirmed** — cannibalize the *mechanism* of
      garden-app's calm screen (traveling-wave field, one-job-per-element
      restraint, breath-paced check), never its sage/sky palette; re-materialize
      in chiaroscuro. **Scheduled** — "Opening as default on every load" may
      grate on the eighth mid-day open; dogfood first, no conditional-landing
      logic built (the app deciding for Chad would be worse than the friction).
    * *The room:* a read-only **ledger of the held day** — intentions met or
      *entrusted* (never "failed," never red), hours given (a statement, no
      comparisons), **the shelves** (der Hain's gift: each active project a
      small lamp chip with its count of held scratchpad lines), and tomorrow's
      Blueprint glance so tomorrow is bounded before leaving. The room asks for
      no input. Below it, a **night field**: 150 swaying blades tipped in
      lamplight (garden-app's calm screen re-materialized), reduced-motion
      honored.
    * *"It was enough."* — the parking-lot enough-on-close ritual landed in its
      smallest honest form: one optional check (happy-checkbox primitive),
      keyed per-date in `db.closing`, history never surfaced — a streak is
      impossible by construction. Mirror, not wall.
    * *Closing prompts:* `db.prompts.close` pool mirroring the Opening pool,
      drawn at random ("The bench will hold it." / "Take the lamp. The rest
      keeps." …). Growable in the db.
    * *Deliberately left out:* any capture input (scratchpads, Blueprint, and
      intentions are the homes; a new inbox is a new unbounded thing), weekly/
      monthly reflection (a different room), animation gating.
    * *Deferred, on the table:* a per-line **"carry to tomorrow"** on unmet
      intentions. Chad's call: wear the room in for a few days first.

* **[2026-07-23] Dogfood iteration 1 (v0.5.0) — two days in the rooms.**
    * *Blueprint daily notes:* a ✎ notes drawer under each day's three slots —
      default hidden, expands to a brain-dump textarea (autosave, `day.note`).
      A subtle amber dot marks days that hold a note. The point: thoughts get
      a home without crowding the three; the working surface stays crisp.
    * *Closing field raised:* the night grass now grows to roughly the
      "Tomorrow, at a glance" line, rising behind all windows (ledger stays
      z-above). The "It was enough." check gained a quiet radial pool of dark
      so it reads over the tall grass in both themes.

* **[2026-07-24] The surface split — CTT Mobile founded (Chad's call).**
    * *Decision — two repos, one soul:* this repo stays the **desktop** surface
      (desktop browser + Tauri macOS wrap); the new
      `Driver-cyber/chiaro-tinker-tools-mobile` is the **mobile** surface
      (mobile-browser PWA now, iOS native someday), with its own Cloudflare
      Pages deploy. Each surface stays focused instead of one repo carrying
      both sets of compromises. Founding docs inherited whole over there, with
      the split caveat.
    * *Shipped there — CTT Mobile v0.1.0:* `src/index.html` forked verbatim at
      CTT v0.5.0 + PWA layer (manifest, shell-only service worker with silent
      network-first updates, mask-glyph icon set, iOS standalone chrome +
      safe areas, tab-wrap fix — Closing was off-canvas at 390px). Mobile runs
      its own version line (v0.1.x) and decision log from the fork point.
    * *Decision — schema lockstep (load-bearing):* both repos share one synced
      `db` (`SCHEMA='ctt-1'`) through the Worker+KV bridge. Any schema or
      `normalize()` change must land on both sides (or be verified tolerated)
      before merging, verified with legacy-shaped data. Surface divergence:
      yes. Data-model divergence: never.
    * *Answered same day (Chad) — desktop installability: Scheduled, not now.*
      The destination is confirmed: CTT everywhere — installed on the MacBook
      (dock), in the browser, on the phone (eventually native iPhone). "My
      security blanket — accessible everywhere, all the time." But while the
      app is changing fast, the plain browser's iteration speed wins; the
      dock install waits until the churn settles. When it's time, the mobile
      repo's manifest/sw.js pattern ports over nearly verbatim.

* **[2026-07-25] Custom domains — both surfaces get real doors (Chad).**
      **https://chiaro.chadstewartcpa.com** fronts this repo's Pages deploy;
      **https://chiaromobile.chadstewartcpa.com** fronts the mobile sibling.
      The `pages.dev` aliases still serve the same builds. No code changes —
      all paths are relative. Per-origin note (matters when the dock install
      lands, and already matters on the phone): PWA installs, localStorage,
      and sync-code config are per-origin, so the custom domains are the
      canonical doors to install and onboard from.

* **[2026-07-25] v0.6.0 — the tinker's bell rings (un-parked by Chad) + code hints.**
    * *Code hints (Chad's ask):* the log dropdown now reads
      "a — VPS 1 · Reconcile accounts" — hint **derived at render time** from
      the linked step name (prefix stripped, ~18-char truncation). Not stored:
      step renames already propagate into `linkSection`, so hints can't go
      stale and there's **no schema change** (mobile lockstep untouched).
      A hand-typed abbreviation field was considered and deliberately deferred
      — it would be a schema change; revisit only if derived names aren't
      enough after dogfooding.
    * *Tinker's bell (parked since founding, bid in by Chad):* a collapsible
      panel atop the Time Card Day Entry — hidden by default, opened by its
      carrot (default 25 min) or by a **🔔 on any time block** (left of ✕),
      which pre-fills the block's computed duration and names what it's
      keeping time for. The face is an **ember field**: 100 amber cells on
      walnut, extinguishing in sequence as time passes; serif countdown
      beside it. Pause/Resume/Reset; collapsed header shows the remaining
      time small while running.
    * *The ring (mirror, not wall):* one soft synthesized bell strike
      (WebAudio, original instrument, mutable) and — Chad's addition — a
      **slow breathing pulse + amber glow on the field until noticed**: a
      signal that waits for your eyes instead of grabbing them. Deliberately
      excluded: browser notifications, tab-title countdowns, auto-restarts,
      overtime counters. Reduced-motion gets a static glow, no pulse.
    * *Ephemeral by design:* no db fields, no sync traffic, nothing persisted.
      A bell you set while present. The lock-screen Live Activity vision is
      parked with the iOS-native phase (mobile repo M2).

* **[2026-07-25] v0.6.1 — the bell floats (Document Picture-in-Picture).**
      Chad asked for the "weird limited mini window" — it has a name. A ⧉
      Pop out button in the bell header (feature-detected: exists only where
      the Document PiP API does — desktop Chrome/Edge; Safari/Firefox/mobile
      never see it) **moves** the bell's face into a small always-on-top
      floating window: same DOM nodes, same running timer, pulse and rung
      state carry over; the engine stays in the page (bell element refs are
      cached, not looked up, so nodes survive the document move). Closing
      the mini window folds the face back into the panel. Also v0.6.1: bell
      **defaults to muted** (Chad runs it silent; the pulse is the signal —
      sound-on-by-default meant muting it every session). Known bound: the
      floating window is a child of the tab — closing the CTT tab closes it;
      switching tabs/apps doesn't.

* **[2026-07-25] v0.6.2 — the floating bell's buttons work (first dogfood catch).**
      Chad popped the bell out and the controls went dead: inline `onclick`
      attributes resolve in the document the node lives in, and the PiP window
      has no scripts. Bell controls now use real `addEventListener` handlers —
      listeners travel with moved nodes. Bonus fix from the same report: the
      big countdown follows the Minutes field live while idle (typing also
      settles a rung pulse — typing is noticing). *Scar for the wall: CDP
      tests that call functions directly can't catch handler-wiring bugs —
      drive real element clicks in the element's own document.*

* **[2026-07-26] v0.7.0 — the timer visual system (Chad's idea, planned in a
  claude.ai session, built here).**
    * *Decision:* replace the single pixel-grid countdown with a **swappable
      renderer registry**. Ship five visuals (Balance, Moon, The Thinker,
      Lantern, Sundial) plus the original ember grid as a sixth.
    * *Decision:* **random visual per timer start/reset**; a Visual dropdown
      override that **hot-swaps while preserving timer state**. Renderers are
      pure functions of elapsed fraction `p` — `render(p) → {vb, body, post?}`
      — the `bell` object stays the only brain. A manual pick holds for the
      current timer only, then the random pool returns.
    * *Decision:* the timer is an **edge surface**, so it is the sanctioned
      home for growing "clutter." Adding a visual = appending one object to
      `BELL_VISUALS`; it joins the pool and dropdown automatically. Canon set
      deliberately deferred until Chad sees which ones he reaches for.
    * *Guardrail:* the random visual is a pleasure at the **start** of a
      block, never a reward for continuing — no streaks, unlocks, or
      collections. Nothing pulses or accelerates during the countdown; every
      p=1 state is warm and settled (full moon, ember, shadow at rest). The
      **rung pulse survives** unchanged: it fires *after* the ring, on the
      container, as the muted bell's only signal — the two designs compose.
    * *Reconciliations from the handoff review:* no Google Fonts (the app
      stays self-contained; prototype tokens mapped onto app palette vars, so
      cream mode inherits for free) · Thinker's 40 `getTotalLength()` calls
      cached after first mount · fixed square letterbox so hot-swapping the
      tall Thinker against wide dials never reflows the panel · repaints are
      naturally 1 Hz (guarded on integer-second p changes), ambient by
      construction and kind to reduced-motion.
    * *Verified* headless with real clicks: all six render clean at five
      p-values; hot-swap mid-run preserved left/running exactly; pin cleared
      to Random on reset; Thinker halfway = figure fully drawn, mask fully
      undrawn (29+11 cached lengths); grid at half = 50/100 lit; rung pulse
      lands on the container under any renderer; PiP carries the SVG, swaps
      from inside, and folds back home. *Harness scar re-learned:* a stray
      running timer from an earlier test step repaints over staged states —
      stop the bell before staging p, or the 1 Hz tick wins the race.
    * *Prototype credit:* geometry lifted verbatim from
      `chiaro-timer-visuals.html` (planning chat) — terminator ellipse,
      balance tilt, sundial shadow, stroke-dash draw. Don't re-derive it.

* **[2026-07-26] v0.8.0 — the scratch sheet, and the birth of the pocket-tool
  pattern (Chad's idea + placement call).**
    * *Decision (Chad):* an 8×25 spreadsheet grid for un-squinting numbers —
      "so I don't have to close my eyes and visualize it in my mind." Text,
      numbers, and `=` formulas: `+ - * /` with parentheses, cell refs
      (A1..H25), and SUM/AVG/MIN/MAX over ranges. Hand-rolled ~80-line
      recursive-descent evaluator, zero libraries. Napkin rules, not Excel
      rules: blank/text cells count as 0; errors show `#ERR`/`#CYCLE`/
      `#DIV0`/`#REF` but the typed text is never lost. Scope deliberately
      frozen: no formatting, no extra rows/sheets — it's a paper napkin with
      a calculator in it.
    * *Decision (Chad, from three options): the pocket-tool pattern.* Not a
      sixth tab (a scratch sheet is not a room), not a panel inside one room
      (numbers strike anywhere). A dim ▦ glyph in the appbar summons it as
      an overlay from any room; ✕/Esc/backdrop puts it back; the room
      underneath never moves. **Tabs are rooms; pockets are tools** — the
      belt now has a place for future pocket tools to live without
      crowding the header. Clearing is a two-tap arm ("Really clear?"),
      not a modal.
    * *SCHEMA LOCKSTEP — first real bite since the split.* Cells persist as
      raw strings in `db.scratch.cells` through the one save() seam (synced,
      exported, secrets-stripping untouched). `mergeDefaults()` gains the
      `p.scratch` default in BOTH repos the same day. Verified with
      legacy-shaped data: a pre-scratch db staged in localStorage boots
      clean, gains the default, and preserves a canary field — the
      load-bearing migration test, actually run. (Both repos' normalize
      also preserves unknown keys, so a skewed deploy window can't drop
      the field — but same-day is the rule, and it held.)
    * *Verified* headless with focus-emulated real events: SUM/AVG/MIN/MAX,
      parens, division, cross-cell propagation, cycle/#ERR/#DIV0/#REF,
      focus-shows-raw/blur-shows-computed, Enter-moves-down, Esc-vs-modal
      priority, cold-reload persistence, export carrying db.scratch with
      sync stripped.
    * *Harness scar (new, recorded):* an unfocused headless document moves
      `activeElement` on `focus()` but **swallows the focus/blur events** —
      commit handlers silently never run and phantom "nothing persists" bugs
      appear. `Emulation.setFocusEmulationEnabled` before any focus-driven
      test. (The engine was never wrong; the harness was.)

* **[2026-07-26] v0.8.1 — scratch-sheet ergonomics (Chad's dogfood asks,
  same evening).**
    * *Arrow-key navigation:* Up/Down always move cells; Left/Right move
      cells only from the text's edge or with the value fully selected
      (as right after focus) — mid-formula they stay caret moves, so
      editing never fights navigation. No wrap at the grid edges.
    * *Excel-style point-to-refer:* mid-formula (caret right after `=` or
      an operator), clicking a cell INSERTS its ref; consecutive clicks
      replace the last pointed ref while you hunt; typing anything ends
      the span. With a complete formula, a click just commits and moves —
      Excel's own rule, kept.
    * *Bug caught by the harness, fixed for real users:* the point-span
      flag cleared only on keydown — but IME/autocomplete/paste fire
      `input` without one (so does char-only synthetic typing, which is
      how the harness caught it). Cleared on `input` too; the programmatic
      insert itself doesn't fire `input`, so pointing still chains.
    * *Verified* with real key events and real mouse clicks through the
      CDP input pipeline: 6⏎5⏎ list entry, all four arrows incl.
      edge-only Left/Right and mid-text caret behavior, =B2 point →
      + → point → consecutive replace → Enter = 11, complete-formula
      click committing 30 and moving focus. Zero schema impact.

* **[2026-07-26] v0.8.2 — accounting face for the scratch sheet (Chad).**
  Every displayed number — typed or computed — renders with thousands commas
  and a fixed two decimals (`toLocaleString en-US`). Display only: raw cell
  text is untouched, focus still shows exactly what was typed, and
  comma-typed input already parsed. Minus sign kept for negatives;
  accountant's parentheses offered, Chad's call if wanted. Lockstep patch
  with mobile v0.4.2 (no schema impact).

* **[2026-07-26] v0.8.3 — the composition bar + source-cell highlighting
  (Chad's Excel muscle memory, and it's the right spec source).**
    * *Composition bar:* a wide formula bar above the grid mirroring the cell
      being edited, with its ref on the left — so a ten-term formula isn't
      squeezed into a 104px cell. Typing in a cell mirrors up live; typing in
      the bar commits to the cell on Enter (and steps down a row) or on blur.
      Point-to-refer works **from the bar**: click cells while composing and
      their refs land in the bar with focus kept.
    * *Source highlighting:* while a formula is being composed — in a cell or
      the bar — every cell it draws from is outlined amber, ranges expanded
      (`=SUM(B1:B3)` lights B1, B2, B3). Re-opening a stored formula lights
      its sources too, which turns "where did this number come from?" into a
      glance. Pure display; `scHilite()` reads the in-progress text and
      touches nothing else.
    * *Escape, corrected to Excel's rule (bug the harness caught):* Escape
      while editing used to bubble to the document handler and close the whole
      pocket tool. Now an in-progress edit is abandoned and the sheet stays;
      with nothing to abandon, Escape falls through and closes as before. The
      same two-stage rule applies in the bar.
    * *Verified* with real key + mouse events: bar mirrors typing and its ref
      label follows focus; commit-from-bar lands 60.00 and steps down;
      bar-side pointing builds `=B2+B3` → 50.00; refs and ranges light and
      clear on commit; stored formulas re-light on reopen; both Escape stages.
      Zero schema impact; lockstep patch with mobile v0.4.3.

* **[2026-07-26] v0.8.4 — scratch cells truncate honestly.** A number too
  wide for its cell was clipping *silently* from the right, so `4,959,665.82`
  read as a complete `4,959,665.8` — a plausible wrong number, which for an
  accountant is worse than an obvious one. Cells now use
  `text-overflow:ellipsis`, so a cut figure always announces itself
  (`49,568,236…`); the composition bar shows the whole value on focus.
  Landed with the mobile sibling's v0.4.4 (same rule, both surfaces).

* **[2026-07-26] v0.8.5 — the popped-out bell scales with its window (Chad).**
  The PiP face was pinned at 190px no matter how big the floating window got,
  leaving a lake of empty walnut beneath it. Fixed in **pure CSS, no
  listener**: `vw`/`vh` inside the PiP document resolve against *that*
  window's viewport, so `.bell-body.pip .bell-vis` sized at
  `max(110px, min(84vw, 54vh))` tracks the drag automatically; the countdown
  rides along on a `clamp()`. Floored so a tiny window still shows a
  readable lamp, height-capped so the controls never get pushed out of view.
  *Verified* by resizing the PiP target at three sizes: 300×540 → 252px
  visual, 460×760 → 386px, 220×380 → 185px; content fit and the Start button
  stayed in view at every size, and the in-page face is still exactly 190px
  when folded back home.

* **[2026-07-26] v0.9.0 — RICH NOTES: formatting you can see (Chad).**
    * *The complaint:* the notes showed `**bold**` literally. The B/I buttons
      only ever *inserted markers* — nothing rendered them.
    * *The constraint, stated plainly:* a `<textarea>` cannot display styled
      text. Live formatting means `contenteditable`. So the three note
      surfaces (section scratchpads, project notes, expanded editor) became
      contenteditable divs that still look like the old boxes.
    * *Decision — markdown stays the stored format.* Non-negotiable for two
      reasons: `Export Project Markdown` keeps working untouched, and the
      **mobile sibling reads the same field** — storing HTML would have
      broken lockstep. So this is a display/edit layer only: markdown in via
      `mdSet()`, markdown out via `mdGet()`, **zero schema impact**.
    * *Supported:* `**bold**`, `*italic*`, `~~strike~~`, and red. Markdown
      has no colour syntax, so **red rides as an inline
      `<span style="color:#c00">`** (Chad picked this over display-only) —
      the one form that still renders red when an export lands in
      Word/Outlook. "Black" is the absence of colour, not a marker.
    * *Implementation notes:* formatting runs through `document.execCommand`
      — deprecated, but it handles selection and caret correctly across
      browsers where hand-rolled Range surgery does not. **Paste is forced
      to plain text**, or a copy from Word drags foreign markup into a field
      that must serialise back to markdown. `mdWrap()` retired;
      `mdBullets()` rewritten for contenteditable.
    * *Bug caught in-harness, invisible by eye:* Chrome normalises
      `execCommand('foreColor','#c00')` to `<font color="#cc0000">`, which
      the red-detection regex missed — the colour rendered on screen and was
      then **silently dropped on save**. Every spelling of the red is now
      recognised. Lesson: when a browser rewrites your markup, the
      serialiser is where the data quietly dies.
    * *Verified:* eight-case markdown→rendered→markdown round trip, all
      lossless (including the trap case `5 * 3 = 15 and 2*2`, which must NOT
      become italic); tags actually render with no asterisks visible; a live
      scratchpad edit stores `**call** the bank` and survives a cold reload
      still bold; export still contains the markers; the expanded editor
      loads rendered and red persists to the stored markdown.

* **[2026-07-26] v0.9.1 — projects can point at their own workshop (Chad).**
    * *The question Chad brought:* a "Projects" tab as a linktree of
      companion web apps, **or** a per-project link in the Journal header?
    * *Decision — the per-project link, no new tab.* Reasoning, straight
      from the pattern we set today: **tabs are rooms**, and a linktree is a
      signpost, not a room. A "Projects" tab beside "Project Journal" would
      be two tabs whose names mean the same thing, and it would make you
      navigate *away* from a project to find the link *to* that project.
      The link is a **property of the project**, so it lives on the project.
    * *Shape:* one optional `p.appUrl`. A **⧉ Workshop** button appears in
      the project header only when set; a **⧉** mark appears beside that
      project in Recent, so the "linktree" view emerges for free without a
      surface to maintain. A bare domain typed in gets `https://` prepended.
    * *Vocabulary:* the companion app is a project's **workshop** — distinct
      from the bench, which is CTT itself. The bench links out rather than
      swallowing a project's detail.
    * *Schema-lockstep:* new project field, landed in both repos the same
      hour (desktop v0.9.1 / mobile v0.9.0). No `normalize()` change needed —
      the field is read with `||''` everywhere, so a db that predates it
      simply has no door. Verified against exactly that legacy shape.
    * *First workshop:* **Gertie** — a 1966 Volvo P1800S barn find from
      Chad's grandpa. Single-file build log: an SVG blueprint of the car
      that paints itself in as phases complete, 49 tasks across 8 gated
      phases, full-text search, trophy case. Notably it satisfies the
      anti-engagement ethos by construction: the progress visual is a mirror
      of **the car's state**, not a scoreboard of Chad's diligence.
    * *Verified* on both surfaces: legacy project shows no door and no ⧉;
      a bare domain stores as `https://…`; the door opens in a new tab;
      the ⧉ appears in Recent; the value survives a cold reload; clearing
      the field removes the door; no layout overflow on either.

* **[2026-07-26] Gertie moves in — the first workshop, hosted at /gertie/.**
    * *Decision (Chad):* rather than a separate repo and domain, the P1800S
      build log ships as a **folder inside this repo** — `src/gertie/` —
      served at `chiaro.chadstewartcpa.com/gertie/`. Cloudflare Pages' build
      output dir is already `src`, so the slug works with zero new
      infrastructure: no second Pages project, no second domain, one deploy.
    * *Why it's the right call now, and cheap if wrong:* moving a single HTML
      file to its own repo later is a five-minute job. Take the simple option
      when the exit is that cheap. The bench links out via the new
      **⧉ Workshop** field (v0.9.1) pointed at `/gertie/`.
    * *PWA layer added* (`sw.js`, `manifest.webmanifest`, `icons/`) because
      the whole point is a phone in a barn with no signal. **The worker's
      scope is `/gertie/`** — a worker registered at `/gertie/sw.js` cannot
      reach up and intercept the CTT app at the origin root, which was the
      one thing worth getting right about co-hosting. Verified explicitly.
    * *Icons* rendered from Gertie's own dashboard SVG — the P1800 profile in
      amber on petrol, her palette, not CTT's. Scar re-learned: pin the
      render frame (`overflow:hidden` + `--hide-scrollbars`) or the capture
      picks up scrollbars and a black band.
    * *Real find while testing:* her Google Fonts `<link>` was
      **render-blocking**, so the inline script could not run until that
      third-party request resolved or timed out — a stall before anything
      appears, in exactly the no-signal barn she is built for. Switched to
      the `media="print"` + `onload` async pattern; offline she now falls
      back to system fonts instantly instead of waiting.
    * *Storage boundary (the thing to keep watching):* Gertie and CTT now
      share an origin, so they share the **~5 MB localStorage budget**. Their
      keys don't collide (`p1800-build-log-v1` vs `ctt_v1`), but a phone
      photo is 3–5 MB before base64 inflation — **one photo could evict real
      ORDO data**. So the parked photo feature must use **IndexedDB** (Blobs,
      no base64, quota measured in hundreds of MB, separate bucket), never
      localStorage. Recorded here because the trap is invisible until it
      costs something.
    * *Verified* at 390×844: loads at the slug with 8 phases / 49 tasks; the
      reveal mechanic responds (completing Phase 1 took `lay-1` opacity
      0.10 → 1, odometer to 14%, one badge earned); the worker registered at
      scope `/gertie/` and cached 7 shell entries; **an offline reload
      rendered the full page with progress intact** — the barn test; CTT
      still loads at the root, is not controlled by Gertie's worker, and both
      storage keys coexist.

* **[2026-08-12] Gertie hardened, and PJT's v4.0.0 handoff audited against CTT.**
  A working session on the phone turned up three real defects and one
  imported one.
    * *Workshop links mangled same-origin paths* (v0.9.2 / mobile v0.9.1).
      `updateAppUrl` prepended `https://` to anything without a scheme, so
      `/gertie/` became `https:///gertie/` — the exact value the Gertie
      handoff told Chad to paste. Paths beginning `/` now pass through.
      **Standing rule that came out of it:** `appUrl` rides the synced db and
      the two surfaces sit on *different origins* (`chiaro` vs
      `chiaromobile`), so a relative path only resolves on whichever surface
      hosts the companion. **Synced fields take absolute URLs.**
    * *Gertie's notes did not survive a refresh on iPhone.* Not reproducible
      in Chromium at phone size, so rather than guess at Safari the fragile
      parts were fixed outright: the dead `window.storage` branch removed (if
      anything had ever defined it, reads returned null and writes went into
      the void — both silently); **pending debounced writes now flush on
      `visibilitychange`/`pagehide`**, because iOS discards backgrounded
      pages and a 260 ms promise-to-write-later dies with them; and storage
      errors stopped being swallowed. Chad confirmed persistence after.
    * *The save receipt learned to travel.* No save button — the log writes
      itself, and a button that does nothing is a lie while one that does
      something implies you're unsaved the rest of the time. But the receipt
      sat in the footer below 49 tasks, i.e. reassurance nobody would ever
      see. It now floats above the safe-area inset, fades after 1.7 s, and
      **a refused write does not fade** — amber, and it stays.
    * *Mobile audit — the margins weren't small, they were zero.* `.wrap` set
      the gutter with the `padding` shorthand and `.hero`/`.case` each carry
      their own `padding` shorthand later in the sheet, resetting the sides
      to 0 on two of three tabs. **This is the third time the shorthand-
      flattens-longhand trap has bitten across PJT and CTT.** PJT's journal
      says it: *some lessons need a lint rule, not a note.* Also fixed: the
      **iOS sub-16px auto-zoom trap** (search + notes were 15/14.5px — the
      same defect CTT Mobile fixed in v0.4.4, re-inherited by a file written
      elsewhere), 21 px tap targets grown to 44 px without changing the
      visual, and task names that were centre-aligned on phones because a
      `<button>` keeps the UA's centred text regardless of the flex parent.
    * *Decision — what to take from PJT v4.0.0.* Adopted now: `node --check`
      over extracted `<script>` blocks as a pre-flight, temp-file-then-swap
      for edits. **Next session: the jsdom test harness**, because the
      schema lockstep between the sibling repos is currently enforced by
      nothing but memory, and a corpus test against a real export is the only
      mechanism that would actually catch drift. Declined for now: the
      three-doors guide (CTT has one user, who wrote it), the AI help packet
      (no support burden here), the Actions matrix (belongs at the Phase 3
      Tauri wrap). Kept divergent on purpose: PJT scopes its scratch sheet to
      `sessionStorage`; CTT's lives in `db.scratch` and syncs, which is right
      for a belt carried across two devices.
    * *Pre-emptive scar, recorded before the feature exists:* when the scratch
      sheet gets copy-to-clipboard, **formulas must copy as results** (the
      dialect isn't Excel's) and **numbers must copy raw, not as displayed** —
      `1,234,567.50` pastes as *text* in any locale that doesn't group with
      commas. Silently wrong totals is the worst failure available to a tool
      an accountant uses. From PJT's journal; cheap now, expensive later.

* **[2026-08-12] Import takes an undo snapshot** (v0.9.3 / mobile v0.9.2).
  PJT's handoff found `applyImport('replace')` overwriting its journal with
  no safety copy while `restoreBackup` ten lines away did the right thing.
  **CTT had inherited the same defect, and worse:** `backupNow()` is gated
  behind `FS_ENABLED` (Tauri only), so the web/PWA builds had no file backup
  to fall back on — and the result *syncs*, so a wrong file imported on the
  phone reaches the desktop on the next push.
    * Both modes snapshot now. **Merge is destructive too**, which PJT's own
      fix didn't cover: days are combined with `Object.assign`, so any date
      present in both files is silently overwritten by the incoming one.
    * Sync credentials stripped going in, live ones re-attached coming out —
      same shape as `restoreBackup`'s `keepSync`, so a stale secret can't
      ride back in.
    * *If the snapshot can't be written the import BLOCKS* and offers an
      explicit override. The first attempt used a transient `flash()` and was
      useless — `save()` rewrites the status line moments later, so the one
      warning that mattered was invisible. Caught in testing, not in review.
    * No schema change: the buffer lives under `ctt_import_undo_v1`, outside
      `db`, so it never enters sync or export.
    * *Chad's own diagnosis from the PJT journal, which found this:*
      **documentation that tells the user to perform a safety step the code
      could perform itself is a bug report in prose.** Worth grepping the
      guide text of anything for that pattern.

* **[2026-10-20] v0.10.0 — the day's map: Blueprint grows a Day view (Chad).**
  Ask: "a daily time block calendar … similar to how Outlook looks, but a
  scratchpad version to make my plan without scheduling events in our Outlook
  database," and better still, view-only import of his real work meetings.
    * *Placement:* a **Week / Day toggle inside Blueprint**, not a new tab. It
      is the same room at a closer zoom (the week's three per day → one
      day's hours), and tapping a day's name on the board opens its map.
      Rooms stay five.
    * *Interaction:* Outlook-shaped. Drag across empty hours to sketch, drag
      to move, bottom-edge to stretch, click to rename, ✕ to remove; 15-min
      snap; overlaps sit side by side; now-line on today. `place →` drops one
      of the day's Blueprint three into the first open hour. A deliberate
      bridge between the two zoom levels of the *same* room. It does **not**
      touch Opening intentions, which stay separate as ratified 2026-07-22.
    * *Schema:* `db.blocks[date] = [{id,s,e,text}]`, minutes after midnight.
      Syncs and exports like the rest of the plan. **Lockstep debt:** mobile
      needs the one-line default; its normalizer preserves unknown keys, so
      nothing is lost in the meantime (verified on desktop against a
      legacy-shaped db with a canary key).
    * *Outlook, view-only, and the line that matters:* events are a
      **device-local mirror (`ctt_cal_v1`) outside `db`**. They never sync to
      KV, never appear in exports or backups, and nothing is written back.
      It's the employer's data: it stays on the device that fetched it, gone
      with *Forget*. Encrypted journals keep it in memory only.
    * *Two doors in:* (1) **Import .ics**, from classic Outlook's File → Save
      Calendar; zero infrastructure. (2) **↻ Pull feed**, a new optional
      `?feed=outlook` GET route on the sync Worker that fetches a published
      ICS link stored as the `ICS_URL` **Worker secret**. A browser can't read
      Outlook's ICS directly (no CORS), and the link is a capability URL, so
      it belongs with SYNC_SECRET, never in the app or repo. Inert until Chad
      redeploys the Worker and adds the secret. **Policy flag recorded:**
      publishing a work calendar may be off or prohibited at the firm; check
      before using door 2.
    * *Microsoft Graph OAuth considered and declined:* app registration plus
      likely tenant admin consent for Calendars.Read is a wall a personal
      tool shouldn't have to climb, and the ICS paths deliver the same
      read-only picture.
    * *ICS reader, hand-rolled (~120 lines, no library):* RFC 5545 unfolding,
      quoted TZIDs, Windows zone names → IANA, DST-correct wall-time
      conversion via `Intl`, RRULE DAILY/WEEKLY/MONTHLY/YEARLY with INTERVAL,
      COUNT, UNTIL, BYDAY ordinals, BYMONTHDAY, BYMONTH, BYSETPOS, WKST, plus
      EXDATE, RECURRENCE-ID overrides, cancellations, nested VALARMs skipped,
      cross-midnight splitting. Stored copy is pre-expanded to a window (45
      days back, 150 ahead) to stay small inside the origin's shared ~5 MB.
    * *Verified:* parser unit run in Pacific time against an Outlook-shaped
      fixture (exception skipped, moved instance replaces its original, 3rd
      Wednesday right Oct/Nov/Dec, Eastern invite lands 3 h earlier, UTC
      converts, DST boundary holds, COUNT exact, alarm text never leaks);
      CDP suite 30/30 with real mouse drags and a real file-input upload;
      the actual Worker code hosted under Node: 401 without the secret, 405
      on non-GET, and the in-app button pulls and draws the feed.

* **[2026-10-30] v0.11.0 — Primes: a prime-or-composite mental-math drill
  (Chad's handoff, lockstep with mobile v0.10.0).** A number from 2 to 999;
  call it Prime or Composite; every answer teaches the divisibility method.
  The mobile surface (chiaromobile) is the primary target; desktop carries
  the same engine.
    * *Placement (Chad, asked and answered):* a **sixth tab**, after Closing,
      not a pocket tool, even though "tabs are rooms, pockets are tools" was
      the pattern. A drill you sit down to is a room. `#primes` deep-links
      straight to it (a home-screen bookmark lands on the game).
    * *The streak, and why it doesn't break the ethos (Chad ratified):* the
      constitution says "no streaks… ever." The handoff asked for one. We
      kept it, **in memory only**: it resets on a wrong answer and dies on
      refresh or tab close. The ethos forbids *re-engagement* mechanics,
      chains that pull you back tomorrow. A counter that can't outlive the
      sitting is practice feedback, not a leash. The line, recorded so it
      holds: **nothing about the game persists, so nothing about it can
      summon.** Playing writes zero bytes to storage (verified).
    * *Open/Close lens:* on open, one number and two buttons, first function
      fast. On close, nothing to tidy and nothing held. Walk away mid-run and
      the bench is exactly as you left it.
    * *Engine:* identical in both sibling repos (byte-for-byte, asserted).
      Weighted buckets (obvious / threes / hard composites / primes) per tier
      in one `PC_CONFIG` object; never repeats the previous number. Every
      answer shows the method: `n = p × q` plus p's trick worked on n (chops
      re-applied while ≥100, one step per line so phones don't wrap
      mid-sum), or the root bound plus tappable primes that open their trick
      failing on n. Sheets: one at a time; ✕, backdrop, Escape; ← Back from a
      Checklist trick, never a stacked sheet.
    * *Deviations from the handoff, deliberate:* theme follows CTT's own
      tokens and Cream toggle rather than `prefers-color-scheme` (the
      handoff also says to match the site); muted red is `--danger` mixed
      toward `--muted`; reference "tables" render as grid rows, because the
      mobile surface keeps no `<table>`.
    * *Verified:* 168 primes; all 11 tricks agree with real divisibility on
      every n in 2–999 (10,978 cases) and every composite gets a ✓ worked
      example; spot checks 221/377/403/961/997; 1,000 draws per tier within
      ±2.4 pts of the weights, Hard never below 100 or a multiple of 2/3/5.
      UI suites with real taps: mobile 37/37 at 390×844 (answer buttons
      mid-screen, reference row in the bottom third, every button ≥48px, no
      sideways scroll, refresh → welcome), desktop 35/35. A screenshot caught
      the sheets falling back from monospace (the font variable was scoped
      inside the column the sheets render outside of), fixed and asserted.

* **[2026-10-30] Primes: try it first, then check (Chad's dogfood note).**
  A trick opened from the Checklist mid-question now shows only the trick
  and its generic example, plus **Check my work on n** (toggles to "Hide the
  work"; starts hidden on every open). From the answer screen the work stays
  visible, because the answer is already out. Also: the ✕ takes focus only
  when a sheet was opened from the keyboard (iOS painted the touch-focused ✕
  as a filled orange square), and game buttons get their own hover tint
  instead of the global accent fill that iOS leaves stuck on the last tap.

* **[2026-10-30] Primes becomes a pocket tool, and learns which primes you've
  found (Chad; desktop v0.12.0 / mobile v0.11.0).** *Revises two lines of the
  entry above:* it is no longer a sixth tab, and the game no longer writes
  nothing.
    * *Pocket, not room (Chad changed his mind, and the house pattern
      agrees):* **÷** in the appbar beside ▦ summons it **full screen** over
      any room, with a 48px ✕ in the top-right. Escape closes an open sheet
      first, then the pocket (and yields to app modals). Layer 80: above the
      scratch sheet (70), below modals (99); its own sheets sit at 90. The
      question survives closing; a refresh still starts at the welcome
      screen. `#primes` now opens the pocket over the Opening, and closing it
      clears the hash so the link works again. Five tabs again.
    * *The meter, and the one thing it remembers:* `db.primes.solved =
      {n: 'YYYY-MM-DD'}`, the first day each prime was **called Prime
      correctly**, on any tier. Composites, misses and repeats write nothing;
      a later miss never un-finds a prime. It lives in the synced db (not
      device storage) so iOS eviction can't erase it and it follows Chad to
      desktop. **SCHEMA LOCKSTEP:** the default landed in both repos the same
      hour, verified against a legacy-shaped db with a canary key.
    * *Why a 168-of-168 meter is inside the ethos:* it's **finite and
      completable**, a mirror of mastery like Gertie's car painting itself in,
      not a scoreboard of diligence. No reminders, no "come back," no
      decay. The found sheet keeps unfound primes **dark** (a tile, not the
      number), so it can never spoil a question. You light them by calling
      them.
    * *Verified:* mobile 59/59 and desktop 57/57 with real taps; acceptance
      20/20; engine still byte-identical across repos.

* **[2026-10-30] Checklist tricks close back to the Checklist (Chad's dogfood
  note; desktop v0.12.1 / mobile v0.11.1).** ✕ on a trick opened from the
  Checklist used to close everything, back to the question. Now ✕, the
  backdrop and Escape all close **just the trick** and land on the Checklist,
  ticks intact, and **← Back to checklist** moved from the header to a
  full-width button pinned at the bottom of the sheet (thumb zone). From the
  Checklist itself, ✕ closes all the way. Answer-screen tricks have no
  checklist behind them, so their ✕ still closes completely.

* **[2026-10-30] Primes sheets take the bottom half (Chad; desktop v0.12.2 /
  mobile v0.11.2).** Roots, Prime tricks, Checklist and every trick sheet
  are capped at 50dvh and scroll inside, so the number being worked on
  stays visible while you use them. The backdrop dim dropped from .55 to .3,
  so that number reads clearly instead of fading. Short, sideways screens
  (≤500px tall) get a 60px number so it still clears a half-height sheet.
  Measured: number fully above the sheet at 360×740, 375×667, 390×844,
  430×932, 844×390, 1280×720 and 1440×900.

* **[2026-10-30] Primes: room to breathe (Chad).** The number sat right on the
  top edge of a half-height sheet (11–20px). The question block now has extra
  space below it (`clamp(24px, 11vh, 96px)`), which lifts the number about
  30–40px. Measured: ~50px of air between number and sheet on every portrait
  phone and desktop, answer buttons still mid-screen, sideways phones keep
  their compact layout. *Test scar:* a CDP navigation that only changes the
  `#hash` can reuse the in-memory document, so a "fresh" measurement ran on
  the pre-edit page. Navigate via about:blank (or drop the hash) before
  measuring.

* **[2026-10-30] The pocket FAB goes everywhere and gains the Bell (Chad;
  desktop v0.13.0 / mobile v0.13.0).** *Revises "mobile-only divergence"
  above:* desktop adopts the same bottom-right ✦ button, and ▦/÷ leave its
  appbar too. A third tool joins the arc, **🔔 Bell**, which opens the
  tinker's bell from any room:
    * *Desktop:* calls the existing ⧉ pop-out (Document PiP, always-on-top
      window) directly from the click, so the user gesture holds. If it's
      already floating it says so rather than opening a second window.
      Browsers without Document PiP (Safari, Firefox) jump to the Time Card
      with the bell open.
    * *Mobile:* iOS has no floating windows, so the equivalent is the bell's
      **full-screen mode**. The FAB remembers the room it was opened from,
      shows the Time Card (the full-screen layer lives inside it), grows the
      bell, and ✕ or Escape returns to that room with the timer still
      running.
    * *Labels placed radially:* with three tools, left-hand labels collided
      with neighbours. Each label now sits just outside its own button along
      the arc direction, offset by the label box's reach along that
      direction (|ux|·w/2 + |uy|·h/2), so even the diagonal one clears its
      button. Asserted: zero overlaps at 360, 390, 430 and 1440 widths.
    * *Desktop skips hide-while-typing:* there's no on-screen keyboard to
      dodge, and the Time Card's many inputs would make the button flicker.
    * *Verified:* FAB suites mobile 19/19, desktop 16/16 (PiP path stubbed
      and the no-PiP fallback both exercised); Primes 63/61; acceptance 20/20;
      half-sheet geometry at every size; day map 30/30.

* **[2026-11-23] v0.14.0 — the week, down to the minute (Chad's three ideas).**
  One loop: name the week → plan the day → map the hours → ring the bell.
    * *Week focus:* a hero above the week board with three serif lines and
      happy checkboxes, stored in `db.weeks[sundayISO] = {focus:[{text,done}]}`
      (**schema lockstep**: mobile v0.13.1 carries the default the same hour).
      The Day view shows it as one slim strip instead.
      *Open:* the week's intent before the day's noise. *Close:* the week's
      rocks named and held; done ones strike through.
    * *"more" replaces the notes drawer:* each day keeps its three; everything
      past them is a checklist, **collapsed by default** ("▸ 4 more"), with
      Enter-to-add, ✕ to remove, and an emptied item leaving the list.
      Storage is just `day.win[3..]` (the legacy renderer already tolerated
      >3), so there's **no new field** for it. *Migration (Chad chose):* every
      non-empty line of an old free-form note becomes an item, once
      ("- ", "• ", "[ ]" stripped; "[x]" arrives done; duplicates skipped).
      The note text is **never deleted**; `day.noteMoved` records what was
      moved, so a note edited later on the phone only adds its new lines.
      Runs in `normalize()`, so it applies on load and on every sync pull.
    * *The tray:* the Day view's left column lists the day's three, then
      "more", as cards. Drag one onto the hours and a **30-minute block**
      lands under the pointer (15-min snap), linked by `block.ref` → the
      item's `id` (ids are minted lazily, so old items don't change until
      something points at them). The card then shows when it's on the map.
      "+ add an item" works here too. The old "place →" buttons are gone.
    * *The Now card + the bell:* replaces "The day's three". By default it
      **follows the clock**: the block (or Outlook event) under the
      now-line, preferring your own block, else the next one today. **Click
      selects** a block, event or card; **double-click renames** (counted as
      two clicks within 400ms, since a re-render would swallow a native
      dblclick); a click on empty hours hands it back to the clock.
      **▶ Start timer** rings the tinker's bell for the minutes *left*
      (the whole block if it hasn't started; disabled once it's over) and
      **floats it** via Document PiP (Chrome/Edge); elsewhere the card shows
      the live countdown. A 1-second heartbeat keeps the card and the
      now-line current while the Day view is open.
    * *Small fixes found by looking:* the now-line runs **behind** blocks,
      because over them it made a live block look struck through (done).
      The week hero hides on the Day view, which has its strip.
    * *Desktop first (Chad):* mobile carries `db.weeks` and the extra items
      (its board shows extras as extra slots, and it still shows the old
      note). Its UI for any of this waits until the design settles.
    * *Verified:* a fresh CDP suite, 40/40 with real mouse input. It covers
      legacy migration (incl. no double-move and a phone-edited note), hero
      typing and checking, the more-list add/remove/empty/collapse, the
      tray drag (preview, drop, link, a drop outside places nothing), Now
      card clock-following, the time-left bell + float, future and ended
      blocks, click/double-click, card selection, empty-hour release, tray
      checkbox vs drag, another day, cold reload, and export. Plus an 8/8
      regression sweep (every tab, the classic gestures, no uncaught errors)
      and a 4/4 mobile lockstep round-trip. *Test scars, again:* a modal
      left open by an earlier step silently ate pointer events (close with
      the app's own `open` class, not a guessed one); `:nth-of-type` counts
      the divider as a sibling; and the container's Chromium moved to
      `/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`.

* **[2026-11-23] Sandwich Tour moves in: the second workshop, at
  `/sandwich-tour/` (Chad).** A sandwich and sandwich-shop journal for a new
  personal project. Same pattern as Gertie: a single-file app in
  `src/sandwich-tour/`, its own PWA (manifest, scoped service worker,
  icons), linked from the CTT project through its ⧉ Workshop field.
    * *Shape:* **Journal** (sandwich, shop, where, date, ★1–5, price, bread,
      "go back?" yes/maybe/no, tags, notes, photos; search + tag chips),
      **Shops** (grouped case-insensitively, best average first, ties →
      more visits, with the best sandwich at each) and **Up next** (shops to
      try; "Ate here →" starts an entry pre-filled and clears it from the
      list on save). Butcher-paper light theme with mustard and pickle,
      plus a dark mode. Its own identity, like Gertie's petrol.
    * *The storage line that matters:* entries (text) in localStorage
      `sandwich-tour-v1`; **photos in IndexedDB**, downscaled on the phone
      to a 1600px JPEG plus a 360px thumb. This honours the 2026-07-26 rule:
      the origin's ~5 MB localStorage is shared with CTT, and one photo
      could evict ORDO data. It asks the browser for persistent storage.
      **Export** writes one JSON with photos inside; **Import only adds**
      (by id), so a wrong file can't overwrite anything. No sync, by design
      for now; Export is the backup.
    * *Scars honoured:* system fonts only (no render-blocking web font),
      16px fields (no iOS zoom), 44px targets, longhand padding (the
      shorthand-flattens-longhand trap), a save receipt that floats and
      **doesn't fade on a refused write**, and a worker whose scope is
      `/sandwich-tour/` and that also refuses any path outside it.
    * *Found in testing:* Edit opened the editor *under* the detail view
      (equal z-index, later in the DOM), invisible. A class check had said
      "open". The test now asserts the editor is what's actually at the
      centre of the screen. Also, the IndexedDB helper returned the request
      object for a missing photo, so deleted photos looked present; it now
      resolves `undefined`.
    * *Verified* at 390×844 with touch input, 37/37, twice:
      - a 2400×1800 photo is stored as 1600+360 JPEGs, with zero photo
        bytes in localStorage, and CTT's key untouched;
      - stats, search, tags, detail, edit-in-place, shops and up-next flows;
      - a cancelled entry leaves no orphan photo, and deleting an entry
        deletes its photos;
      - reload persistence, and an export/wipe/import round trip (a second
        import adds nothing);
      - an offline reload opens; the worker is scoped to `/sandwich-tour/`;
        CTT at the root is not controlled by it; no uncaught errors.
    * *Linking:* the project lives in Chad's synced db, so he sets its
      Workshop field himself. Use the **absolute** URL
      (`https://chiaro.chadstewartcpa.com/sandwich-tour/`); synced fields take
      absolute URLs, because desktop and mobile are different origins.

* **[2026-11-30] v0.14.1 — items move between days (Chad).** Each filled item
  on the week board, the three included, gets a faint **⋯** (item options):
  **‹ Move to [the day before]**, **Move to [the day after] ›**, **Remove**.
  A menu instead of inline ‹ › ✕ because the columns are narrow and three
  icons would eat the item's text.
    * *Where it lands:* one of the three keeps its rank, taking the first
      empty slot of the target day's three; if those are full it joins that
      day's "more", which opens so you see it land. A "more" item goes to
      "more". Its id and check travel with it. A slot it leaves stays an
      empty slot, so "more" never shifts up into the three.
      Remove on one of the three clears its slot. Crossing Sat → Sun goes
      into the next week, and the note says "(another week)".
    * *Left alone on purpose:* a day-map block made from a moved item stays
      on the day it was scheduled (blocks are per-day plans).
    * *Menu manners:* Escape, an outside click, scrolling, or a second tap on
      the same ⋯ closes it. It flips above its button near the bottom edge
      and stays on screen at the right edge.
    * *Verified:* 18/18 with real clicks (staged like Chad's Monday: three
      plus six more), plus the v0.14 suites unchanged at 40/40 and 8/8.

* **[2026-11-30] v0.14.2 — the week's "more" goes full width; ☕ + Break (Chad).**
    * *The more panel:* each day's "N more" stays in its column as a
      **selector** and always shows its count, so every day's load can be
      compared at a glance. Click one and that day's "more" opens in one
      **panel under the whole week**, at full width. Then items read in full
      and the column never grows. One day at a time: click another day's
      selector to switch, and click the open one (or the panel's ✕) to close.
      Changing weeks closes it.
    * *Moving from the panel:* each row has day chips **Sun … Sat**. The day
      it's on is marked and disabled. Sunday's rows add **‹ Sat** (last week)
      and Saturday's add **Sun ›** (next week). This answers the question in
      sight: Tuesday already has 4, Wednesday has none, so tap **Wed**. The
      panel stays on its day so you can keep sorting. A ⋯ move from a
      column into a full day still opens the destination's panel to show it
      land. ✕ removes; emptying an item's text removes it too.
    * *☕ + Break* (day-map header): a 15-minute block titled **Break** at the
      next open quarter hour. Today it starts from now, rounded up. Other
      days start from 9 AM. It steps past blocks and timed Outlook events,
      lands selected (so ▶ Start timer is one click away), and says when it
      landed. A second Break stacks right after the first.
    * *Scar fixed on the way:* short blocks used to claim 20 minutes of
      height for layout, so a 15-minute Break after a 15-minute call split
      into side-by-side lanes. A quarter hour now draws in its true 12px
      (`.dm-item.tiny`, one compact line), so back-to-back quarter hours
      stack.
    * *Verified:* the new panel and Break suite passed 30/30 with real clicks.
      The earlier suites passed unchanged in their tests (only their
      selectors were updated): 40/40, 18/18 and 8/8.

* **[2026-11-30] v0.14.3 — blocks stretch from either edge (Chad).** Chad
  found the 7px bottom strip hard to catch.
    * *Edge zones:* the top or bottom edge of a block is now a zone up to
      12px deep. The zone is decided from where you press, not by a thin
      element. On short blocks it scales to 28% of the height (at least
      3px), so there is always a middle left to move the block by. That
      holds even for a 15-minute Break.
    * *The top edge works too:* dragging it moves the start and keeps the
      end. It stops a quarter hour short of the end, matching the bottom
      edge's limit.
    * *Affordance:* a short accent handle sits at each edge. It is faint on
      hover or when the block is selected, and lights fully with the
      ns-resize cursor once the pointer is in an edge zone. The handles are
      hidden on quarter-hour blocks, which are too small for them. The
      zones still work there.
    * *Also:* a plain click on an edge now selects the block, as a click
      anywhere else on it does. Before, a click on the old strip did
      nothing.
    * *Verified:* the new edge suite passed 14/14. The earlier suites passed
      at 30, 40, 18 and 8; the regress suite only needed its selector
      pointed at `.dm-grip.bot`.

* **[2026-12-02] v0.14.4 — the day's three join the full-width panel (Chad).**
  The narrow columns clip long priorities. Before, they could only be read or
  edited there.
    * *What changed:* the panel now opens with **The three** (numbered 1–3,
      in bold), then **More**. The header reads "… · the three + N more".
    * *Same items, not copies:* the three are the same `win[0..2]` slots the
      columns show. Typing or checking in either place mirrors into the other
      as you go, with no re-render, so the cursor never jumps.
      `wbKeepFocus` puts the cursor back whenever the board does re-render.
    * *Controls:* each filled item gets day chips and ✕. A chip move keeps its
      rank when the target day has an empty slot among its three. ✕, or
      clearing the text, empties the slot and keeps it, so the more items
      never shift up into the three. An empty slot is just a place to type
      ("First thing" / "Second" / "Third"). Enter commits.
    * *Small extra:* hovering a clipped column item shows it in full.
    * *Verified:* the new suite passed 21/21. The earlier suites passed at 30,
      14, 40, 8 and 18; their row selectors were scoped to the more rows.

* **[2026-12-03] v0.14.5 — a checked item carries forward instead of moving
  (Chad).** The case: a follow-up was done today (check it, keep the record)
  but isn't resolved, so it needs to be on tomorrow's list too.
    * *The rule:* sending a **checked** item to another day (panel day chips
      or the column's ⋯) leaves it checked where it is, and puts an
      **unchecked copy, with a fresh id**, on the chosen day. The copy keeps
      its rank among the three when there's an empty slot; otherwise it
      joins "more". The day's record of what got done stays whole.
      Unchecked items still move, as before.
    * *Decided at click time,* from the stored state: uncheck an item first
      and the same chip moves it.
    * *Signals:*
      - chips on a checked row are dashed;
      - their tooltip reads "Carry an unchecked copy to … (this one stays
        checked)";
      - ⋯ says **Copy to …**;
      - the note reads "Carried to Fri 12/4 · … · unchecked there, still
        checked here".
    * *No pile-ups:* if an unchecked twin (same text) is already on the
      target day, nothing is added ("Already on …, unchecked").
    * *Left alone:* a day-map block linked to the original stays on its
      day; the copy is a new item with no block.
    * *Verified:* the new carry suite passed 14/14. The older suites still
      pass: three 21, panel 30, move 18, edges 14, plan 40, regress 8. Two
      older expectations were updated:
      - test-move had moved a *checked* item, so it now stages that item
        unchecked;
      - test-panel's "another day" Break date had become today, so it moved
        to Dec 10.

* **[2026-12-09] v0.14.6 — the floating bell gets loud when time's up
  (Chad). Revised: the bell's "never summons" rule, for the pop-out only.**
    * *Why:* Chad runs the bell muted and popped out while he works. The soft
      rung pulse in a 300px corner window got typed past, and blocks overran
      by 25 minutes.
    * *Why only the pop-out:* floating the bell is itself the request to be
      told. The in-page bell keeps its quiet pulse, and nothing else in CTT
      changes.
    * *What it does:* on ring while popped out, a fixed full-window block
      takes over the PiP document:
      - "Time." beating, the block's label (or "The block is yours to
        close."), **+5 min** / **+15 min**, and "Click anywhere to settle";
      - the background cycles amber ↔ deep red every 1.1s, with a flashing
        cream inner edge;
      - under reduced motion, a slower color fade with no beat.
    * *Settling it:*
      - a click anywhere, Escape, Enter or Space returns the window to the
        normal bell and clears the rung state;
      - +5 / +15 restart the same label for that long;
      - Reset, a new set, or typing in the Minutes box also clears it
        (`bellClearRung` → `bellAlarmOff`).
    * *Limits, for the record:*
      - a page can't resize or grow the PiP window, or steal focus;
      - the face scrolls in the small window, so the alarm hides the
        window's scrollbar while it shows; otherwise the block stopped 15px
        short of the right edge.
    * *Verified:* 15/15 against a **real** Document PiP window in headless
      Chrome, with screenshots taken from the PiP target itself. Plan 40,
      regress 8, carry 14 and panel 30 still pass.

* **[2026-12-10] v0.14.7 — ① ② ③ priority buttons in the panel; Primes
  leaves the ✦ fan (Chad).**
    * *Priority:* every filled row in the week's full-width panel has three
      small numbered circles before its day chips.
      - On a **more** row, tapping ② makes the item priority #2.
      - If #2 is empty, the item moves up and leaves more.
      - If #2 is taken, the two **trade places**: the old #2 takes the
        promoted item's spot in more, so nothing is lost or reshuffled.
      - On **the three**, the item's own rank is lit, and the others say
        "Swap with #…". Moving #1 to an empty #3 leaves #1 open, matching
        the rule that more never shifts up on its own.
      - Ids and checks travel with items, so day-map blocks stay linked.
      - The note names what happened ("“CSL YE schedule” is #2 · “…” moved
        to more").
      - `setPriority(ds,i,k)` sits next to `moveItem`.
    * *Primes:* it's a standalone native iPhone app now, so its ✦ button is
      gone on desktop and mobile (CTT Mobile v0.13.2). The arc re-lays
      itself for two tools. The drill's code, `db.primes` (schema
      lockstep) and the `#primes` deep link stay, so nothing is orphaned.
    * *Verified:* the new suite passed 18/18. The others still pass: three
      21, panel 30, carry 14, move 18, plan 40, regress 8, alarm 15. Mobile
      FAB check 5/5.

* **[2026-12-10] v0.14.8 — the scratch sheet goes keyboard-first: + starts a
  formula, and arrows point (Chad).**
    * *+ or − starts a formula*, Excel-style.
      - On commit, `+B6+B5` is stored as `=+B6+B5`; the parser already
        accepted unary ±.
      - Plain numbers (`+5`, `-12`, `-1,200.50`) stay numbers.
      - Text that merely starts with a dash ("- call the bank") stays text,
        because it doesn't parse as a formula.
      - `scIsFormula` makes highlighting and mouse pointing treat `=`, `+`
        and `−` alike.
    * *Arrows point.* In a formula, with the caret right after `=`, an
      operator, `(`, `,` or `:`, the arrow keys insert a cell ref instead of
      leaving the cell; further presses move the pointer and replace that
      ref. The pointed cell gets a dashed outline (`sc-pt`) and scrolls into
      view. Typing anything ends the span.
    * *Chad's tweak on Excel:* a new point **continues from the last cell
      pointed at in this edit** (Excel restarts from the active cell). So
      `+ ↑ ↑ + ↑` in B7 builds `+B5+B4`. A mouse-pointed cell counts as the
      last one too.
    * *Where it stays Excel:* a finished formula plus an arrow commits and
      moves; with no formula going, the arrows move between cells as
      before. Edges clamp, Escape abandons, and Shift and modifier keys
      aren't hijacked. It works in the composition bar too.
    * *Mobile:* no change needed. Its evaluator reads `=+…` formulas the
      same way, so synced sheets agree. Phones rarely have arrow keys.
    * *Verified:* the first scratch suite, 26/26 with real keystrokes:
      Chad's sequence, ranges via `(` and `:`, sideways pointing, the bar,
      mouse-then-arrow, number/text edge cases, and a reload. Plan, regress,
      priority and alarm suites still pass.

* **[2026-12-10] v0.14.9 — scratch cells: the focus ring traces the whole
  cell (Chad).**
    * *The cause:* each cell's input was a fixed 104px, while the table
      stretches columns to fill the sheet. The focus outline drew a smaller
      box inside the cell, and right-aligned numbers stopped short of the
      cell's edge.
    * *The fix:* inputs are `width:100%` (min 104px), and the ring is drawn
      on the cell (`td:focus-within`, an inset 2px accent) instead of the
      input.
    * *Mobile:* left alone. Its table shrink-wraps fixed-width cells, so
      there is no gap.
    * *Verified:* the scratch suite (now 29) checks that every input fills
      its cell and that the ring sits on the cell. Plan still 40.

* **[2026-12-10] v0.14.10 — the lit ① ② ③ is an undo (Chad).** On one of
  the three, the item's own lit number is now a toggle.
    * *What it does:* tapping it sends the item back to the **top of more**,
      right under the three where it's easy to find. Its slot stays an empty
      slot, so nothing else moves, and the item's id and check travel with
      it. The note reads "“…” is back in more · #2 is open".
    * *Round trip:* ② on it again puts it straight back. On hover, the lit
      number shows struck through.
    * *Code:* `unPriority(ds,i)` sits beside `setPriority`.
    * *Verified:* the priority suite is now 24/24. Three 21, panel 30, carry
      14, move 18, plan 40, regress 8 and scratch 29 still pass.

* **[2026-12-11] v0.14.11 — work/personal tags, a More filter, and scheduled
  times in the week panel (Chad).**
    * *Tags:* a W / P pair on the right of each filled panel row, just
      before ✕, mirrors ① ② ③ on the left.
      - Stored as an optional per-item `tag:'w'|'p'`.
      - With no tag, Chad's own convention applies: `^\d{1,2}p -` ("2p - …")
        reads as personal, and everything else defaults to work.
      - An explicit tap overrides the convention, so W on "4p - PTIN
        renewal" makes it work.
      - Tags travel with moves, carries and priority swaps.
    * *Filter:* All · Work · Personal chips with counts sit on the **More**
      line only. The three are never filtered or reordered.
      - The filter lives in memory, starting at All each visit.
      - An item added while a filter is on takes that filter's tag, so it
        stays in view.
    * *Times:* an item placed on the day map shows its earliest block's time
      (as the day map's own list does) in accent, just before ① ② ③.
    * *Schema:* `tag` is an optional item field with no default, so
      `mergeDefaults` doesn't change. Mobile edits items in place (checked:
      `planSlot`, no rebuilds), so the field survives sync the way `id`
      does. It is display-only on mobile for now; mobile doesn't render it.
    * *Verified:* the new tags suite passed 19/19 on Chad's own Friday.
      Priority 24, three 21 (heading check adjusted for the chips), panel
      30, carry 14, move 18, plan 40 and regress 8 still pass.

* **[2026-12-12] v0.15.0 — the rooms follow how Chad actually works
  (Chad). A deliberate pivot; nothing was deleted, only unshown.**
    * *What use showed* (Chad's notes, after weeks of real days):
      - **Blueprint is home.** Mornings roll yesterday forward and check
        off what's left, the Day map fits the day into blocks, and the
        bell keeps it honest.
      - **Time Card fell away:** the new job doesn't want coded
        minute-by-minute time.
      - **Journal is a quiet keeper** of long-term notes and links.
      - **Intentions were never used,** except as quick capture that
        should have landed on the Blueprint.
      - **The Closing didn't earn its place.** Hours meant nothing, the
        shelves read as a pile of open projects rather than a comfort,
        and "Tomorrow, at a glance" was always empty because the
        planning happened in the morning.
    * *Nav:* **Opening · Blueprint · Closing** first, as the daily arc.
      Then a divider and the quieter **Journal** and **Time Card**
      (borderless, muted). Then **▦ Scratch**, a top button that opens the
      scratch pocket over any room. The ✦ fan keeps Scratch and Bell.
    * *Opening:* intentions are out, and **Catch it** takes their place.
      It's one line, and Enter puts it at the end of today's more on the
      Blueprint. The art and the week at a glance stay. `db.intentions`
      is kept (unshown, lockstep untouched). `renderIntentions` stays in
      the file, uncalled, for an easy way back.
    * *Closing,* rebuilt on the constitution's two honest ways to be done:
      - Emerson heads it: "The reward of a thing well done is to have done
        it." (*Essays: Second Series*, 1844).
      - **Done today** (completed) lists today's checked Blueprint items.
      - **Still open** (entrusted): each item can be checked off right
        there, or sent with **Mon →** to the next workday. **Send all N to
        …** moves the lot with one note. Moves use `moveItem`, so ids,
        tags and ranks follow the usual rules.
      - **<Next workday>'s three** is an entry spot that writes straight
        to that day's Blueprint #1–3. ‹ › steps the day. "The next
        workday" skips the weekend (Fri/Sat → Mon), because Chad works
        M–F.
      - The grass and "It was enough." stay.
      - Intentions, hours given and the shelves left the room (data
        intact).
    * *More panel:* a **⏱ by time** chip sorts timed items first in time
      order (untimed keep their order after them). It's a view only; the
      stored order never changes.
    * *Leaning in:* the Blueprint as the single place a day is planned,
      checked and carried, with Opening and Closing as its bookends.
      Closing now does real, wanted work (entrusting and seeding
      tomorrow) instead of reporting.
    * *Leaning away:* time accounting, session intentions, and
      project-shelf counts as a closing signal. All are still in the file
      and the data, one tab-click or one un-comment away.
    * *Verified:* a v0.15 suite of 30/30 with real input:
      - nav;
      - Catch it;
      - every Closing action, including the weekend skip and stepping
        days;
      - the time sort (view-only).
      Tags 19, priority 24, three 21, panel 30, carry 14, move 18, plan 40,
      regress 8, scratch 29, alarm 15 and edges 14 still pass.
    * *Mobile followed the same day* (CTT Mobile v0.14.0; see mobile
      DECISIONS):
      - three rooms, with Journal and Time Card moved into the ✦ fan;
      - the Blueprint as week (the three plus a more chip) → day (List |
        Calendar) → an item sheet that schedules by start time and a
        15-minute duration;
      - the same Catch it and Closing.

* **[2026-12-12] v0.15.1 — the Closing folds (Chad).** In real use, the
  Closing happens late and in a hurry; nobody is triaging twelve items on
  the way out the door.
    * **Still open** starts folded: "Still open · 13 ▸", with **Send all
      13 to Mon →** right beside it, and a faint one-line preview of the
      items. Rolling everything to the next workday is the one-tap default.
      The list stays a tap away for the days there's time to close loops
      ("done enough, just waiting on a reply").
    * **Done today** folds too, to a one-line ✓ summary, so the win is
      seen without taking the screen.
    * Tapping a title (or its preview line) unfolds it. The choice holds
      for the session.
    * *Goal:* the next workday's three and "It was enough." sit on one
      screen without scrolling, on both surfaces. Mobile tightened the
      quote's spacing to get there (CTT Mobile v0.14.2).
    * *Verified:* v15 suite at 35/35, adding the folded defaults, the
      count + chevron + Send all line, one-line previews, and unfolding.

* **[2026-12-14] v0.15.2 — ✓ Done this week, and a name-clash fix (Chad).**
    * *Why:* on Mondays Chad notes in the new job's goals software what he
      did last week. The board's checked items are struck through and
      scattered across seven columns, which makes them hard to read back.
    * *What:* a **✓ Done this week** button on the Week toolbar (hidden on
      Day) opens a plain list of everything checked off: the week focus,
      then each day's three and more, grouped by day. There is no
      strikethrough and the text is full strength; it's a record, not a
      to-do list.
      - ◀ ▶ step weeks, and it opens on the week being viewed.
      - All / Work / Personal narrows it, with Work ready for the work
        note. Personal items show a small P under All.
      - **Copy list** puts a tidy text version on the clipboard: "Week of
        Dec 6 (work)", then day headings and "- item" lines.
      - It only reads data; nothing is stored.
    * *Scar fixed: the `shiftDay` name clash existed on desktop too.*
      - v0.14.1 (Nov 30) added `shiftDay(ds,n)` for date math. That name
        already belonged to the Time Card's day stepper, `shiftDay(n)`.
      - With two function declarations, the later one wins, so the Time
        Card's ◀ ▶ have thrown `ds.split is not a function` since then.
        Nobody noticed because the Time Card fell out of use.
      - Mobile caught the same clash in testing on Dec 12. Desktop had
        already shipped it.
      - Now: date math is `dayPlus(ds,n)` on both surfaces (15 call sites
        converted), and the Time Card has its stepper back.
      - The lesson: grep for an existing name before adding a function in
        a single-file app, since JavaScript won't warn about a
        redeclaration.
    * *Verified:* the new suite passed 16/16, covering grouping,
      checked-only, no strikethrough, the P mark, the Work filter, exact
      copied text, stepping weeks, the empty state, hiding on Day, and the
      Time Card's ◀ ▶ again. All twelve earlier suites still pass.

* **[2026-12-28] v0.15.3 — day-map quick adds, and one name per item
  (Chad).**
    * *Quick adds* sit in the day map's header: **☕ Break** (15),
      **🍽 Lunch** (60), **🌙 Closing** (15), and blank **+ 30** / **+ 60**.
      - Each lands at the next open quarter hour with room for its whole
        length, around blocks and Outlook. That starts from now today, and
        from 9 AM on other days.
      - The new block lands **selected**, so ▶ Start timer is one click
        away. That matches Chad's real order when winging it: start the
        clock, name it after. `addBreak()` is now
        `dmQuickAdd('Break',15)`.
    * *One name per item:* a block dropped from an item kept a *copy* of
      the item's text. Renaming the block ("Jenny Teamflect" → "Jenny &
      Teamflect") changed only the copy.
      - Now a linked block (`ref`) shows its **item's** text (`blkTitle`).
        Renaming the block renames the item, so the list on the left, the
        week view, the panel and Closing all follow.
      - An item renamed elsewhere shows its new name on its block.
      - Clearing a linked block's name never blanks the item, and Escape
        cancels a rename.
      - The Now card and Copy Day Map use the same names.
    * *Naming an unlinked block makes it an item* in that day's more,
      linked by `ref`, so it shows on the left with its time, on the week
      and at Closing.
      - Routine names (Break, Lunch, Closing) stay plain blocks.
      - This also applies to blocks sketched by dragging across the hours.
        That changes the "scratchpad" day map a little, and is easy to
        narrow if it's unwanted.
    * *Fix found on the way:* `save()` set the status pill to "Saving…" and
      then to "Saved" 220ms later. That stomped any note shown in the same
      moment ("Sent 13 to Mon", "… is on the day's list now"), so notes
      after an edit barely flashed. `save()` now leaves the text alone
      while a note is showing (`flashUntil`).
    * *Testing note:* the CDP suites lived in the session scratchpad and
      were lost again with a container change (the 2026-10 handoff had
      already flagged this). The harness was rebuilt.
      - The new quick-add/rename suite passed 26/26.
      - A smoke suite passed 11/11: sketch-drag, tray drop, move, stretch,
        the Now card, ✕, Closing's Send all and the week panel.
      - The older suites weren't re-run, because they no longer exist.
      - Committing a test harness into the repo is now overdue (Scheduled).

* **[2026-12-28] The test harness lives in the repo (Chad: "please build that").**
    * *Why:* about 400 browser checks were written from Oct to Dec, all in
      the cloud session's scratchpad, and they were lost twice when the
      machine was replaced. Nothing re-checked older features, so a real
      bug slipped through: the Time Card's ◀ ▶ broke on Nov 30 and stayed
      broken until Dec 14. `DECISIONS.md` (the audit log) said it worked; a
      log can't notice that something has since broken.
    * *What:* `tests/`, run with `cd tests && npm test` (about 30 seconds).
      - Playwright drives a real Chromium with real mouse and keyboard
        input. `run.js` serves `../src` itself (no Python, no build), gives
        each suite a fresh context, and fails any suite with an uncaught
        page error.
      - 8 suites, 104 checks: data and migrations, nav and the Opening, the
        week board and panel, the day map, the Closing, the scratch sheet,
        the Time Card and bell, and the workshop apps.
      - It's in `tests/` with its own `package.json`, not at the root, so
        Cloudflare Pages (output `src`) never sees it.
    * *Proved:* `CTT_SRC=` points the runner at a copy of the app. With the
      Nov 30 `shiftDay` clash planted back into a copy, the Time Card suite
      goes red (`◀ steps back a day ✗`, `ds.split is not a function`). The
      real app is green.
    * *The rule* is now in CLAUDE.md: run the tests before every merge, add
      checks with every change in the repo (never only in a scratchpad),
      and grep a name before declaring a function.
    * *Not yet:* the mobile repo's harness (a separate repo, not attached
      to this session). Also not yet: running the tests automatically on
      every PR as a GitHub Action, which is cheap on Linux runners. Both
      are Scheduled.

* **[2026-12-28] Desktop builds: Windows joins macOS, builds run on demand,
  and the wrap becomes CTT (Chad: "please do all of that"). This is a
  pivot, and the Phase 3 "macOS wrap of CTT" step arrives early.**
    * *Why now:*
      - The Mac `.dmg` job ran on **every push to main**, which meant 76
        merges and a 15-minute Mac build each. The latest run failed only
        because GitHub had no Mac runner free ("job was not acquired…
        capacity constraints on macOS arm64").
      - Chad wants a Windows build too.
      - The wrap was still Phase 0's PJT identity, though it already
        bundled the current `src/`.
    * *Triggers:* Run workflow on the Actions tab (with an optional
      `release_tag`), or push a `ctt-v*` tag. No more builds per merge.
    * *Windows:* adding "msi" to the targets alone can't work. Tauri
      builds installers only for the OS it runs on, so there's a second
      job on `windows-latest` that makes an `.msi` and an NSIS setup
      `.exe`. Mac stays a universal `.dmg`. Bundle targets are `"all"`
      (each OS builds its own kinds).
    * *Releases:* a Release job publishes **whichever installers built**,
      so a busy Mac queue never holds back the Windows download.
    * *Build tooling:* the Tauri CLI now comes from npm (prebuilt) instead
      of `cargo install`, which saves several minutes a run.
    * *Identity:*
      - productName and window title are **Chiaro Tinker Tools**, version
        `0.15.3`, and the Cargo package is `chiaro-tinker-tools`.
      - The **identifier is `com.chiarotinkertools.ctt`**, as CLAUDE.md
        planned. Data nests under the identifier, so the desktop app
        starts with fresh storage; Cloud Sync or Export/Import brings data
        across. The browser and PWA are untouched.
      - The `pjt-trophy` tag still reproduces Phase 0.
    * *CSP (the scar said never ship `"csp": null`):*
      - `default-src 'self'`.
      - Inline scripts and styles are allowed (CTT is one file of them).
      - Google Fonts are allowed for Gertie: the CSP test caught that
        before shipping.
      - Network goes only to `'self'`, Tauri IPC and `https://*.workers.dev`
        (the sync Worker and its Outlook feed).
      - `object-src 'none'`, `form-action 'none'`.
      - `dangerousDisableAssetCspModification: true` is set **on purpose**.
        Otherwise Tauri adds script hashes, and browsers then ignore
        `'unsafe-inline'`, which would silently kill every
        `onclick="…"` in the app.
      - A Sync Worker on a custom domain would need adding to
        `connect-src`.
    * *Verified:*
      - `npm run test:desktop` serves every page under that exact CSP and
        fails on any CSP report: 104/104, and normal mode is still 104/104.
      - The workflow YAML parses.
      - Per the scar, **green build ≠ working app**: the real test is to
        install it, edit something, and confirm it saves.

* **[2026-12-03] Pips — the third workshop, a daily tally you pop
  (Chad).** Lives at `src/pips/` → `/pips/` as its own PWA (manifest,
  scoped worker, icons), the same pattern as Sandwich Tour. It is
  **deliberately generic**: it never names what is being counted. Chad wants
  to use it for any goal and keep the goal private.
    * *The ritual:* day N presents N as tally groups, one at a time and
      centered:
      - a **10** pops into two **5**s;
      - a 5 pops into five ones;
      - each one pops flat into a dimple, and dragging a finger along a row
        pops it like a real pop-it.
      The counter climbs with every one. A finished group settles into the
      strip at the top as a glyph: a ten is a disc ringed with ten pips, a
      five has five, and a one is a single pip. Each decade has its own hue
      (coral, amber, mint, sky, violet). Day 50 takes 65 pops.
      A day's loose ones (1–4) are drawn big, so Day 1 is one inviting
      bubble.
    * *The day counts on the FIRST pop.* The rest is ceremony, so leaving
      halfway never loses the day. One pop per calendar day. After that,
      Today shows the summary and a closing line ("That's today. The rest
      of it is yours."), with nothing else to do. That is the anti-engagement
      close.
    * *Hitting the goal:* reaching it exactly gets a fanfare and a single
      rain of bubbles. Nothing else is gamified: no streak-break alarms, no
      reminders, no badges.
    * *Three screens behind a ⋯ menu:*
      - **Today**;
      - **Free play** (1–100, never recorded, for tuning the feel);
      - **Activity**:
        - date stamps per day, with the pop time or "added later";
        - goal (default 50);
        - "Missed one? Count a past day" (never twice, never today);
        - remove a day (with a confirm);
        - **Start over**, which keeps the run in Past runs;
        - a sound toggle;
        - Export / Import (Import replaces, after a confirm, and
          normalizes the file).
    * *Storage:* `localStorage['pips-v1']` (dates only), through one
      load/save seam. It touches no other key. Phone-only by design; the
      Activity screen says so and points at Export (non-negotiable 5).
    * *Feel:* Web Audio pops, pitched by size; `navigator.vibrate` where it
      exists (not on iOS); `prefers-reduced-motion` honored.
    * *Verified:* 35/35 at phone size with real touch events. Covered:
      - days 1, 5, 7 and 50 (65 pops, including the finger-drag);
      - Free play 43;
      - switching screens mid-pop;
      - every Activity action;
      - import cleanup;
      - storage isolation.
    * *2026-12-03, later — the menu became a radial fan (Chad).*
      - The top-right ⋯ is gone; a quiet round button now sits in the
        bottom-right corner, within thumb reach.
      - Tapping it dims the screen and arcs three pop-it bubbles out along
        a quarter circle, 100px out: **Today** (coral, up), **Free play**
        (amber, up-left), **Activity** (mint, left).
      - Each label sits outward along its own bubble's ray, so none can
        collide. The current screen is ringed. The button turns into ✕.
        Tapping outside, or pressing Escape, folds it back.
      - Free play's controls and the Activity list leave room for the
        corner.
      - Service worker cache bumped to `pips-v2`.
      - *Verified:* 43/43, adding checks for the corner placement, the arc
        geometry, the current-screen ring, no overlaps, closing, and the
        controls clearance.

## 💡 The Parking Lot (Future Ideas — deliberately open)
* ~~**Intention-on-open / enough-on-close ritual**~~ — **SHIPPED in base form:**
  intention-on-open as the Opening tab (v0.3.0), enough-on-close as the
  Closing tab's "It was enough." check (v0.4.0). Still open from the original
  idea: the *active* mirror that names the "five more minutes" impulse out
  loud when the named intentions are met mid-session. Revisit after dogfooding
  the Opening→Closing loop.
* **Brand illustration — "Plagued by Concepts."** *[2026-07-19]* Rodin's
  *Thinker*, seated on his plinth, contemplating a plague-doctor mask instead of
  resting his chin — art-historical, dry-witted, memento-mori; the literate,
  myth-soaked voice made visible. Two original renderings exist: a clean
  single-continuous-line version (the *animatable* asset) and a richer
  cross-hatched engraving (static frontispiece — and effectively the Atelier /
  Alchemist's-Ledger palette incarnate). **The plague mask alone = the app
  icon**; the full figure = the between-states "mental canvas." Original art
  only; renders ink-on-cream or gilt-on-walnut from one file. Working direction:
  *Atelier as the surface, Plagued-by-Concepts as the soul.*
* **Line-draw ritual screens — boot + think mode.** *[2026-07-19]* The single-
  line art animated in code (SVG `stroke-dashoffset`, staggered per path),
  **duration as a parameter**: ~6s draw on boot, slow/looping in "think" mode,
  pause-on-tap as a fidget-lamp for re-centering. One drawing, two rituals.
  Intentionally-slow boot as anti-engagement in its purest form — it *spends*
  the wait asking "what did you come for?" (this is the concrete embodiment of
  the intention-on-open ritual above), never apologizing for it. Intention
  prompts live in the `db` as a growable pool, drawn at random — open-mode sets
  intention ("What is this session for?", "What would be enough, today?"),
  think-mode re-centers ("Held, not solved. That is also progress."). **Not
  video** (Veo caps ~8s; baked timing, heavy files, compression smears fine
  line-work): centerline-trace the clean art → stroked paths → `stroke-
  dashoffset`, duration as a parameter. Image-gen (Gemini) is the renewable
  style engine for more figures (mask solo, the tinker's bell), each traced into
  the same draw-engine. **Working proof-of-concept now lives in the repo:
  `assets/chiaro-ritual-screen.html` (8s Open + 2min Think + tap-to-pause) and
  the traced art `assets/thinker-single-line.svg` (~40 stroked paths).** Open
  art-direction question: should the mask draw *last*, arriving in his open hand
  as the final gesture? (probably yes — decide when it ships.) On graduation
  into the single-file app: do an archival-quality retrace, and inline the fonts
  (the demo links Google Fonts — the app's CSP forbids external calls).
  Deliberately parked until the MVP daily loop is real.
* **Brand line language** — *[2026-07-20]* one continuous line, no fills,
  generous negative space: the style rule is that the man and his plague are
  literally the *same stroke*. Amber (#F2A24A) on near-black in-app; ink on
  cream for exports. The mask-alone glyph is a candidate capture button — "tap
  the plague to set it down." The etched/lithograph rendering is a separate
  *tattoo track*, not the app. Not locked.
* **Personal task surface** — separate tab or other form; mechanism
  deliberately undecided. Don't over-spec.
* ~~**Tinker's bell**~~ — **SHIPPED 2026-07-25 (v0.6.0)** in base form: ember-field
  timer in the Time Card, block-linked durations, one ring + pulse-until-
  noticed. Still open from the original idea: sound design iteration, a
  bell⇄time-entry tie-in beyond duration pre-fill, and the lock-screen Live
  Activity (parked with iOS native, mobile repo M2). Never "pomodoro."
* **Project templates** (Phase 2) — bookkeeping cadence, advisory framework.
* ~~**Cross-device sync**~~ — **SHIPPED 2026-07-21** as Worker+KV (see change
  log). Remaining follow-on: at-rest encryption of the KV blob (below).
* **At-rest encryption** — PJT's AES-GCM + PBKDF2 pattern, if/when warranted.
* **CTT macOS bundle identifier** — pick deliberately at Phase 3 wrap
  (e.g. `com.chiarotinkertools.ctt`); Phase 0 keeps PJT's.
* **Code signing / notarization** — required for any distribution beyond
  family right-click-open; consciously deferred. *[2026-07-18]* Chad has a
  paid Apple Developer account, so this is unlocked whenever we want it:
  Developer ID cert + notarytool via GitHub Actions secrets (runtime
  injection, per the no-secrets rule). Also the gate-opener for native iOS.
* **PJT ↔ CTT backport notes** — lightweight log of improvements general
  enough to flow between the sibling apps.
