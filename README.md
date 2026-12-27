# KTMB
KTMB Schedule

## Seremban Line Timetable

[`seremban-timetable/`](seremban-timetable/) is a departure-board style timetable for the KTM Komuter Seremban Line (Batu Caves ↔ Pulau Sebang): pick two stations to see the next train, the full day's departures, every stop, and a live on-board tracker.

- `index.html` is the page itself, exported from the claude.ai artifact.
- `data/timetable.json` is a snapshot of the timetable data (weekday from 27 Apr 2026 and 10 Nov 2026, weekend from 14 Nov 2026), exported 5 Nov 2026.

When the page runs on claude.ai it reads the live database, and editors can upload new KTM PDFs at `#admin`. Anywhere else, it loads `data/timetable.json` instead.

### Updating the timetable from this repo copy

1. Open the page and go to **Manage timetables** (`#admin`).
2. Upload the new KTM timetable PDF, check the preview, and save it. You can also make revisions live, delete them, and compare them.
3. Changes are saved **in your browser only** until you click **Export timetable.json**.
4. Replace `seremban-timetable/data/timetable.json` in the repo with the downloaded file and commit. Everyone then sees the update.

### Hero

The rider view opens with a full-bleed photo hero (React + Tailwind CSS), hidden on the admin page. Its source is in `seremban-timetable/hero/src/`; the built `hero.js` and `hero.css` are committed so GitHub Pages needs no build step. After editing the source, rebuild with `npm install && npm run build` inside `seremban-timetable/hero/`. Tailwind's reset is turned off, so it doesn't change the rest of the page.

While the live tracker is showing, the hero becomes a slim photo strip (no headline or button), so the whole tracker fits on one phone screen. The first panel always rises over the bottom of the hero, so the tracker or the station picker is visible on first load. The photo fades out at the bottom into the page, and in the glass look a soft ambient light (warm amber and Seremban blue) sits behind the panels. It is turned off for *Reduce transparency* and *Increase contrast*.

Photo: [KTM Komuter Class 92 @ Bangsar](https://commons.wikimedia.org/wiki/File:KTM_Komuter_Class_92_@_Bangsar_20230710_(53332466205).jpg) by Takeshi Aida, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/), resized. The credit also shows on the hero itself.

### Appearance

Spacing follows an 8px grid (4px only as a half step inside small parts) and text uses one type scale: 12/16, 14/20, 16/24, 20/28, 24/32, 32/40 and 48/48 (size/line height). Both are CSS variables at the top of `index.html` (`--s8`, `--t-md` and so on), so new parts should use those rather than raw pixel values.

The page uses a glass look over a rail-track background by default. Switch between **Glass** and **Classic** under **Appearance** in the admin view; the choice is saved in `timetable.json` (`"look"`), so it reaches everyone once the exported file is committed. Riders who turn on *Reduce transparency* or *Increase contrast* on their device always get solid panels.

From 1 December to 6 January (Malaysia time) light snow falls across the page. It is decorative only: taps pass through it, screen readers skip it, and it stays still for riders who turn on *Reduce motion*. Outside those dates it does not load. To switch it off, choose **Off** under **Appearance → Falling snow** in the admin view, then export and commit `timetable.json` (`"snow"`).

Visitors who upload a PDF only change their own browser's copy; the published timetable changes only when a new `timetable.json` is committed. To preview locally, serve the folder over HTTP (e.g. `python3 -m http.server` inside `seremban-timetable/`), because browsers block `fetch` from `file://`. To publish, enable GitHub Pages on this repo.
