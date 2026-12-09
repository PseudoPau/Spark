import test from "node:test";
import assert from "node:assert/strict";
import {
  sectorAtAngle,
  rotationForSector,
  poseFor,
  boundedPose,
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
test("Recomposition retains the same source identities with independent, reversible poses", () => {
  for (let chapter = 0; chapter < 8; chapter++) {
    const original = poseFor(chapter);
    for (let mode = 0; mode < 3; mode++) {
      const pose = poseFor(chapter, mode);
      assert.deepEqual(Object.keys(pose), ["map", "chair", "frame", "quote"]);
      for (const p of Object.values(pose))
        assert(
          p.every(Number.isFinite) &&
            p[0] > 0 &&
            p[0] < 100 &&
            p[1] > 0 &&
            p[1] < 100 &&
            p[2] > 0,
        );
      pose.map[0] = 999;
      assert.notEqual(poseFor(chapter, mode).map[0], 999);
    }
    assert.deepEqual(poseFor(chapter, 2), original);
  }
});
test("Dragging cannot lose a material beyond the resettable desk boundary", () => {
  assert.deepEqual(boundedPose(-999, 999, 32, -11), [8, 86, 32, -11]);
  assert.deepEqual(boundedPose(50, 45, 32, 21), [50, 45, 32, 21]);
});
