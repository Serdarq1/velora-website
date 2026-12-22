// Run: node --experimental-strip-types components/salon-site/palette.test.mjs
import assert from "node:assert/strict";

import { contrast, customPalette } from "./palette.ts";

let checked = 0;
for (let r = 0; r < 256; r += 15) for (let g = 0; g < 256; g += 15) for (let b = 0; b < 256; b += 15) {
  const color = `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
  const { vars } = customPalette(color);
  assert.equal(vars["--field"], color); // the owner's colour is never changed
  for (const [text, ground] of [["--on", "--field"], ["--strong", "--ground"], ["--on-strong", "--strong"], ["--ink", "--ground"]]) {
    assert.ok(contrast(vars[text], vars[ground]) >= 4.5, `${color} ${text} on ${ground}: ${contrast(vars[text], vars[ground])}`);
  }
  checked += 1;
}
console.log(`${checked} colours stay readable`);
