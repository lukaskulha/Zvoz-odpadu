# Zvoz odpadu (Čaňa, Geča, …) – rules for changes

One static PWA for several villages. No framework; `scripts/build.js` only copies files into `dist/`,
writes one page per village and `push/data.mjs` for the push notification functions. Netlify deploys every push to `main` automatically.

## Villages
- Each village is one file `obce/<id>.js` (dates, PDF link, second tab, village-specific texts in sk/hu/en).
  The id is the web address `/<id>/`. The order on the "choose your village" screen is `OBCE_ZOZNAM` in `obce/zoznam.js`.
- Adding a village: copy an existing file, change everything, add the id to `OBCE_ZOZNAM`,
  add `<script src="/obce/<id>.js"></script>` to `index.html`, add `"/obce/<id>.js"` and `"/<id>/"` to `PRE` in `sw.js`,
  optionally add `og/<id>.png` (1200×630 link preview). `node scripts/check-i18n.js` reports anything missing.
- Every village has `okres` (district, shown in brackets in the village list) and `op` (waste company: short, full, site).
- Other companies than KOSIT: copy `obce/hviezdoslavov.js` – it explains `B` (bio), `B2` (two-day collections), `K28` + `freqSwitch`
  (mixed waste every 4 weeks), `K6` (6 times a year), `until` (calendar for a part of the year only), `outBy` and `since`. Types without days (e.g. no `S`) are not shown.
- `info: "yard"` = second tab is the collection yard (needs `yard` + `zd_*` texts), `info: "other"` = "Other waste" (needs `other` + `io_*` texts).
- Never put village-specific data into `index.html` or `i18n.js`.
- `xmas.js` = Christmas countdown (header + daily welcome animation, 1 Nov – 24 Dec), same as in the Home-organizer app; its texts are the `xmas_*` keys in `i18n.js`.
  Other scripts that call `T()` must be listed in `JS_FILES` in `scripts/check-i18n.js`.

## Push notifications
- App side: `PUSH` in `index.html` (switch in the reminders card) and the handlers at the end of `sw.js`.
- Server side: `netlify/functions/push.mjs` (`/api/push`, on/off and choices), `push-send.mjs` (schedule), logic in `push/core.mjs`,
  storage and sending in `push/server.mjs`. Subscriptions and the VAPID key pair live in the Netlify Blobs store `push`; never commit or log keys.
- Dates and texts come from `obce/*.js` and `i18n.js` via the generated `push/data.mjs` (not committed); a text the server needs must be listed in `PUSH_KEYS` in `scripts/build.js`.
- Reminder times are defined twice: `R` in `index.html` and `REM` in `push/core.mjs`; a new hour also needs its two UTC hours in the `push-send.mjs` schedule.
- `npm test` runs the check, the build and `scripts/push.test.mjs`. Only these functions use npm packages, the app itself has none.

## Translations (SK, HU, EN) – mandatory
- All user-visible text lives in `i18n.js` (`sk` is the reference) or, if it differs per village, in `obce/<id>.js` → `t`.
  Never write visible text directly into `index.html`: add a key to **all three languages** and use `T("key")`
  (or `TP("key", n)` for plurals, or `data-i18n="key"` / `data-i18n-aria="key"` in markup).
- `{obec}` in a text is replaced with the village name in the current language.
- Plural values are arrays of 3 forms `[1, 2–4, 5+]`; placeholders (`{n}`, `{t}`, `{x}`…) must match in every language.
- Dates use `fmtDate()` (locale from the `locale` key), never a hard-coded `"sk-SK"`.
- Before committing, run `node scripts/check-i18n.js` – it must report 0 errors.
  Netlify runs the same check (`netlify.toml`) and stops the deploy if it fails.
- Strings that users never see (analytics labels) may stay Slovak; mark the line with `i18n-ignore`.
- Hungarian texts were machine-translated; ask the owner before larger wording changes.

## Releasing
- Bump `APP_VERSION` in `index.html` and the cache name `C` in `sw.js` for every release.
- Every new file the app needs offline must be added to `PRE` in `sw.js`.
- Paths in `index.html` are absolute (`/i18n.js`), because the same page is served at `/`, `/cana/`, `/geca/`.
- Test locally: `node scripts/check-i18n.js && node scripts/build.js && python3 -m http.server 8000 -d dist`.
- Commit messages in Slovak, short summary of the change.
