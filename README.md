# Amer Karim — Physics Constants

A searchable sheet of the constants the Thanawiya physics course uses, plus the
material data for the heat chapter and two calculations: heating a body and
melting or boiling it.

Live page: <https://amerkarim114-hab.github.io/Amer-Karim-Physics-Constants/>

## What is in it

29 constants in seven groups (universal, gravitation, quantum, particles,
electromagnetism, thermal, astronomy), each with its symbol, value and unit, and
marked exact where it is defined exactly rather than measured. Eleven materials
with density, specific heat capacity, and latent heats where they apply.

Values are the CODATA / SI defining values, the same numbers as the standard
data booklet. The gravitational entry carries the note that the syllabus value
9.8 m/s² is what the calculators on the site use, so the two do not get mixed
up.

## What it does

- search by name or symbol, in any case, subscripts included (`ε₀` and `eps0`
  both find the permittivity);
- filter by group;
- heat a mass: Q = mcΔT;
- melt or boil a mass: Q = mL;
- print very small and very large numbers the way the formula sheet writes them.

## Why the numbers can be trusted

`lib.js` holds the data and the maths and is loaded by both the page and the
test suite. The suite checks the defining values exactly, and then checks the
constants against each other where physics fixes the relation: R = N_A k_B,
Faraday = N_A e, eV = e, ħ = h/2π, the Coulomb constant = 1/4πε₀, and the molar
volume at STP = R·273.15/atm. A table of constants that only agrees with itself
would pass a weaker test; this one has to agree with the equations too. It also
checks every entry is complete and in a known group, the search, the material
lookup, the heat calculations, and the power-of-ten printer.

## Run it

```sh
git clone https://github.com/amerkarim114-hab/Amer-Karim-Physics-Constants.git
cd Amer-Karim-Physics-Constants
node --test        # 10 tests, Node 18 or newer
```

Open `index.html` in a browser for the page. No build step, no network calls.

## Files

- `lib.js` — the constants, the materials, search and the heat formulas (UMD: `require("./lib.js")` in Node, `ConstLib` in the browser).
- `index.html` — the page: search, the sheet, and the two calculators.
- `test/physics-constants.test.mjs` — data and maths tests, plus page wiring.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22.

## Licence

MIT. See `LICENSE`.

Built by Amer Karim.
