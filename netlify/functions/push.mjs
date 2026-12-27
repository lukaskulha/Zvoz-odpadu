/*
 * /api/push – turning notifications on and off in the app
 *   GET                                       → { key }  public key for pushManager.subscribe()
 *   POST { sub, obec, lang, t, r, kd, kf, hi } → saves the device and its choices; hi = send a first notification
 *   POST { sub, old }                         → the browser replaced the subscription (sw.js), keep the choices
 *   DELETE { endpoint }                       → forgets the device
 */
import data from "../../push/data.mjs";
import { hello, okEndpoint, okSub, record, subKey } from "../../push/core.mjs";
import { openStore, sender, vapid } from "../../push/server.mjs";

const json = (o, status = 200) => Response.json(o, { status, headers: { "cache-control": "no-store" } });
const VIL = Object.keys(data.OBCE);

export default async (req, context) => {
  const store = openStore(context);
  if (req.method === "GET") return json({ key: (await vapid(store)).publicKey });

  const raw = await req.text();
  let body = null;
  if (raw.length < 4096) try { body = JSON.parse(raw); } catch { /* handled below */ }
  if (!body || typeof body !== "object") return json({ error: "bad request" }, 400);

  if (req.method === "DELETE") {
    if (!okEndpoint(body.endpoint)) return json({ error: "bad request" }, 400);
    await Promise.all(VIL.map((o) => store.delete(subKey(o, body.endpoint))));
    return json({ ok: true });
  }

  let rec;
  if (body.old !== undefined) {
    if (!okEndpoint(body.old) || !okSub(body.sub)) return json({ error: "bad request" }, 400);
    const prev = (await Promise.all(VIL.map((o) => store.get(subKey(o, body.old), { type: "json" })))).find(Boolean);
    if (!prev) return json({ error: "not found" }, 404);
    rec = { ...prev, e: body.sub.endpoint, k: { p256dh: body.sub.keys.p256dh, auth: body.sub.keys.auth } };
    if (body.old !== rec.e) await store.delete(subKey(rec.obec, body.old));
  } else rec = record(data, body);
  if (!rec) return json({ error: "bad request" }, 400);

  if (body.hi) {
    try { await sender(await vapid(store))(rec, hello(data, rec), 600); } catch (e) {
      console.error("first push failed", e.statusCode, e.message);
      return json({ error: "push failed" }, 502);
    }
  }
  // one village per device
  await store.setJSON(subKey(rec.obec, rec.e), rec);
  await Promise.all(VIL.filter((o) => o !== rec.obec).map((o) => store.delete(subKey(o, rec.e))));
  return json({ ok: true });
};

export const config = {
  path: "/api/push",
  method: ["GET", "POST", "DELETE"],
  rateLimit: { windowSize: 60, windowLimit: 60, aggregateBy: ["ip", "domain"] },
};
