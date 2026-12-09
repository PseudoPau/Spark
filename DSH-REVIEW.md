# DSH Review — Editorial Next

Base: main @ 715be3f9bf7395c6ef820e211e27e66378a82df2. Review branch only; do not deploy/merge without author acceptance.

## Intent
Magazine + Cabinet with a local Machine. Front-load an actual interaction and content rather than a large project explanation. Keep quiet article reading, existing manuscript/export/authoring boundaries, and existing public hash URLs.

## Implemented
- Responsive editorial spread: compact brand, orbital material collision (three curated pairs, swap/reveal/links), note candidate, real event-coordinate-map and Eveneedle preview, existing lens and selected essays below.
- Read / Play / Index navigation; separate #play view shares the same machine instance; #note-completeness independent reading view.
- Eight new editorial candidates (011–018), clearly labeled; 002 and 005 archived, excluded from list/random/featured, direct legacy links retained. 16 active + 2 archived; existing quote unchanged. Manual spark swap instead of automatic text replacement.
- Build validation accepts archived records with reasons and independent review candidates without inventing a chapter link. Publication allowlist unchanged.

## Review scope
1. **Visual**: check 1440×1000, 390×844, 320px. Is the first viewport compelling? Are the materials legible, motion meaningful, composition less like a generic dashboard? Improve typography, density and overlap; avoid reducing this to another giant masthead.
2. **Content**: review 011–018 as AI-assisted candidates, not signed author originals. Inspect the note for claims and tone. Four-week/three-hour rule derives from earlier discussion/historical draft; the current chapter 06 export does not contain that exact rule, so it is labeled a related old essay, not verified quotation. Find original experiment plan before publication. No new external material was licensed/verified here. Original map and existing Eveneedle screenshot reused. The note's chair diagram is an illustrative sketch, not evidence. Keep the current quote until author approves restoration and source version is identified.
3. **Interaction**: swap all three pairs, reveal/collapse, follow each material/result; use keyboard, touch, reduced motion. Move Home → Play → Home and confirm pair state. Check #note-completeness and #spark-011…018 direct loads, old #spark-002/#spark-005 archive labels, #artifact, #featured, #spark-machine, #contents, #preface, all eight chapter and section links. Check browser back/forward and scroll restoration, especially nested note/fragment/essay transitions. Existing hash architecture is intentionally retained this round; no claim of complete history refactor.
4. **Engineering**: run commands below. Existing browser suite was written for the earlier optical/four-tab UI, and contains stale assumptions even at base; update tests to current behavior rather than weakening real coverage. Confirm no private material enters Pages. Confirm CSS and JS responsive and accessibility behavior, no console errors.

## Commands
```sh
git fetch origin
git switch codex/spark-editorial-next
python3 scripts/build.py --check
python3 scripts/build-pages.py --output /tmp/spark-editorial-next-review
python3 -m unittest discover -s tests -p 'test_*.py'
node --test tests/content-admin.mjs tests/optical-model.mjs
python3 -m http.server 4341 --bind 127.0.0.1 --directory /tmp/spark-editorial-next-review
# Open http://127.0.0.1:4341/editorial-preview/
```

## Evidence / limits
Remote source-level verification: JS parses after removing its module import for syntax-only check; no duplicate HTML IDs or missing statically referenced DOM IDs; all curated pair destinations match existing fragment/chapter/note hashes; 16 active, 2 archived, 8 review candidates. No actual browser render, Pages build or full test suite run in this environment (GitHub DNS unavailable in execution container). Do not treat these checks as runtime acceptance. Capture screenshots and fix issues during DSH review. The note is presently authored inside the page for this small slice; a unified editorial material schema, verified external collection, more experiments and scalable publication pipeline are next steps, not done. No runtime LLM.
