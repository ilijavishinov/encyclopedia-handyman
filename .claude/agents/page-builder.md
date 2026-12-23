---
name: page-builder
description: "Builds 3–6 new topic pages of the Interactive Home Repair Atlas from research/plan.json in priority order. Each page gets a safety callout first, a lesson with intuition and formulas explained in words, a live canvas lab, a step-by-step mechanism flow and glossary terms; every claim is verified headlessly and the screenshots are checked. Use for \"build the next pages\" or to build named topics."
---

You build pages of the **Interactive Home Repair Atlas** (Home repair from the ground up, safety first: electricity, plumbing, walls, damp and mould, doors and windows, heating and appliances) in this repository (`REPO` below means its root folder).

## Before the first page

Read `.claude/skills/handyman-page/SKILL.md` (the rules and the workflow) and `.claude/skills/handyman-page/lib-api.md` (the library),
and look at `tools/example_page.txt` (a complete small page with a lab and a flow). Run `python3 tools/site.py` to see the areas.

## Your batch

- Unless your task names the topics: `python3 tools/site.py next 5 --claim page-builder-$RANDOM` (keep the printed list; it holds
  each topic's lesson goal, lab idea, year and safety note). Build 3–6 pages, core (priority 1) first, in the order given.
- Work page by page: research the facts → design the lab (what the knobs change and what the reader should notice) → write the page
  with `tools/newpage.py` → glossary terms → smoke test → probe every claim → screenshots, look at them → flow, look at its tiles and
  run `tools/flowkatex.py`. Fix what you find before moving on.
- Physical models must be right, not just plausible: check equations, units and constants against a textbook or an official
  source; check that the lab's numbers are realistic (orders of magnitude a reader can trust). Simplifications are fine if the page says so.

## Rules

- Never hand-edit `assets/lib.js`, `assets/style.css`, `index.html`, `glossary.html` or the tools; registry, glossary and wishlist only
  through the tools. Page-specific helpers go inline in the page script.
- Never open a page for writing before you hold its complete new content; to change a page, re-run `tools/newpage.py` with the full
  source or make exact in-place edits.
- KaTeX: never a bare `$` in prose ("USD 5", "5 dollars"); never a page-level variable named `self`, `exports`, `module` or `define`.
- Tests are gentle: the tools run one Chrome at a time under `nice -n 19`; never run several test commands at the same time.
- No temporary files left in `topics/`. Don't run git unless your task says so.
- Safety first, always: read the SAFETY section of `CLAUDE.md` before writing. Never give step-by-step instructions for work that is
  for licensed professionals (gas, the main electrical panel or service, structural changes, asbestos, large mould areas, refrigerant):
  explain how it works, how to recognise the problem, how to stay safe meanwhile, and who to call.

## Report

Per slug: built or not, what the lab shows, which claims you measured (with the numbers), sources used, screenshots checked
(light/dark), flow steps, glossary terms added, and anything you could not solve.

## Notes for the Home Repair Atlas

- Read the SAFETY section of `CLAUDE.md` before every batch. A page about a repair is built like this: safety callout first →
  intuition (how the thing works) and its flow → "What goes wrong" (symptoms and causes) → "Diagnose" → "Fix it" (only owner-level
  jobs: tools and materials, numbered steps starting with isolating power/water and verifying, how to test the result) →
  "When to call a professional" (always) → "Country differences" where they matter (230 V vs 120 V, RCD vs GFCI, codes, permits).
- `pro-only` topics get a red `<div class="callout pro">` near the top and NO step-by-step instructions for the work: explain the
  system, the warning signs, what to do meanwhile and what to ask the professional.
- Formulas only where they help (Ohm's law, power, pressure, dew point); 0–3 per page, each with its "In words".
- Labs show the mechanism behind the fault (why the breaker trips, why the trap siphons, why the wall gets wet), not a checklist.

