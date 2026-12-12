import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const P = require("../lib.js");

const close = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("the table carries the constants the papers quote", () => {
  assert.ok(P.list.length >= 18);
  assert.equal(P.get('c').value, 2.99792458e8);
  assert.equal(P.get('G').value, 6.674e-11);
  assert.equal(P.get('e').unit, 'C');
  assert.equal(P.get('Nₐ').value, 6.02214076e23);
  P.list.forEach((c) => {
    assert.ok(c.symbol && c.ar && c.en && c.unit, `constant ${c.symbol} is complete`);
    assert.ok(isFinite(c.value), `constant ${c.symbol} has a number`);
  });
});

test("a constant is found by its symbol whatever the case or spacing", () => {
  assert.equal(P.get(' g ').value, 9.80665);
  // the case matters: g is the Earth's field, G is the gravitational constant
  assert.equal(P.get('G').value, 6.674e-11);
  assert.notEqual(P.get('g').value, P.get('G').value);
  assert.equal(P.get('ATm').value, 101325);
  assert.equal(P.get('R').unit, 'J/(mol K)');
  assert.equal(P.get('atm').value, 101325);
  assert.equal(P.get('σ').group, 'حرارة');
});

test("a search by name finds it in Arabic or in English", () => {
  const byArabic = P.find('بلانك');
  assert.equal(byArabic.length, 1);
  assert.equal(byArabic[0].symbol, 'h');
  const byEnglish = P.find('avogadro');
  assert.equal(byEnglish[0].symbol, 'Nₐ');
  assert.ok(P.find('الجذب').length >= 2);
  assert.deepEqual(P.find('zzz'), []);
});

test("the table is grouped the way the revision sheet groups it", () => {
  const groups = P.groups();
  assert.ok(groups.indexOf('ميكانيكا') !== -1);
  assert.ok(groups.indexOf('كهرباء') !== -1);
  assert.ok(P.byGroup('كهرباء').length >= 3);
  assert.deepEqual(P.byGroup('مش موجود'), []);
});

test("the constants agree with each other", () => {
  close(P.gasConstantFromParts(), P.get('R').value, 1e-6);
  close(P.faradayFromParts(), P.get('F').value, 1e-6);
  close(P.coulombConstant(), 8.987551787e9, 1e-6);
  close(P.speedOfLightFromEm(), P.get('c').value, 1e-6);
});

test("a photon of 500 nm, and electron volts in joules", () => {
  const p = P.photonEnergy(500e-9);
  close(p.energy, 3.9724e-19, 1e-4);
  close(p.frequency, 5.9958e14, 1e-4);
  close(P.electronVoltsToJoules(1), 1.602176634e-19, 1e-12);
  close(P.electronVoltsToJoules(13.6), 2.17896e-18, 1e-5);
});

test("what it refuses", () => {
  assert.throws(() => P.get(''), /اكتب رمز الثابت/);
  assert.throws(() => P.get('Q'), /مفيش ثابت بالرمز/);
  assert.throws(() => P.find(''), /اكتب كلمة للبحث/);
  assert.throws(() => P.photonEnergy(0), /أكبر من صفر/);
  assert.throws(() => P.photonEnergy(-5), /أكبر من صفر/);
  assert.throws(() => P.photonEnergy("abc"), /لازم يكون رقم/);
  assert.throws(() => P.electronVoltsToJoules("abc"), /لازم تكون رقم/);
});

test("the file defines the global for a bare page with no module", () => {
  const code = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const box = { Math: Math, Number: Number, String: String, isFinite: isFinite };
  box.globalThis = box;
  vm.createContext(box);
  vm.runInContext(code, box);
  assert.equal(typeof box.PhysicsConstants.get, "function");
  assert.equal(box.PhysicsConstants.get('c').value, 2.99792458e8);
  close(box.PhysicsConstants.coulombConstant(), 8.987551787e9, 1e-6);
});