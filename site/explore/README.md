# EIDOMA Explore — standalone interaction prototype

## Local preview

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory site/explore` and open `http://127.0.0.1:8000/`. This serves the lightweight thumbnails only. No backend, tracking, installation or formal wardrobe access is required.

For a self-contained, higher-resolution preview, run `python3 site/explore/pack.py /path/to/EIDOMA.html` with a new output filename and open that file in a browser. The pack includes the 14 corresponding WebP samples from `examples/outfits` for the featured dress and focus view.

## Interaction

- Explore starts on Violet dress. Drag or use the wheel or arrow keys to pan. Pinch or use Ctrl + wheel to zoom around the pointer. The zoom percentage resets the view. Open the locator for the minimap and Fit all.
- Click a reference or press Enter to see related items. Follow another item, step back through history, or use Escape to return to the original camera or Gallery scroll position. Narrow and short screens use a scrollable grid instead of the desktop ring.
- Use / to search. Enter locates the first match, then Enter opens it. The filters apply to both Explore and Gallery. To compare heights, filter Type to Character and show all five matches. Click the EIDOMA mark to clear filters and return to the opening view.

## Data and checks

Both views use `data.json`. The 35 references include five characters, five portrait crops, 14 illustrated outfit samples, three outfit placeholders and eight pose concepts. Only Masha and Vadim have illustrated outfit samples. Relations describe example metadata and pose rules. They do not establish official wardrobe assignments or clothing physics. The five front views share a foot line and a scale of 2.2 canvas units per cm. The Dasha C · GRAPHIC mark and original art are unchanged.

The canvas uses a fixed layout in `app.js`, CSS transforms, pointer events, requestAnimationFrame and a 150 px rendering buffer. An axis wraps only when the seam fits outside the viewport. Filters and the expanded overview have finite bounds. Gallery provides an alternative to selecting small overview targets. Reduced motion disables inertia and transitions.

Run `python3 site/explore/verify.py` to check the sample data, source files, character facts, principle count and mark hash. Run `node --check site/explore/app.js` for syntax. The served `qa-viewport.html` exercises narrow viewports and simulated gestures. Add `?stress=400` to the main page URL for repeated sample cards. This does not measure 400 distinct assets.
