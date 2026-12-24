---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

## Scope

The one landing page, `src/pages/index.astro`. Mode: Persuade.

## Visitor and action

Android tinkerers deciding whether to sideload an alpha. They need to believe that only the model runs in the cloud and that the phone does the building. Action: go to the GitHub release (the download bar), or read the source. Proof: the README's facts, then real phone screenshots once captured.

## Constraints

No test counts, no test-phone name. Name and URLs come from `src/site.ts`. No fabricated screenshots; the example build is labelled as an example. Sources of truth for claims: the app's README and docs/STATUS.md (the user accepted "the README and STATUS are the source of truth, and every claim on the page must match them" in the planning round), so Builder capabilities listed only in STATUS are allowed.

## Direction contract

The owner chose the direction (2026-12-24): match the redesigned app, in its
minimal layout, navy theme and hints of a terminal. This replaces the pocket
calculator.

THESIS: The page is a chat in the app. The visitor asks, the page answers, and the message box at the bottom is the way in.

FIRST VIEWPORT: `> smallwright` and Source at the top, the headline in Cascadia Mono, an example of one build with its steps and block bar, the four questions, and the download bar.

SIGNATURE: the download bar, built like the app's message box, stays in reach for the whole page.

## Unresolved

The Builder's own screens, a recording of one build and a water tracker are left out until they are taken from a phone with the new look (owner, 2026-12-24: the old water tracker did not look good and the old recording showed the old flow).
