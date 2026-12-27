/*
 * Sends the reminders. Runs only on the live site (Netlify: Functions → push-send → Run now to start it by hand).
 * Reminder hours are 6, 7, 10, 13 and 19 in Slovak time; the schedule is in UTC, so it lists each of them
 * for winter (−1 h) and summer (−2 h) and sendDue() ignores the runs that do not match.
 */
import data from "../../push/data.mjs";
import { sendDue } from "../../push/core.mjs";
import { openStore, sender, vapid } from "../../push/server.mjs";

export default async (req, context) => {
  const store = openStore(context);
  console.log("push-send", JSON.stringify(await sendDue(data, store, sender(await vapid(store)))));
};

export const config = { schedule: "0 4,5,6,8,9,11,12,17,18 * * *" };
