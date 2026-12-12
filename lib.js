// Amer Karim Physics Constants - the constants the Thanawiya papers quote, searchable by symbol or by
// name in Arabic or English, with the derived quantities they are usually combined into (no DOM)
(function (root) {
  'use strict';

  var LIST = [
    { symbol: 'c', ar: 'سرعة الضوء في الفراغ', en: 'speed of light', value: 2.99792458e8, unit: 'm/s', group: 'موجات' },
    { symbol: 'G', ar: 'ثابت الجذب العام', en: 'gravitational constant', value: 6.674e-11, unit: 'N m²/kg²', group: 'ميكانيكا' },
    { symbol: 'g', ar: 'عجلة الجذب الأرضية', en: 'standard gravity', value: 9.80665, unit: 'm/s²', group: 'ميكانيكا' },
    { symbol: 'h', ar: 'ثابت بلانك', en: 'Planck constant', value: 6.62607015e-34, unit: 'J s', group: 'ذرة' },
    { symbol: 'e', ar: 'شحنة الإلكترون', en: 'elementary charge', value: 1.602176634e-19, unit: 'C', group: 'كهرباء' },
    { symbol: 'mₑ', ar: 'كتلة الإلكترون', en: 'electron mass', value: 9.1093837e-31, unit: 'kg', group: 'ذرة' },
    { symbol: 'mₚ', ar: 'كتلة البروتون', en: 'proton mass', value: 1.67262192e-27, unit: 'kg', group: 'ذرة' },
    { symbol: 'mₙ', ar: 'كتلة النيوترون', en: 'neutron mass', value: 1.6749275e-27, unit: 'kg', group: 'ذرة' },
    { symbol: 'Nₐ', ar: 'عدد أفوجادرو', en: 'Avogadro constant', value: 6.02214076e23, unit: '1/mol', group: 'حرارة' },
    { symbol: 'k', ar: 'ثابت بولتزمان', en: 'Boltzmann constant', value: 1.380649e-23, unit: 'J/K', group: 'حرارة' },
    { symbol: 'R', ar: 'الثابت العام للغازات', en: 'molar gas constant', value: 8.314462618, unit: 'J/(mol K)', group: 'حرارة' },
    { symbol: 'ε₀', ar: 'سماحية الفراغ', en: 'vacuum permittivity', value: 8.8541878128e-12, unit: 'F/m', group: 'كهرباء' },
    { symbol: 'μ₀', ar: 'نفاذية الفراغ', en: 'vacuum permeability', value: 1.25663706212e-6, unit: 'H/m', group: 'كهرباء' },
    { symbol: 'σ', ar: 'ثابت شتيفان-بولتزمان', en: 'Stefan-Boltzmann constant', value: 5.670374419e-8, unit: 'W/(m² K⁴)', group: 'حرارة' },
    { symbol: 'F', ar: 'ثابت فاراداي', en: 'Faraday constant', value: 96485.33212, unit: 'C/mol', group: 'كهرباء' },
    { symbol: 'u', ar: 'وحدة الكتلة الذرية', en: 'atomic mass unit', value: 1.66053907e-27, unit: 'kg', group: 'ذرة' },
    { symbol: 'atm', ar: 'الضغط الجوي المعياري', en: 'standard atmosphere', value: 101325, unit: 'Pa', group: 'ميكانيكا' },
    { symbol: 'Mₑ', ar: 'كتلة الأرض', en: 'Earth mass', value: 5.972e24, unit: 'kg', group: 'ميكانيكا' },
    { symbol: 'Rₑ', ar: 'نصف قطر الأرض', en: 'Earth radius', value: 6.371e6, unit: 'm', group: 'ميكانيكا' },
    { symbol: 'L', ar: 'الحرارة الكامنة لانصهار الجليد', en: 'latent heat of fusion of ice', value: 3.34e5, unit: 'J/kg', group: 'حرارة' }
  ];

  function normalise(text) {
    return String(text).trim().toLowerCase().replace(/\u2212/g, '-');
  }

  // symbols are case-sensitive: g is the Earth's field and G is the gravitational constant, so an exact
  // match comes first and the case-insensitive fallback only answers when it lands on one constant
  function get(symbol) {
    var raw = String(symbol).trim();
    if (raw === '') throw new Error('اكتب رمز الثابت');
    for (var i = 0; i < LIST.length; i++) {
      if (LIST[i].symbol === raw) return LIST[i];
    }
    var lower = raw.toLowerCase();
    var hits = [];
    for (var j = 0; j < LIST.length; j++) {
      if (LIST[j].symbol.toLowerCase() === lower) hits.push(LIST[j]);
    }
    if (hits.length === 1) return hits[0];
    if (hits.length > 1) {
      var names = hits.map(function (c) { return c.symbol; }).join(' و ');
      throw new Error('الرمز "' + raw + '" متكرر بحروف مختلفة (' + names + ')، اكتبه بالحالة الصحيحة');
    }
    throw new Error('مفيش ثابت بالرمز "' + symbol + '" في الجدول');
  }

  function find(query) {
    var q = normalise(query);
    if (q === '') throw new Error('اكتب كلمة للبحث');
    var hits = [];
    for (var i = 0; i < LIST.length; i++) {
      var c = LIST[i];
      if (normalise(c.symbol) === q || normalise(c.en).indexOf(q) !== -1 || c.ar.indexOf(query.trim()) !== -1) {
        hits.push(c);
      }
    }
    return hits;
  }

  function byGroup(group) {
    var out = [];
    for (var i = 0; i < LIST.length; i++) if (LIST[i].group === group) out.push(LIST[i]);
    return out;
  }

  function groups() {
    var seen = [];
    for (var i = 0; i < LIST.length; i++) if (seen.indexOf(LIST[i].group) === -1) seen.push(LIST[i].group);
    return seen;
  }

  function photonEnergy(wavelengthMetres) {
    var lambda = Number(wavelengthMetres);
    if (!isFinite(lambda)) throw new Error('الطول الموجي لازم يكون رقم');
    if (lambda <= 0) throw new Error('الطول الموجي لازم يكون أكبر من صفر');
    var c = get('c').value, h = get('h').value;
    return { energy: h * c / lambda, frequency: c / lambda };
  }

  function electronVoltsToJoules(ev) {
    var v = Number(ev);
    if (!isFinite(v)) throw new Error('القيمة لازم تكون رقم');
    return v * get('e').value;
  }

  function coulombConstant() {
    return 1 / (4 * Math.PI * get('ε₀').value);
  }

  function speedOfLightFromEm() {
    return 1 / Math.sqrt(get('ε₀').value * get('μ₀').value);
  }

  function gasConstantFromParts() {
    return get('Nₐ').value * get('k').value;
  }

  function faradayFromParts() {
    return get('Nₐ').value * get('e').value;
  }

  var api = {
    list: LIST,
    get: get,
    find: find,
    byGroup: byGroup,
    groups: groups,
    photonEnergy: photonEnergy,
    electronVoltsToJoules: electronVoltsToJoules,
    coulombConstant: coulombConstant,
    speedOfLightFromEm: speedOfLightFromEm,
    gasConstantFromParts: gasConstantFromParts,
    faradayFromParts: faradayFromParts
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.PhysicsConstants = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);