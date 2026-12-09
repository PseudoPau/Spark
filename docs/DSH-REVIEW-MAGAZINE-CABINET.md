# DSH review — Spark / Magazine + Cabinet

Branch: `editorial/magazine-cabinet`. Do not merge or deploy until the author accepts the rendered experience.

## Decision

The home is an editorial composition, not the cover of Graybox. Cabinet-like mixed media follows an immediately operable material-pair machine; Graybox is one publication. Keep cream, black, orange and acid green but put real material ahead of a giant logo. The existing reader, lens and chapter routes are retained as reader.html. No new framework or runtime AI.

## Files

- `editorial-preview/index.html`: new home, full explorer, searchable directory, detail routes (`?view=play`, `?view=index`, `?item=...`).
- `editorial-preview/edition-next.json`: 15 items (including 2 external references, 2 real image assets, 2 longer notes, and the existing collection) and 6 curated relations. All text edits/proposals remain explicitly review candidates; no wholesale overwrite of Graybox.
- `editorial-preview/reader.html`: preserved former main index and reading logic. Old chapter / fragment hashes at the new entry redirect here. Logo goes back to the new home.
- `scripts/build-pages.py`: whitelist the two new assets and validate item/pair references; retain existing privacy boundary.

The rejected chair and location-tool prompts are excluded from the new discovery pool. The historical sparks.json is deliberately unchanged because old identifiers and quote validation must remain intact. Old archive/reader URLs can still expose those historical items; decide how to hide them from the legacy public list without breaking incoming links. Do not claim they were removed from all routes.

## Run / review

```sh
git fetch origin
git switch editorial/magazine-cabinet
python3 scripts/build.py --check
python3 scripts/build-pages.py --output /tmp/spark-magazine-review
python3 -m http.server 4341 --bind 127.0.0.1 --directory /tmp/spark-magazine-review
```

Open http://127.0.0.1:4341/editorial-preview/. Use a fresh output directory for subsequent builds.

Please prioritize visual and content judgment over merely making test assertions pass:
1. At 1440x900 and 390x844, does the machine plus note immediately draw attention, and does the first action make sense? Check movement, legibility, overlap, touch and reduced-motion. The orbit is decorative, while actual cards change with real pair input; consider improving that relationship if motion feels superficial.
2. Check next-pair cycle, selecting A/B, no-result path, reveal/hide, links from results to actual materials. Check keyboard operation and browser history.
3. Check every item link, filters, refresh, browser back, old #chapter-01 through #chapter-08, sections, #contents, #sparks. Verify two existing image assets render and Eveneedle link works. Legacy #featured / #artifact / #method currently use the existing reader's fallback, not new standalone equivalents.
4. Review the writing. Keep concrete material, natural Chinese and honest uncertainty. The two external entries have links and bibliographic labels; review the source details and use official records, do not add unlicensed reproductions. Do not treat hypothetical examples as observed experiments.
5. Inspect the build whitelist, run existing tests, add a new browser smoke suite for this edition. Existing publication-browser.mjs references old optical-desk IDs and is already out of sync with the main HTML fetched at the time of this change. Do not blindly loosen those tests; separate preserved reader tests from new homepage tests. README and old architecture records describe Editorial 14, not this new branch; update after direction is accepted.

## Verification and limits

GitHub read-back: new homepage module passed JavaScript syntax compilation; edition JSON parses, contains 15 unique IDs, and all six pair references resolve. Build script updated but Python build, browser render and end-to-end interaction were NOT executed in this session (connected browser unavailable). No claim of visual acceptance or successful deployment. This is a working-source review candidate, not a verified release.

Please capture actual screenshots and a short interaction recording, fix issues on the same branch, and leave a concise review note with remaining trade-offs. Keep main and GitHub Pages unchanged pending author review.
