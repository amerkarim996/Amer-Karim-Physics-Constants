import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const C = require("../lib.js");

const near = (got, want, rel, msg) => assert.ok(Math.abs(got - want) <= Math.abs(want) * rel, `${msg || ""} got ${got}, wanted ${want} within ${rel}`);
const get = (symbol) => C.CONSTANTS.find((c) => c.symbol === symbol);

test("the defining constants have the values they are defined by", () => {
  assert.equal(get("c").value, 2.99792458e8);
  assert.equal(get("h").value, 6.62607015e-34);
  assert.equal(get("e").value, 1.602176634e-19);
  assert.equal(get("N_A").value, 6.02214076e23);
  assert.equal(get("k_B").value, 1.380649e-23);
  assert.equal(get("atm").value, 101325);
  assert.equal(get("g").value, 9.80665);
});

test("the constants agree with each other", () => {
  near(get("R").value, get("N_A").value * get("k_B").value, 1e-9, "R = N_A k_B");
  near(get("F").value, get("N_A").value * get("e").value, 1e-9, "Faraday = N_A e");
  near(get("eV").value, get("e").value, 1e-12, "an electron volt is the elementary charge in joules");
  near(get("ħ").value, get("h").value / (2 * Math.PI), 1e-8, "hbar = h / 2pi");
  near(get("k").value, 1 / (4 * Math.PI * get("ε₀").value), 1e-7, "Coulomb constant = 1 / 4 pi eps0");
  near(get("V_m").value, get("R").value * 273.15 / get("atm").value, 1e-6, "molar volume at STP");
});

test("the syllabus note on g is there", () => {
  assert.match(get("g").note, /9\.8/, "the note says which value the calculators use");
});

test("every constant is complete", () => {
  for (const c of C.CONSTANTS) {
    assert.ok(c.name && c.symbol && c.unit, `incomplete entry: ${JSON.stringify(c)}`);
    assert.ok(isFinite(c.value) && c.value !== 0, `${c.name} has no value`);
    assert.ok(C.categories().includes(c.category), `${c.name} has an unknown category`);
  }
});

test("categories are unique and filter the list", () => {
  const cats = C.categories();
  assert.equal(cats.length, new Set(cats).size);
  const quantum = C.byCategory("quantum");
  assert.ok(quantum.length >= 5);
  assert.ok(quantum.every((c) => c.category === "quantum"));
  assert.equal(C.byCategory("all").length, C.CONSTANTS.length);
  assert.equal(C.byCategory().length, C.CONSTANTS.length);
});

test("searching the constants", () => {
  assert.equal(C.search("planck")[0].symbol, "h", "the plain Planck constant comes first");
  assert.ok(C.search("light").some((c) => c.symbol === "c"));
  assert.ok(C.search("gravitational").some((c) => c.symbol === "G"));
  assert.ok(C.search("ε₀").length >= 1, "a subscript symbol can be searched");
  assert.equal(C.search("").length, C.CONSTANTS.length, "an empty search returns everything");
  assert.deepEqual(C.search("zzzz"), []);
  assert.ok(C.search("planck", "quantum").every((c) => c.category === "quantum"));
});

test("material data for the heat chapter", () => {
  const water = C.findMaterial("Water");
  assert.equal(water.name, "water", "the lookup ignores case");
  assert.equal(water.c, 4186);
  assert.equal(water.latentVaporisation, 2.26e6);
  assert.equal(C.findMaterial("unobtainium"), null);
  assert.equal(C.findMaterial("water").latentFusion, 3.34e5);
});

test("heating and melting", () => {
  assert.equal(C.heatEnergy(2, 4186, 10), 83720, "2 kg of water raised 10 K");
  assert.equal(C.latentEnergy(0.5, 3.34e5), 167000, "half a kilo of ice melted");
  assert.equal(C.heatEnergy(0, 4186, 50), 0);
});

test("powers of ten print the way the formula sheet writes them", () => {
  assert.equal(C.sci(2.99792458e8, 4), "2.9979×10^8");
  assert.equal(C.sci(6.62607015e-34, 4), "6.6261×10^-34");
  assert.equal(C.sci(0), "0");
  assert.equal(C.sci(1234, 2), "1.23×10^3");
  assert.equal(C.sci(9.999e5, 2), "1×10^6", "rounding up must carry into the exponent");
  assert.equal(C.pretty(0.5), "0.5");
  assert.equal(C.pretty(123456), "1.2346×10^5");
  assert.equal(C.pretty(0.00012), "1.2×10^-4");
  assert.equal(C.pretty(-0.00001), "-1×10^-5");
});

test("the page loads the same library the tests run", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const lib = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  assert.match(html, /<script src="lib\.js"><\/script>/);
  assert.match(lib, /root\.ConstLib = api/);
  for (const fn of ["search", "byCategory", "heatEnergy"]) {
    assert.match(html, new RegExp("ConstLib\\." + fn + "\\("), `page never calls ConstLib.${fn}`);
  }
  assert.match(html, /Amer Karim/);
});
