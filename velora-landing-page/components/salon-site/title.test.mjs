// Run: node --experimental-strip-types components/salon-site/title.test.mjs
import assert from "node:assert/strict";

import { siteTitle } from "./title.ts";

const title = (name, business_type, language = "tr", place = { district: "Bornova", city: "İzmir" }) => siteTitle({ name, business_type, ...place }, language);
assert.equal(title("Studio Nur", "brow_lash"), "Studio Nur · Kaş ve Kirpik Stüdyosu, Bornova");
assert.equal(title("Velora", "Güzellik Salonu"), "Velora · Güzellik Salonu, Bornova");
assert.equal(title("MK GÜZELLİK SALONU", "beauty_salon"), "MK GÜZELLİK SALONU · Bornova");
assert.equal(title("NAIL ROOM", "nail_studio", "en"), "NAIL ROOM · Bornova");
assert.equal(title("Kings", "barber", "en"), "Kings · Barber & Hair Salon, Bornova");
assert.equal(title("Nur", "other"), "Nur · Bornova");
assert.equal(title("Nur", "barber", "tr", { district: null, city: "İzmir" }), "Nur · Berber ve Kuaför, İzmir");
assert.equal(title("Nur", null, "tr", {}), "Nur");
assert.equal(title("Nur", "nail_studio", "tr", {}), "Nur · Tırnak Stüdyosu");
console.log("titles ok");
