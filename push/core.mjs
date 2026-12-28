/*
 * Push notifications – logic shared by the two Netlify functions (netlify/functions/push*.mjs).
 * No network or storage of its own, so scripts/push.test.mjs can test it.
 *
 * Village data and texts come from push/data.mjs, which scripts/build.js writes from obce/*.js and i18n.js
 * on every deploy: new dates or villages need no change here.
 */
import { createHash } from "node:crypto";

export const TZ = "Europe/Bratislava";
/* the same reminders as R in index.html: day before / on the day, hour in Slovak time */
export const REM = { p7: ["p", 7], p13: ["p", 13], p19: ["p", 19], d6: ["d", 6], d7: ["d", 7], d10: ["d", 10] };
const TYPES = ["K", "B", "S", "P", "L"];
const FREQ = { 14: "K", 28: "K28", 6: "K6" }; // KF in index.html
/* push services of the browsers; anything else is refused, so the function cannot be made to call other servers */
const HOSTS = [/^fcm\.googleapis\.com$/, /^updates\.push\.services\.mozilla\.com$/, /^([a-z0-9-]+\.)*push\.apple\.com$/, /^([a-z0-9-]+\.)*notify\.windows\.com$/];

const pad = (n) => String(n).padStart(2, "0");
/* days are handled as UTC midnights, so summer time does not matter */
export const dayUTC = (y, m, d) => new Date(Date.UTC(y, m - 1, d));
export const addDays = (t, n) => new Date(+t + n * 864e5);
export const iso = (t) => t.toISOString().slice(0, 10);

/* current day and hour in Slovakia */
export function localNow(now = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: TZ, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", hourCycle: "h23" }).formatToParts(now).map((x) => [x.type, +x.value]));
  return { day: dayUTC(p.year, p.month, p.day), hour: p.hour };
}

export const subId = (endpoint) => createHash("sha256").update(endpoint).digest("hex").slice(0, 40);
export const subKey = (obec, endpoint) => "s/" + obec + "/" + subId(endpoint);

export function okEndpoint(e) {
  if (typeof e !== "string" || e.length > 1024) return false;
  try { const u = new URL(e); return u.protocol === "https:" && !u.port && !u.username && HOSTS.some((h) => h.test(u.hostname)); } catch { return false; }
}
const b64 = (s, min, max) => typeof s === "string" && s.length >= min && s.length <= max && /^[A-Za-z0-9_-]+=*$/.test(s);
export const okSub = (s) => !!s && okEndpoint(s.endpoint) && !!s.keys && b64(s.keys.p256dh, 80, 100) && b64(s.keys.auth, 16, 32);

/* what is stored for one device; null = invalid request */
export function record(data, body) {
  if (!body || !okSub(body.sub) || !Object.hasOwn(data.OBCE, String(body.obec))) return null;
  const list = (v, ok) => [...new Set(Array.isArray(v) ? v : [])].filter((x) => ok.includes(x));
  return {
    e: body.sub.endpoint, k: { p256dh: body.sub.keys.p256dh, auth: body.sub.keys.auth },
    obec: body.obec, lang: Object.hasOwn(data.I18N, String(body.lang)) ? body.lang : "sk",
    t: list(body.t, TYPES), r: list(body.r, Object.keys(REM)),
    kd: body.kd === "f" ? "f" : "t", kf: Object.hasOwn(FREQ, String(body.kf)) ? body.kf : "14",
  };
}

const has = (o, k, t) => ((((o.D[t.getUTCFullYear()] || {})[k] || {})[t.getUTCMonth() + 1]) || []).includes(t.getUTCDate());
/* types collected in the village on day t for a household (kd = Thursday/Friday street, kf = every 14/28 days or 6 times a year) */
export function typesOn(o, t, { kd, kf }) {
  return TYPES.filter((k) => {
    if (k !== "K") return has(o, k, t);
    return has(o, o.freqSwitch ? FREQ[kf] : "K", o.daySwitch && kd === "f" ? addDays(t, -1) : t);
  });
}
/* can anyone in the village have a collection on day t? (saves reading the subscriptions) */
export const anyOn = (o, t) => TYPES.some((k) => has(o, k, t)) || (!!o.daySwitch && has(o, "K", addDays(t, -1)));

/* reminders due in this hour: [["p", day of collection], ["d", …]] */
export const due = ({ day, hour }) => Object.entries(REM).filter(([, r]) => r[1] === hour).map(([id, r]) => ({ id, g: r[0], day: r[0] === "p" ? addDays(day, 1) : day }));

function text(data, o, lang, key, p = {}) {
  const v = (o.t[lang] || {})[key] ?? data.I18N[lang][key];
  p = { obec: o.name[lang] || o.name.sk, ...p };
  return v === undefined ? "" : v.replace(/\{(\w+)\}/g, (m, x) => (p[x] !== undefined ? p[x] : m));
}
const fmt = (data, lang, t, opt) => t.toLocaleDateString(data.I18N[lang].locale, { timeZone: "UTC", ...opt });

/* notification for one device and one due reminder, or null */
export function message(data, rec, d) {
  const o = data.OBCE[rec.obec];
  if (!o || !rec.r.includes(d.id) || (o.outBy && d.g !== "p")) return null; // bins out before 5:00: only the day before makes sense
  const ks = typesOn(o, d.day, rec).filter((k) => rec.t.includes(k));
  if (!ks.length) return null;
  const L = rec.lang, T = (k, p) => text(data, o, L, k, p), dm = { day: "numeric", month: "numeric" };
  const name = ks.length > 1 ? "type_" : "typeFull_";
  const body = [T("push_body", { d: fmt(data, L, d.day, { weekday: "long", day: "numeric", month: "long" }) })];
  if (ks.includes("B") && has(o, "B2", d.day)) body.push(T("two_note", { a: fmt(data, L, d.day, dm), b: fmt(data, L, addDays(d.day, 1), dm) }));
  else if (T("put_out")) body.push(T("put_out"));
  return { title: T(d.g === "p" ? "ics_alarm_before" : "ics_alarm_on", { x: ks.map((k) => T(name + k)).join(" + ") }), body: body.join("\n"), url: "/" + rec.obec + "/", tag: "zvoz-" + iso(d.day), lang: L };
}
export function hello(data, rec) {
  const o = data.OBCE[rec.obec];
  return { title: text(data, o, rec.lang, "push_hi"), body: text(data, o, rec.lang, "push_hi_sub"), url: "/" + rec.obec + "/", tag: "zvoz-hi", lang: rec.lang };
}

/* sends everything due now; store = Netlify Blobs store, send(rec, msg, ttl) rejects with {statusCode} */
export async function sendDue(data, store, send, now = new Date(), parallel = 25) {
  const t = localNow(now), dues = due(t), res = { sent: 0, gone: 0, failed: 0 };
  if (!dues.length) return res;
  const obce = Object.keys(data.OBCE).filter((id) => dues.some((d) => anyOn(data.OBCE[id], d.day)));
  if (!obce.length) return res;
  // one run per hour, even if the platform starts the function twice
  const mark = "run/" + iso(t.day) + "-" + pad(t.hour);
  if (!(await store.set(mark, "1", { onlyIfNew: true })).modified) return { ...res, repeated: true };
  const keys = (await Promise.all(obce.map((id) => store.list({ prefix: "s/" + id + "/" })))).flatMap((l) => l.blobs.map((b) => b.key));
  const work = async () => {
    for (let key; (key = keys.pop());) {
      try {
        const rec = await store.get(key, { type: "json" });
        if (rec) for (const d of dues) {
          const m = message(data, rec, d);
          if (m) { await send(rec, m, d.g === "p" ? 12 * 3600 : 4 * 3600); res.sent++; }
        }
      } catch (e) {
        if (e && (e.statusCode === 404 || e.statusCode === 410)) { res.gone++; await store.delete(key).catch(() => {}); } // app removed or notifications turned off
        else { res.failed++; console.error("push failed", key, e && e.statusCode, e && e.message); }
      }
    }
  };
  await Promise.all(Array.from({ length: parallel }, work));
  for (const b of (await store.list({ prefix: "run/" })).blobs) if (!b.key.startsWith("run/" + iso(t.day))) await store.delete(b.key);
  return res;
}
