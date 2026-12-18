# CV source

`cv.html` is the source of `../Tadesse_CV.pdf` (the "Download CV" file on the site).

To update the CV:
1. Edit `cv.html` (add a publication as a new `<li>` at the top of the list; counts and numbering update automatically).
2. From the repository root run `node cv/build.js` (needs Playwright with Chromium). The "updated" date is set to today, and every "Download CV" link gets a new `?v=` so visitors get the new file, not a cached one.
3. Commit both `cv/cv.html` and `Tadesse_CV.pdf`.

Fonts in `fonts/` are Latin Modern (GUST Font License), from the `fonts-lmodern` package.

## Short CV

`cv-short.html` is the source of `../Tadesse_CV_short.pdf`, a 3-page academic CV (A4) linked from the homepage.
It is written by hand, so update it when roles, grants or headline numbers change, then run `node cv/build-short.js` from the repository root and commit both files.
