# Low-angle true-transparent retry success record (2027-01-02)

Two of three low-angle lying-pose outfits passed the true-transparent conversion on the 2027-01-02 23:15 (Beijing) retry round. The third remains pending. Text-only record; no images are included.

## Route and exact wording

- One generation attempt per pending item through the transparent-original generation route, using that item's own source image as the single reference image.
- Exact request wording, unchanged for every item: "改成 Masha 3D 真透明版"
- Nothing was worn or set as the current look, and nothing was stored in the wardrobe; owner confirmation is still required before storing.

## 1) Red Christmas sweater — succeeded

- An earlier attempt the same evening was blocked with no candidate returned. This round used the same recorded route, same source reference and same exact wording, and passed on the first attempt.
- Why it succeeded cannot be determined: no recorded variable changed between the blocked attempt and this one, so it may simply be retry variance. Do not treat the wording as a proven fix.
- Candidate: square true-transparent original with a real alpha channel (alpha range 0-255, genuinely transparent areas, not white, not checkerboard, no cut-out).
- QA passed: character identity (round face, large clear glasses, straight bangs with two side strands, low side bun), outfit matching the source (red off-shoulder knit, white fluffy trim, gold leg chain), same lying low-angle pose, both legs anatomically continuous from foot through ankle, calf and knee to thigh with no floating feet, clean edges.
- Final size 1152x2048 by proportional rebuild only: the square candidate was scaled proportionally and centred on a transparent 1152x2048 canvas. No squeezing, stretching or cropping of the figure.

## 2) Light beige slim dress — succeeded

- First attempt on this item, same route, same exact wording, passed.
- Candidate: square true-transparent original, real alpha channel verified in the file as above.
- QA passed: same identity checks, outfit matching the source (light beige off-shoulder slim knit dress with fluffy trim, gold leg chain), same lying low-angle pose, continuous legs, clean edges.
- Final size 1152x2048 by the same proportional rebuild.

## 3) Pink knitted sweater — still pending

- The attempt returned true-transparent candidates, but none passed QA: face drift toward a cartoon look in some, a plastic outline in another, and the closest added an extra anklet chain not present in the source.
- Rule reinforced: a candidate failing identity, outfit-match, pose, leg-continuity or clean-edge QA stays pending and is retried; true alpha alone is not a success.

## QA rule summary

Verify the candidate file itself before calling it a success: real alpha channel with genuinely transparent areas, character identity, outfit matching the source, same pose, anatomically continuous legs, clean edges, and 1152x2048 final size reached by proportional rebuild only.


## Correction (2027-01-02, owner review)

The red and beige results recorded above are withdrawn: both bodies were truncated by the bottom edge of the square generation frame, and centring the square on a tall transparent canvas exposed the horizontal cut. QA had checked alpha, identity, outfit and leg continuity but not full-body completeness inside the frame. Both items are reopened for retry from zoomed-out full-body references. QA rule added: the whole body (head to feet, including torso, hips and arms) must lie entirely inside the frame with margin; any body part cut by a frame edge fails QA outright, however good the alpha, identity or outfit.
