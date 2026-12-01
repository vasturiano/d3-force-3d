import assert from "assert";
import {forceSimulation, forceX, forceY, forceZ} from "../src/index.js";
import {assertNodeEqual} from "./asserts.js";

it("forceX centers nodes", () => {
  const x = forceX(200);
  const f = forceSimulation([], 3).force("x", x).stop();
  const a = { x: 100, y: 0, z: 0 }, b = { x: 200, y: 0, z: 0 }, c = { x: 300, y: 0, z: 0 };
  f.nodes([a, b, c]);
  f.tick(30);
  assert(a.x > 190);
  assert(a.vx > 0);
  assert.strictEqual(b.x, 200);
  assert.strictEqual(b.vx, 0);
  assert(c.x < 210);
  assert(c.vx < 0);
});

it("forceY centers nodes", () => {
  const y = forceY(200);
  const f = forceSimulation([], 3).force("y", y).stop();
  const a = { y: 100, x: 0, z: 0 }, b = { y: 200, x: 0, z: 0 }, c = { y: 300, x: 0, z: 0 };
  f.nodes([a, b, c]);
  f.tick(30);
  assert(a.y > 190);
  assert(a.vy > 0);
  assert.strictEqual(b.y, 200);
  assert.strictEqual(b.vy, 0);
  assert(c.y < 210);
  assert(c.vy < 0);
});

it("forceX respects fixed positions", () => {
  const x = forceX(200);
  const f = forceSimulation([], 3).force("x", x).stop();
  const a = { fx: 0, fy: 0, fz: 0 }, b = {}, c = {};
  f.nodes([a, b, c]);
  f.tick();
  assertNodeEqual(a, { fx: 0, fy: 0, fz: 0, index: 0, x: 0, y: 0, z: 0, vy: 0, vx: 0, vz: 0 });
});

it("forceY respects fixed positions", () => {
  const y = forceY(200);
  const f = forceSimulation([], 3).force("y", y).stop();
  const a = { fx: 0, fy: 0, fz: 0 }, b = {}, c = {};
  f.nodes([a, b, c]);
  f.tick();
  assertNodeEqual(a, { fx: 0, fy: 0, fz: 0, index: 0, x: 0, y: 0, z: 0, vy: 0, vx: 0, vz: 0 });
});

it("forceX.x() accessor", () => {
  const x = forceX().x(d => d.x0);
  const f = forceSimulation([], 3).force("x", x).stop();
  const a = { x: 100, y: 0, z: 0, x0: 300 }, b = { x: 200, y: 0, z: 0, x0: 200 }, c = { x: 300, y: 0, z: 0, x0: 100 };
  f.nodes([a, b, c]);
  f.tick(30);
  assert(a.x > 290);
  assert(a.vx > 0);
  assert.strictEqual(b.x, 200);
  assert.strictEqual(b.vx, 0);
  assert(c.x < 110);
  assert(c.vx < 0);
});

it("forceY.y() accessor", () => {
  const y = forceY().y(d => d.y0);
  const f = forceSimulation([], 3).force("y", y).stop();
  const a = { y: 100, x: 0, z: 0, y0: 300 }, b = { y: 200, x: 0, z: 0, y0: 200 }, c = { y: 300, x: 0, z: 0, y0: 100 };
  f.nodes([a, b, c]);
  f.tick(30);
  assert(a.y > 290);
  assert(a.vy > 0);
  assert.strictEqual(b.y, 200);
  assert.strictEqual(b.vy, 0);
  assert(c.y < 110);
  assert(c.vy < 0);
});

it("forceZ centers nodes", () => {
  const z = forceZ(200);
  const f = forceSimulation([], 3).force("z", z).stop();
  const a = {x: 0, y: 0, z: 100}, b = {x: 0, y: 0, z: 200}, c = {x: 0, y: 0, z: 300};
  f.nodes([a, b, c]);
  f.tick(30);
  assert(a.z > 190);
  assert(a.vz > 0);
  assert.strictEqual(b.z, 200);
  assert.strictEqual(b.vz, 0);
  assert(c.z < 210);
  assert(c.vz < 0);
});

it("forceZ respects fixed positions", () => {
  const z = forceZ(200);
  const f = forceSimulation([], 3).force("z", z).stop();
  const a = {fx: 0, fy: 0, fz: 0}, b = {}, c = {};
  f.nodes([a, b, c]);
  f.tick();
  assertNodeEqual(a, {fx: 0, fy: 0, fz: 0, index: 0, x: 0, y: 0, z: 0, vy: 0, vx: 0, vz: 0});
});

it("forceZ.z() accessor", () => {
  const z = forceZ().z(d => d.z0);
  const f = forceSimulation([], 3).force("z", z).stop();
  const a = {x: 0, y: 0, z: 100, z0: 300}, b = {x: 0, y: 0, z: 200, z0: 200}, c = {x: 0, y: 0, z: 300, z0: 100};
  f.nodes([a, b, c]);
  f.tick(30);
  assert(a.z > 290);
  assert(a.vz > 0);
  assert.strictEqual(b.z, 200);
  assert.strictEqual(b.vz, 0);
  assert(c.z < 110);
  assert(c.vz < 0);
});
