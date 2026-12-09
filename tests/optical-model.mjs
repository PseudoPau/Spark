import test from "node:test";
import assert from "node:assert/strict";
import {
  sectorAtAngle,
  rotationForSector,
} from "../editorial-preview/optical-model.js";
test("Each pointer detent selects exactly its published material across forward and reverse turns", () => {
  for (let i = 0; i < 10; i++)
    for (const initial of [-1200, -1, 0, 58, 720, 2311])
      for (const turns of [0, 1, 2]) {
        const angle = rotationForSector(initial, i, 10, turns);
        assert.equal(sectorAtAngle(angle, 10), i);
        for (const full of [-720, 360, 1080])
          assert.equal(sectorAtAngle(angle + full, 10), i);
        if (!turns) assert(Math.abs(angle - initial) <= 180);
      }
});
