/* Push notifications – storage (Netlify Blobs), VAPID keys and sending */
import { getStore } from "@netlify/blobs";
import * as webpush from "web-push";

/* previews get their own store, so they never touch the subscriptions of the live app */
export const openStore = (context) => {
  const c = (context && context.deploy && context.deploy.context) || "dev";
  return getStore({ name: c === "production" ? "push" : "push-test", consistency: "strong" });
};

/* The key pair that identifies this app to the push services. Made on first use and kept only in the store
 * (never in the repository). Deleting it turns off all existing subscriptions. */
export async function vapid(store) {
  let k = await store.get("vapid", { type: "json" });
  if (!k) {
    await store.set("vapid", JSON.stringify(webpush.generateVAPIDKeys()), { onlyIfNew: true });
    k = await store.get("vapid", { type: "json" });
  }
  return k;
}

export const sender = (keys) => (rec, msg, TTL) =>
  webpush.sendNotification({ endpoint: rec.e, keys: rec.k }, JSON.stringify(msg), {
    TTL, urgency: "high", timeout: 8000,
    vapidDetails: { subject: "https://zvoz-odpadu.netlify.app/", publicKey: keys.publicKey, privateKey: keys.privateKey },
  });
