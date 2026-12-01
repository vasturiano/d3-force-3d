import assert from "assert";
import {forceLink, forceSimulation} from "../src/index.js";

it("forceLink jiggles coincident linked nodes", () => {
  const a = {x: 0, y: 0, z: 0}, b = {x: 0, y: 0, z: 0};
  const f = forceSimulation([a, b], 3).force("link", forceLink([{source: 0, target: 1}])).stop();
  f.tick();
  for (const node of [a, b]) {
    assert(Number.isFinite(node.x) && Number.isFinite(node.y) && Number.isFinite(node.z), "position should be finite");
    assert(Number.isFinite(node.vx) && Number.isFinite(node.vy) && Number.isFinite(node.vz), "velocity should be finite");
  }
  assert(a.x !== b.x);
  assert(a.y !== b.y);
  assert(a.z !== b.z);
  assert.strictEqual(a.vx, -b.vx);
  assert.strictEqual(a.vy, -b.vy);
  assert.strictEqual(a.vz, -b.vz);
});

it("forceLink jiggles coincident linked nodes in a reproducible way", () => {
  const run = () => {
    const nodes = [{x: 0, y: 0, z: 0}, {x: 0, y: 0, z: 0}];
    forceSimulation(nodes, 3).force("link", forceLink([{source: 0, target: 1}])).stop().tick(10);
    return nodes;
  };
  assert.deepStrictEqual(run(), run());
});
