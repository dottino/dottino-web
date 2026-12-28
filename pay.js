// Dottino payments (Paddle Billing). Shared by aural.html (and later index.html).
// SELLING = false: the public site shows no buy button and nothing is locked.
// Add ?paytest=1 to a page to try the whole flow in Paddle's sandbox (test cards, no real money).
(function () {
  const CFG = {
    SELLING: true,
    env: 'production',
    token: 'live_479830012ec48cd95f2ec833528',       // live client-side token (public by design)
    prices: {
      g3: 'pri_01m8bg0tj57y48h8kyngp5wdvg',          // Grade 3 Aural Pack, £15 one-time (live)
      g4: 'pri_01m65ffd1mtr2r0fgsz558c3f5',          // Grade 4 Aural Pack, £15 one-time (live)
      g5: 'pri_01m8bfzmqphjj50jy12eykbgkx',          // Grade 5 Aural Pack, £15 one-time (live)
      theory5: 'pri_01mavxnjx8ee6bkyg5yq0w1v4c'      // Grade 5 Theory Mastery Pack, £39 one-time (live)
    }
  };
  // sandbox values, kept for reference: token test_71993bc3ba8caec8a5d63f51608, price pri_01m5y173swe9wpr5538rp338ee
  const LIVE = {
    prices: { g3: 'pri_01m8bg0tj57y48h8kyngp5wdvg', g4: 'pri_01m65ffd1mtr2r0fgsz558c3f5', g5: 'pri_01m8bfzmqphjj50jy12eykbgkx', theory5: 'pri_01mavxnjx8ee6bkyg5yq0w1v4c' },
    products: { g3: 'pro_01m8bfv4np85bspsgkjb4jfxvk', g4: 'pro_01m65fe6fwa0yxvcv4ym9qq5wv', g5: 'pro_01m8bfvp20s6fvn98sd6gy1g75', theory5: 'pro_01mavxkmqx1p6eh32zd0kbxxwg' }
  };
  const LKEY = 'dottino:license';
  let testMode = false, pendingGrade = 4;
  try { const sp = new URLSearchParams(location.search); if (sp.get('paytest') === '1') sessionStorage.setItem('dottino:paytest', '1'); testMode = sessionStorage.getItem('dottino:paytest') === '1'; } catch (e) { /* ignore */ }
  const active = () => CFG.SELLING || testMode;
  const keyOf = (id) => (typeof id === 'string' && isNaN(+id)) ? id : String(+id || 4);

  function readLicense() {
    try {
      const l = JSON.parse(localStorage.getItem(LKEY) || 'null');
      if (!l) return null;
      const now = Date.now();
      if (l.expByGrade) {
        const activeKeys = Object.keys(l.expByGrade).filter(k => l.expByGrade[k] > now);
        const activeGrades = activeKeys.filter(k => !isNaN(+k)).map(Number).sort((a, b) => a - b);
        return activeKeys.length ? Object.assign({}, l, { grades: activeGrades, products: activeKeys }) : null;
      }
      return l.exp > now ? l : null;
    } catch (e) { return null; }
  }
  function saveLicense(l) { try { localStorage.setItem(LKEY, JSON.stringify(l)); } catch (e) { /* private window */ } }
  function mergeLicense(lic) {
    const prev = readLicense();
    const expByGrade = {};
    if (prev) {
      if (prev.expByGrade) Object.assign(expByGrade, prev.expByGrade);
      else (prev.grades || []).forEach(g => { expByGrade[String(g)] = prev.exp || 0; });
    }
    if (lic.expByGrade) {
      Object.keys(lic.expByGrade).forEach(g => { expByGrade[String(g)] = Math.max(expByGrade[String(g)] || 0, lic.expByGrade[g] || 0); });
    } else {
      (lic.grades || []).forEach(g => { expByGrade[String(g)] = Math.max(expByGrade[String(g)] || 0, lic.exp || 0); });
    }
    const now = Date.now();
    lic.expByGrade = expByGrade;
    const activeKeys = Object.keys(expByGrade).filter(k => expByGrade[k] > now);
    lic.grades = activeKeys.filter(k => !isNaN(+k)).map(Number).sort((a, b) => a - b);
    lic.products = activeKeys;
    lic.exp = Math.max(0, ...Object.values(expByGrade));
    saveLicense(lic);
  }
  function hasAccess(grade) {
    const l = readLicense(), k = keyOf(grade);
    if (!l) return false;
    if (l.expByGrade) return (l.expByGrade[k] || 0) > Date.now();
    return (l.grades || []).map(String).indexOf(k) >= 0;
  }

  let ready = null, onDone = null;
  function load() {
    if (ready) return ready;
    ready = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
      s.onload = () => {
        try {
          if (CFG.env === 'sandbox') window.Paddle.Environment.set('sandbox');
          window.Paddle.Initialize({ token: CFG.token, eventCallback: ev => { if (ev && ev.name === 'checkout.completed') completed(ev.data); } });
          resolve(window.Paddle);
        } catch (e) { reject(e); }
      };
      s.onerror = () => reject(new Error('paddle.js failed to load'));
      document.head.appendChild(s);
    });
    return ready;
  }
  async function post(fn, body) {
    const r = await fetch('/.netlify/functions/' + fn, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error(fn + ' ' + r.status);
    return r.json();
  }
  // after payment: ask our server to confirm the transaction with Paddle, then unlock
  async function completed(data) {
    const txn = data && (data.transaction_id || (data.transaction && data.transaction.id));
    let lic = null;
    try { const r = await post('paddle-verify', { transactionId: txn }); if (r.ok) lic = r.license; } catch (e) { /* server not available yet */ }
    if (!lic && CFG.env === 'sandbox' && txn) { // sandbox only: unlock on this device so the flow can be tested before the server is live
      const exp = Date.now() + 183 * 864e5;
      lic = { expByGrade: { [String(pendingGrade)]: exp }, exp, email: (data.customer && data.customer.email) || '', txn, verified: false };
    }
    if (lic) mergeLicense(lic);
    const evKey = isNaN(+pendingGrade) ? pendingGrade : ('g' + pendingGrade);
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'event/purchase-' + evKey, title: 'purchase', event: true }); } catch (e) { /* ignore */ }
    if (onDone) onDone(!!lic);
  }
  async function buy(grade, opts) {
    const isNamed = typeof grade === 'string' && isNaN(+grade);
    pendingGrade = isNamed ? grade : (+grade || 4);
    const priceKey = isNamed ? pendingGrade : ('g' + pendingGrade);
    const priceId = CFG.prices[priceKey];
    if (!priceId) throw new Error('Price ID not configured for ' + priceKey);
    onDone = opts && opts.onDone;
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'event/checkout/open-' + priceKey, title: 'checkout open ' + priceKey, event: true }); } catch (e) { /* ignore */ }
    const P = await load();
    P.Checkout.open({
      items: [{ priceId, quantity: 1 }],
      customData: { grade: String(pendingGrade), ref: (opts && opts.ref) || '' },
      settings: { displayMode: 'overlay', theme: 'light', locale: (opts && opts.lang === 'zh') ? 'zh-Hans' : 'en' }
    });
  }
  async function restore(email) {
    const r = await post('paddle-restore', { email });
    if (r.ok && r.license) { mergeLicense(r.license); return true; }
    return false;
  }
  const priceCache = {};
  async function previewPrice(grade, fallback) {
    const isNamed = typeof grade === 'string' && isNaN(+grade);
    const priceKey = isNamed ? grade : ('g' + (+grade || 4));
    const priceId = CFG.prices[priceKey];
    if (!priceId) return fallback || '£39';
    if (priceCache[priceKey]) return priceCache[priceKey];
    try {
      const ss = sessionStorage.getItem('dottino:price:' + priceKey);
      if (ss) { priceCache[priceKey] = ss; return ss; }
    } catch (e) { /* ignore */ }
    try {
      const P = await load();
      if (!P || typeof P.PricePreview !== 'function') return fallback || '£39';
      const res = await P.PricePreview({ items: [{ priceId, quantity: 1 }] });
      const item = res && res.data && res.data.details && res.data.details.lineItems && res.data.details.lineItems[0];
      const raw = item && item.formattedTotals && item.formattedTotals.total;
      if (raw) {
        const clean = String(raw).replace(/\.00\b/, '').trim();
        priceCache[priceKey] = clean;
        try { sessionStorage.setItem('dottino:price:' + priceKey, clean); } catch (e) { /* ignore */ }
        return clean;
      }
    } catch (e) { /* offline or blocked: keep GBP fallback */ }
    return fallback || '£39';
  }
  window.DottinoPay = { CFG, active, hasAccess, readLicense, buy, restore, previewPrice, testMode: () => testMode };
})();
