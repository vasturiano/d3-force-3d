import assert from "assert";
import {forceCollide, forceSimulation} from "../src/index.js";
import {assertNodeEqual} from "./asserts.js";

it("forceCollide collides nodes", () => {
  const collide = forceCollide(1);
  const f = forceSimulation([], 3).force("collide", collide).stop();
  const a = {}, b = {}, c = {};
  f.nodes([a, b, c]);
  f.tick(10);
  assertNodeEqual(a, {index: 0, x: 0, y: 7.937005259840998, z: 0, vx: 0, vy: 0, vz: 0});
  assertNodeEqual(b, {index: 1, x: -6.752560194154005, y: -8.440766567518239, z: 3.7674209065935313, vx: 0, vy: 0, vz: 0});
  assertNodeEqual(c, {index: 2, x: -7.101134566721048, y: 1.186549636576463, z: 11.5051102887925, vx: 0, vy: 0, vz: 0});
  collide.radius(100);
  f.tick(10);
  assertNodeEqual(a, {index: 0, x: 115.32011865325235, y: 192.1182816558056, z: -133.13875079878596, vx: 0.4676923964644104, vy: 0.7469657814046416, vz: -0.5399576600384116});
  assertNodeEqual(b, {index: 1, x: -45.900570286480225, y: -189.4214685003091, z: -36.356100176362396, vx: -0.15876871157187802, vy: -0.7339855281910163, vz: -0.1627249949881032});
  assertNodeEqual(c, {index: 2, x: -83.27324312764716, y: -2.0140248265972933, z: 184.76738217053438, vx: -0.3089236848925323, vy: -0.012980253213625285, vz: 0.7026826550265152});
});


it("forceCollide respects fixed positions", () => {
  const collide = forceCollide(1);
  const f = forceSimulation([], 3).force("collide", collide).stop();
  const a = {fx: 0, fy: 0, fz: 0}, b = {}, c = {};
  f.nodes([a, b, c]);
  f.tick(10);
  assertNodeEqual(a, {fx: 0, fy: 0, fz: 0, index: 0, x: 0, y: 0, z: 0, vy: 0, vx: 0, vz: 0});
  collide.radius(100);
  f.tick(10);
  assertNodeEqual(a, {fx: 0, fy: 0, fz: 0, index: 0, x: 0, y: 0, z: 0, vy: 0, vx: 0, vz: 0});
});

it("forceCollide jiggles equal positions", () => {
  const collide = forceCollide(1);
  const f = forceSimulation([], 3).force("collide", collide).stop();
  const a = {x: 0, y: 0, z: 0}, b = {x: 0, y: 0, z: 0};
  f.nodes([a, b]);
  f.tick();
  assert(a.x !== b.x);
  assert(a.y !== b.y);
  assert(a.z !== b.z);
  assert.strictEqual(a.vx, -b.vx);
  assert.strictEqual(a.vy, -b.vy);
  assert.strictEqual(a.vz, -b.vz);
});

it("forceCollide jiggles in a reproducible way", () => {
  const nodes = Array.from({length: 10}, () => ({x: 0, y: 0, z: 0}));
  forceSimulation(nodes, 3).force("collide", forceCollide()).stop().tick(50);
  assertNodeEqual(nodes[0], {x: -5.370875523016794, y: -2.6641838702180447, z: 0.08645002888037968, index: 0, vx: 0, vy: 0, vz: 0});
});
