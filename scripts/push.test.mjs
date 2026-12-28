/* Tests of the push notification logic (push/core.mjs). Run: npm test (builds push/data.mjs first) */
import test from "node:test";
import assert from "node:assert/strict";
import data from "../push/data.mjs";
import { addDays, dayUTC, due, iso, localNow, message, okEndpoint, record, sendDue, subKey, typesOn } from "../push/core.mjs";

const D = { K: { 1: [7, 21, 31], 12: [31] }, P: { 1: [21] } };
const T = data.OBCE.cana.t;
const fake = {
  I18N: data.I18N,
  OBCE: {
    a: { name: { sk: "Aaa" }, D: { 2026: D, 2027: D }, daySwitch: true, t: T },
    b: { name: { sk: "Bbb" }, D: { 2027: { K: { 1: [7, 21] }, K28: { 1: [21] }, K6: { 1: [7] }, B: { 1: [13] }, B2: { 1: [13] } } }, freqSwitch: true, outBy: 300, t: data.OBCE.hviezdoslavov.t },
  },
};
const sub = (n) => ({ endpoint: "https://fcm.googleapis.com/fcm/send/" + n, keys: { p256dh: "B".repeat(87), auth: "a".repeat(22) } });
const rec = (o) => record(fake, { sub: sub("x"), obec: "a", lang: "sk", t: ["K", "B", "S", "P", "L"], r: ["p19", "d7"], kd: "t", kf: "14", ...o });
const at = (s) => due(localNow(new Date(s)));

test("Slovak time in winter and summer", () => {
  assert.deepEqual([iso(localNow(new Date("2027-01-06T18:00:00Z")).day), localNow(new Date("2027-01-06T18:00:00Z")).hour], ["2027-01-06", 19]);
  assert.equal(localNow(new Date("2027-07-06T17:00:00Z")).hour, 19);
  assert.deepEqual([iso(localNow(new Date("2026-12-31T23:30:00Z")).day), localNow(new Date("2026-12-31T23:30:00Z")).hour], ["2027-01-01", 0]);
});
test("every reminder hour is hit exactly once a day by the schedule", async () => {
  const src = await (await import("node:fs/promises")).readFile(new URL("../netlify/functions/push-send.mjs", import.meta.url), "utf8");
  const hours = src.match(/schedule: "0 ([\d,]+) \* \* \*"/)[1].split(",").map(Number);
  for (const d of ["2027-01-15", "2027-03-28", "2027-07-15", "2027-10-31"]) {
    const ids = hours.flatMap((h) => at(d + "T" + String(h).padStart(2, "0") + ":00:20Z").map((x) => x.id)).sort();
    assert.deepEqual(ids, ["d10", "d6", "d7", "p13", "p19", "p7"], d);
  }
});
test("day before and on the day", () => {
  const [d] = at("2027-01-06T18:00:00Z");
  assert.equal(message(fake, rec(), d).title, "Zajtra zvoz: Komunálny odpad");
  assert.equal(message(fake, rec(), d).body, "Aaa · štvrtok 7. januára");
  assert.equal(message(fake, rec({ r: ["d7"] }), d), null);
  assert.equal(message(fake, rec({ t: ["P"] }), d), null);
  const on = at("2027-01-07T06:00:00Z").find((x) => x.id === "d7");
  assert.equal(message(fake, rec(), on).title, "Dnes zvoz: Komunálny odpad");
  const two = at("2027-01-20T18:00:00Z")[0];
  assert.equal(message(fake, rec(), two).title, "Zajtra zvoz: Komunálny odpad + Papier");
});
test("Friday streets, also across a month and a year", () => {
  for (const [day, ok] of [["2027-01-07", false], ["2027-01-08", true], ["2027-02-01", true], ["2027-01-01", true]])
    assert.equal(typesOn(fake.OBCE.a, new Date(day), { kd: "f" }).includes("K"), ok, day);
});
test("every 4 weeks, two-day bio, bins out before 5:00", () => {
  const b = (o) => rec({ obec: "b", ...o });
  assert.equal(message(fake, b({ kf: "28" }), at("2027-01-06T18:00:00Z")[0]), null);
  assert.ok(message(fake, b({ kf: "28" }), at("2027-01-20T18:00:00Z")[0]));
  assert.ok(message(fake, b({ kf: "6" }), at("2027-01-06T18:00:00Z")[0]));
  assert.equal(message(fake, b({ kf: "6" }), at("2027-01-20T18:00:00Z")[0]), null);
  assert.match(message(fake, b(), at("2027-01-12T18:00:00Z")[0]).body, /13\. 1\..*14\. 1\./);
  assert.equal(message(fake, b(), at("2027-01-07T06:00:00Z").find((x) => x.id === "d7")), null);
});
test("requests are checked", () => {
  for (const e of ["http://fcm.googleapis.com/x", "https://evil.com/fcm.googleapis.com", "https://fcm.googleapis.com.evil.com/x", "https://fcm.googleapis.com:8443/x", "https://127.0.0.1/", 5]) assert.equal(okEndpoint(e), false, String(e));
  for (const e of ["https://web.push.apple.com/abc", "https://updates.push.services.mozilla.com/wpush/v2/x", "https://wns2-am3p.notify.windows.com/w/?token=x"]) assert.equal(okEndpoint(e), true, e);
  assert.equal(rec({ obec: "constructor" }), null);
  assert.equal(rec({ sub: { endpoint: sub("x").endpoint } }), null);
  assert.deepEqual(rec({ t: ["K", "K", "X"], r: "p7", lang: "de" }).t, ["K"]);
});
test("every village and language gives a complete text", () => {
  for (const obec of Object.keys(data.OBCE)) for (const lang of ["sk", "hu", "en"]) {
    const r = record(data, { sub: sub("x"), obec, lang, t: ["K", "B", "S", "P", "L"], r: ["p19"] });
    let n = 0;
    for (let t = dayUTC(2026, 1, 1); t < dayUTC(2028, 1, 1); t = addDays(t, 1)) {
      const m = message(data, r, { id: "p19", g: "p", day: t });
      if (m) { n++; assert.doesNotMatch(m.title + m.body, /undefined|[{}]|: $/); }
    }
    assert.ok(n > 40, obec);
  }
});
test("sending: right devices, once per hour, dead ones are removed", async () => {
  const m = new Map(), store = {
    set: async (k, v, o) => (o && o.onlyIfNew && m.has(k) ? { modified: false } : (m.set(k, v), { modified: true })),
    get: async (k) => (m.has(k) ? JSON.parse(m.get(k)) : null),
    list: async ({ prefix }) => ({ blobs: [...m.keys()].filter((k) => k.startsWith(prefix)).map((key) => ({ key })) }),
    delete: async (k) => { m.delete(k); },
  };
  const add = (n, o) => { const r = rec({ sub: sub(n), ...o }); m.set(subKey(r.obec, r.e), JSON.stringify(r)); };
  add("1"); add("2", { t: ["P"] }); add("gone"); add("err"); add("b", { obec: "b" });
  m.set("run/2027-01-05-19", "1");
  const got = [], send = async (r, msg) => {
    if (r.e.endsWith("gone")) throw Object.assign(new Error("gone"), { statusCode: 410 });
    if (r.e.endsWith("err")) throw Object.assign(new Error("server"), { statusCode: 500 });
    got.push(r.e.split("/").pop() + " " + msg.url);
  };
  const now = new Date("2027-01-06T18:00:05Z");
  assert.deepEqual(await sendDue(fake, store, send, now), { sent: 2, gone: 1, failed: 1 });
  assert.deepEqual(got.sort(), ["1 /a/", "b /b/"]);
  assert.equal((await sendDue(fake, store, send, now)).repeated, true);
  assert.equal(got.length, 2);
  assert.equal([...m.keys()].filter((k) => k.startsWith("s/")).length, 4);
  assert.deepEqual([...m.keys()].filter((k) => k.startsWith("run/")), ["run/2027-01-06-19"]);
  assert.deepEqual(await sendDue(fake, store, send, new Date("2027-01-06T17:00:00Z")), { sent: 0, gone: 0, failed: 0 });
});
