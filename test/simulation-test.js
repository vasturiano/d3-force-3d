import assert from "assert";
import {forceSimulation} from "../src/index.js";
import {assertNodeEqual} from "./asserts.js";

it("forceSimulation() returns a simulation", () => {
  const f = forceSimulation([], 3).stop();
  assert.deepStrictEqual(Object.keys(f).sort(), [ 'alpha', 'alphaDecay', 'alphaMin', 'alphaTarget', 'find', 'force', 'nodes', 'numDimensions', 'on', 'randomSource', 'restart', 'stop', 'tick', 'velocityDecay' ]);
});

it("simulation.nodes(nodes) initializes a simulation with indices & phyllotaxis positions, 0 speed", () => {
  const f = forceSimulation([], 3).stop();
  const a = {}, b = {}, c = {};
  f.nodes([a, b, c]);
  assertNodeEqual(a, {index: 0, x: 0, y: 7.937005259840998, z: 0, vx: 0, vy: 0, vz: 0});
  assertNodeEqual(b, {index: 1, x: -6.752560194154005, y: -8.440766567518239, z: 3.7674209065935313, vx: 0, vy: 0, vz: 0});
  assertNodeEqual(c, {index: 2, x: -7.101134566721048, y: 1.186549636576463, z: 11.5051102887925, vx: 0, vy: 0, vz: 0});
});
