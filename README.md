# Amer Karim — Physics Constants

The sheet of constants a Thanawiya physics paper quotes, as a working page: every constant with its symbol,
its Arabic and English name, its value, its unit and the group it belongs to, a search that works in either
language, and the derived quantities that come from combining them.

Live page: <https://amerkarim996.github.io/Amer-Karim-Physics-Constants/>

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **Twenty constants** in five groups (mechanics, electricity, heat, atom, waves): c, G, g, h, e, mₑ, mₚ, mₙ,
  Nₐ, k, R, ε₀, μ₀, σ, F, u, atm, Mₑ, Rₑ and the latent heat of fusion of ice, each with its unit.
- **A search** by symbol (`h`, `G`), by Arabic name (`بلانك`, `الجذب`) or by English name (`avogadro`), and the
  whole table when the box is left empty.
- **The case matters**: `g` is the Earth's field at 9.80665 m/s² and `G` is the gravitational constant at
  6.674 × 10⁻¹¹ N m²/kg². An exact symbol match answers first, and a lower-case query that could mean two
  constants is refused with both named instead of guessing.
- **A calculation from the constants**: the energy and frequency of a photon of a given wavelength, and
  electron volts in joules (1 eV = 1.602176634 × 10⁻¹⁹ J).
- **A consistency check**: R against Nₐk, F against Nₐe, c against 1/√(ε₀μ₀) and the Coulomb constant against
  1/4πε₀, with the relative difference printed for each. A table that disagreed with itself would show up here.

## Worked cases

- A 500 nm photon: 3.9724 × 10⁻¹⁹ J, which is 2.4797 eV, at 5.9958 × 10¹⁴ Hz.
- 13.6 eV is 2.17896 × 10⁻¹⁸ J, the ionisation energy of hydrogen.
- R from Nₐk comes out 8.314462618, exactly the R in the table.

## What it does not do

No unit conversion beyond the two above, no significant-figure rounding on the stored values (they are the
quoted values, printed in full), and no user-added constants: the table is fixed and tested.

## Why the numbers can be trusted

`lib.js` holds the table and the maths, and is loaded by both the page and the suite. The suite checks that
every constant has a symbol, both names, a unit and a number, that the table carries at least eighteen of them,
the lookups by symbol including the case of g against G, the searches in Arabic and English, the grouping, the
four self-consistency relations to six figures, the photon and electron-volt calculations, every refusal, and
that the file defines its global in a bare context with no module.

```
npm test
```

## Files

- `lib.js` — the table and the maths, no DOM, works in the page and in Node.
- `index.html` — the page, three sections, Arabic labels, symbols and numbers isolated left to right.
- `test/constants.test.mjs` — the suite.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22 and checks the page still loads `lib.js`.

MIT licensed.