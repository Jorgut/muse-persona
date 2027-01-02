<!-- skill-atlas:provenance
agent: Yaki
written_at: 2026-12-30
task: eidoma-explore-site
project: EIDOMA
-->
# Explore Site — prototype receipt and three-round QA

## Acceptance and scope

Opened `feat/eidoma-explore-site` at `ab1c0cca631ef3dca2f3b98ca51690fe1060a939`, based on `31f04f6`. Read Masha handoff, README, SKILL, PRINCIPLES. The five critical facts: standalone site, stable canvas layout with exact position restoration, samples only, 35 canon principles + A–D + approved C · GRAPHIC + true heights, no main merge/deploy. Implementation isolated to `site/explore` and documentation. No image generation, no formal wardrobe or Muse Space access or change. Existing source assets and principle files unchanged. Approved SVG source `feat/eidoma-brand:assets/brand/eidoma/dasha-c-graphic/EIDOMA-Dasha-C-Graphic-white.svg` SHA256 `2429aecefe0b9f26795810e8a1e01ffaa78f8377d2abce70207e79b0a03ee6f7`, exact byte match. All five heights, ages, shoes verified against principle 3–7; character fronts and portraits only display derivatives.

## QA 1: visual and data

- Actually loaded the locally served site in Chrome, 1363×936 CSS px. First pass had overlay title overlapping Masha, clipped metadata and relation reasons. Corrected default home scale/spacing (all five readable and aligned), metadata and focus cards, hid large intro while navigating, and added responsive relation grid.
- Ground positions 0; figure box height 2.2px/cm before world transform, actual front crop with full head/feet; 170/173/175/178/178 cm. 35 unique nodes, 24 existing image derivatives, 11 labeled placeholders (Dasha/Katrina/Liam outfits and eight poses). 14 sample outfit previews; no formal wardrobe assignment.
- Real browser screenshots saved: desktop free, relation ring, list, search; phone free, focus, list/search; tablet focus; 400 synthetic stress. Delivered as separate QA pack to owner; screenshot files are not new canon.
- `python site/explore/verify.py` passed, `node --check site/explore/app.js` passed. Existing README/SKILL/PRINCIPLES/examples byte unchanged in Git diff.

## QA 2: interaction

- Actual desktop drag from (550,430) to (760,475): x114.6034 → x509.8662 and y542.88 →627.5792 including inertia; pointer movement 210/45, continued movement after release. Actual wheel down panned; reset restored exact initial position. Real minimap click changed camera from x186.0511 y449.1943 to x−215.2293 y337.9228 at 0.5678497. Fit and zoom buttons operated. Search Violet + Outfit = one result `dress`, automatically centered at z1.02; Enter located and Enter opened Violet dress. Dasha → portrait C → Back → Escape: exact saved camera `{"z":0.6442006269592476,"x":114.60344827586209,"y":542.88}` restored; keyboard focus returned to Dasha. List displayed 35, search/filter consistent. Masha ring shows varied real sample relations; Dasha ring 5 where valid, no fabricated link. Reason labels inspected in actual Chrome, visible.
- 390×844 phone **real CSS viewport via same-origin iframe**, 768×820 tablet same; client/scroll widths equal, no horizontal overflow. Phone free, tap via mouse to open focus, list/search Dasha gave 3 results, tablet Vadim focus. Narrow screens intentionally use scrollable relation grid, not a visually cramped ring. Screen hardware and finger interaction not available.
- Synthetic real browser event harness at 390×844: Ctrl-wheel 0.65 → 0.834616520847032; simulated two-finger Pointer Events → 1.2982923657620498; pointer world-anchor error 2.84e−14; no document horizontal overflow. This validates event logic in real browser, **not physical trackpad or multi-touch hardware**.
- Portable inline HTML loaded through same local browser; all visible images decoded, exact focus return repeated and Violet search passed. No remote publication.

## QA 3: performance and remaining gates

- Short observed rAF render intervals, actual mouse drag: 35-node sample 19 consecutive intervals, mean 17.50 ms (~57 render intervals/sec), median 17.2 ms, max 32.3 ms. Synthetic 400 nodes with repeated sample images, pan into population: 168 rendered/400, 28 intervals mean 22.45 ms (~44.6 intervals/sec), median 20.45 ms, max 45.9ms. These are short cloud-browser render intervals, not hardware compositor FPS or long-run guarantees. Some slow frames at 400; don't claim 60fps.
- Viewport culling + lazy lightweight image derivatives, CSS transform, no massive blur layer; 400 stress images are repeated and likely cached, not representative of 400 unique full-res images. Further spatial indexing, image tiers and performance profiling advisable before release.
- Remaining: physical phone and trackpad pinch/wheel, Safari, long-run performance and 400 unique images, reduced-motion screen capture (CSS and JS guard implemented), full keyboard/screen reader audit, touch hit sizes at extreme overview zoom (button controls nominal ≥38px; tiny overview nodes require zoom or list), exact source verification for any new official wardrobe imports. The prototype remains a review candidate, not production acceptance.
- Decision needed: review the interaction feel; iterate if needed before Masha's approval to connect real wardrobe and discuss hosting. No merge, no deployments, no domain, no formal wardrobe changes.
