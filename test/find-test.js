import assert from "assert";
import {forceSimulation} from "../src/index.js";

it("simulation.find finds a node", () => {
  const f = forceSimulation([], 3).stop();
  const a = {x: 5, y: 0, z: 0}, b = {x: 10, y: 16, z: 0}, c = {x: -10, y: -4, z: 0};
  f.nodes([a, b, c]);
  assert.strictEqual(f.find(0, 0, 0), a);
  assert.strictEqual(f.find(0, 20, 0), b);
});

it("simulation.find(x, y, radius) finds a node within radius", () => {
  const f = forceSimulation([], 3).stop();
  const a = {x: 5, y: 0, z: 0}, b = {x: 10, y: 16, z: 0}, c = {x: -10, y: -4, z: 0};
  f.nodes([a, b, c]);
  assert.strictEqual(f.find(0, 0, 0), a);
  assert.strictEqual(f.find(0, 0, 0, 1), undefined);
  assert.strictEqual(f.find(0, 20, 0), b);
});
