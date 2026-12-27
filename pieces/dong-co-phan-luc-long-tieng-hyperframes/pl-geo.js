// Engine geometry shared by the 3D models, the clock and tools/simcheck.mjs. Pure functions, metres, no Three.js.
// Engine frame: x rearward (with the air), y up, z to the aircraft's left. φ = angle from +y toward +z: point = (x, r cosφ, r sinφ).
// Both spools turn CLOCKWISE seen from behind (training manual CTC-044 p. 23), i.e. φ DECREASES with time; s = −r·φ is the arc length in the
// direction of rotation. Flow path digitised from CTC-044 p. 32 and 34 (research.md §2).
(function (G) {
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  // monotone cubic (Fritsch–Carlson) through a table [[x, y], …]
  function curve(T) {
    const n = T.length, d = [], m = [];
    for (let i = 0; i < n - 1; i++) d.push((T[i + 1][1] - T[i][1]) / (T[i + 1][0] - T[i][0]));
    m.push(d[0]); for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])); m.push(d[n - 2]);
    return (x) => {
      if (x <= T[0][0]) return T[0][1]; if (x >= T[n - 1][0]) return T[n - 1][1];
      let i = 0; while (x > T[i + 1][0]) i++;
      const h = T[i + 1][0] - T[i][0], u = (x - T[i][0]) / h, u2 = u * u, u3 = u2 * u;
      return (2 * u3 - 3 * u2 + 1) * T[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (3 * u2 - 2 * u3) * T[i + 1][1] + (u3 - u2) * h * m[i + 1];
    };
  }
  const LIP = -0.95, NACEND = 2.25, NOZEND = 3.1, PLUGEND = 3.5, RFAN = 0.775;
  // ---- core flow path
  const rOut = curve([[0.249, 0.488], [0.445, 0.486], [0.636, 0.426], [0.892, 0.338], [1.0, 0.307], [1.135, 0.276], [1.248, 0.262], [1.433, 0.253], [1.464, 0.254], [1.52, 0.292], [1.58, 0.328], [1.70, 0.373], [1.76, 0.383], [1.856, 0.384], [1.93, 0.42], [2.016, 0.45], [2.09, 0.478], [2.167, 0.502], [2.249, 0.523], [2.42, 0.525], [2.7, 0.47], [3.0, 0.405], [3.1, 0.39]]);
  const rIn = curve([[-0.55, 0.0], [-0.5, 0.06], [-0.3, 0.165], [-0.1, 0.252], [0, 0.29], [0.175, 0.352], [0.249, 0.379], [0.362, 0.400], [0.548, 0.373], [0.636, 0.327], [0.892, 0.2245], [1.0, 0.212], [1.135, 0.2155], [1.248, 0.216], [1.433, 0.218], [1.464, 0.218], [1.52, 0.226], [1.58, 0.238], [1.70, 0.293], [1.76, 0.312], [1.856, 0.313], [1.93, 0.302], [2.016, 0.303], [2.09, 0.315], [2.167, 0.330], [2.249, 0.343], [2.42, 0.33], [2.7, 0.30], [3.0, 0.215], [3.1, 0.18], [3.5, 0.012]]);
  // ---- bypass duct
  const nacIn = curve([[-0.95, 0.83], [-0.93, 0.79], [-0.85, 0.755], [-0.7, 0.742], [-0.3, 0.765], [-0.05, 0.779], [0.5, 0.782], [0.75, 0.80], [1.3, 0.80], [1.8, 0.79], [2.25, 0.765]]);
  const nacOut = curve([[-0.95, 0.83], [-0.93, 0.872], [-0.85, 0.915], [-0.6, 0.965], [-0.1, 1.005], [0.5, 1.015], [1.1, 0.985], [1.7, 0.90], [2.25, 0.775]]);
  const cowl = curve([[0.249, 0.490], [0.30, 0.503], [0.45, 0.518], [0.7, 0.535], [1.2, 0.555], [1.8, 0.585], [2.2, 0.60], [2.5, 0.565], [2.8, 0.49], [3.1, 0.40]]);
  // dividing streamline (core / bypass) and the outer edge of the captured tube ahead of the inlet; jets behind the nozzles
  const rDiv = curve([[-2.6, 0.44], [-1.5, 0.40], [-0.95, 0.335], [-0.5, 0.325], [0, 0.42], [0.175, 0.464], [0.249, 0.489]]);
  const rCap = curve([[-2.6, 1.06], [-1.5, 0.93], [-1.0, 0.80], [-0.85, 0.745]]);
  const jetCore = curve([[3.1, 0.385], [4.2, 0.40], [9, 0.62]]), jetFan = curve([[2.25, 0.762], [3.1, 0.75], [4.2, 0.78], [9, 1.05]]);
  const area = (x) => Math.PI * (rOut(x) ** 2 - rIn(x) ** 2);
  const areaBy = (x) => Math.PI * (nacIn(x) ** 2 - cowl(x) ** 2);

  // ---- speeds at 100 % (rad/s), EASA TCDS E.004
  const N1 = 5175, N2 = 14460, W1 = N1 * 2 * Math.PI / 60, W2 = N2 * 2 * Math.PI / 60, RATIO = N2 / N1;
  const omega = (sp) => (sp === 'LP' ? W1 : sp === 'HP' ? W2 : 0);

  // ---- blade rows, front to back. kind R rotor / S stator; t: C compressor / T turbine; Vx, vt1, vt2: axial and swirl velocity (m/s) before / after the row
  const lin = (a, b) => (u) => a + (b - a) * u;
  const ROWS = [];
  const row = (o) => ROWS.push(o);
  row({ id: 'fan', part: 'fan', kind: 'R', t: 'C', sp: 'LP', n: 24, x0: [0.0, 0.002, 0.022], x1: [0.172, 0.168, 0.146], Vx: 195, vt1: 0, vt2: (r) => (30000 + 24000 * clamp((r - 0.3) / 0.47)) / (W1 * r), th: [0.075, 0.028], hub: (x) => rIn(x) - 0.004, tip: () => RFAN, nr: 12, nc: 12 });
  row({ id: 'ogv', part: 'ogv', kind: 'S', t: 'C', n: 70, x0: [0.66], x1: [0.765], Vx: 200, vt1: 150, vt2: 0, th: [0.06, 0.06], hub: (x) => cowl(x) - 0.002, tip: (x) => nacIn(x) + 0.001, nr: 3, nc: 8 });
  // booster: 4 vane rows, 3 rotors
  const BV = [[0.262, 0.300, 114, 0, 40], [0.362, 0.392, 128, 175, 60], [0.452, 0.480, 132, 175, 60], [0.538, 0.598, 102, 170, 0]], BR = [[0.311, 0.351], [0.403, 0.441], [0.491, 0.527]];
  BV.forEach((b, i) => { row({ id: 'bv' + (i + 1), part: 'boost', kind: 'S', t: 'C', n: b[2], x0: [b[0]], x1: [b[1]], Vx: 165, vt1: b[3], vt2: b[4], th: [0.07, 0.07], hub: (x) => rIn(x) + 0.0015, tip: (x) => rOut(x) + 0.001, nr: 3, nc: 6 });
    if (i < 3) row({ id: 'br' + (i + 1), part: 'boostR', kind: 'R', t: 'C', sp: 'LP', n: 76, x0: [BR[i][0]], x1: [BR[i][1]], Vx: 165, vt1: [40, 60, 60][i], vt2: 172, th: [0.08, 0.05], hub: (x) => rIn(x) - 0.002, tip: (x) => rOut(x) - 0.003, nr: 4, nc: 6 }); });
  // high-pressure compressor: inlet guide vane + 9 stages (rotor centres from the drawing)
  const HC = [0.986, 1.063, 1.131, 1.192, 1.242, 1.293, 1.337, 1.382, 1.425], HW = [0.040, 0.034, 0.030, 0.024, 0.021, 0.019, 0.018, 0.017, 0.016], HN = [38, 53, 60, 68, 75, 82, 82, 80, 76], HS = [60, 68, 82, 92, 110, 114, 120, 112, 104];
  row({ id: 'igv', part: 'hpc', kind: 'S', t: 'C', n: 34, x0: [0.912], x1: [0.956], Vx: 165, vt1: 0, vt2: 70, th: [0.07, 0.07], hub: (x) => rIn(x) + 0.0015, tip: (x) => rOut(x) + 0.001, nr: 3, nc: 6 });
  HC.forEach((c, i) => { const a = c - HW[i] / 2, b = c + HW[i] / 2;
    row({ id: 'hr' + (i + 1), part: 'hpcR', kind: 'R', t: 'C', sp: 'HP', n: HN[i], x0: [a], x1: [b], Vx: 165, vt1: 80, vt2: 200, th: [0.08, 0.045], hub: (x) => rIn(x) - 0.002, tip: (x) => rOut(x) - 0.0012, nr: 4, nc: 6 });
    const g = 0.0042, sa = b + g, sb = i < 8 ? HC[i + 1] - HW[i + 1] / 2 - g : 1.463;
    row({ id: 'hs' + (i + 1), part: 'hpc', kind: 'S', t: 'C', n: HS[i], x0: [sa], x1: [sb], Vx: 165, vt1: 200, vt2: i < 8 ? 80 : 0, th: [0.07, 0.07], hub: (x) => rIn(x) + 0.0012, tip: (x) => rOut(x) + 0.001, nr: 3, nc: 6 }); });
  // turbines
  row({ id: 'tn1', part: 'hpt', kind: 'S', t: 'T', n: 42, x0: [1.766], x1: [1.808], Vx: 270, vt1: 0, vt2: 760, th: [0.16, 0.16], hub: (x) => rIn(x) - 0.001, tip: (x) => rOut(x) + 0.001, nr: 3, nc: 14 });
  row({ id: 'tr1', part: 'hptR', kind: 'R', t: 'T', sp: 'HP', n: 80, x0: [1.818], x1: [1.856], Vx: 300, vt1: 760, vt2: -110, th: [0.18, 0.14], hub: (x) => rIn(x) - 0.002, tip: (x) => rOut(x) - 0.0015, nr: 4, nc: 14 });
  const LR = [[2.001, 2.031, 162], [2.075, 2.105, 150], [2.150, 2.184, 150], [2.232, 2.266, 134]], LV = [[1.928, 1.985, 112], [2.040, 2.067, 126], [2.114, 2.142, 132], [2.193, 2.224, 126]];
  LV.forEach((v, i) => { row({ id: 'ln' + (i + 1), part: 'lpt', kind: 'S', t: 'T', n: v[2], x0: [v[0]], x1: [v[1]], Vx: 185, vt1: i ? -40 : -60, vt2: 300, th: [0.11, 0.11], hub: (x) => rIn(x) + 0.0015, tip: (x) => rOut(x) + 0.001, nr: 3, nc: 14 });
    row({ id: 'lr' + (i + 1), part: 'lptR', kind: 'R', t: 'T', sp: 'LP', n: LR[i][2], x0: [LR[i][0]], x1: [LR[i][1]], Vx: 185, vt1: 300, vt2: i < 3 ? -40 : -20, th: [0.11, 0.07], hub: (x) => rIn(x) - 0.002, tip: (x) => rOut(x) - 0.002, nr: 4, nc: 14 }); });

  const sample = (a, u) => (typeof a === 'number' ? a : a.length === 1 ? a[0] : a.length === 2 ? a[0] + (a[1] - a[0]) * u : u < 0.5 ? a[0] + (a[1] - a[0]) * u * 2 : a[1] + (a[2] - a[1]) * (u * 2 - 1));
  const val = (f, r) => (typeof f === 'function' ? f(r) : f);
  // slope ds/dx of the camber line at the leading / trailing edge at radius r (relative velocity for rotors, absolute for stators)
  function slopes(R, r) { const U = omega(R.sp) * r; return [(val(R.vt1, r) - U) / R.Vx, (val(R.vt2, r) - U) / R.Vx]; }
  // Blade surface: grid of points, iu = 0…nr (hub → tip), closed loop of 2·nc points around the aerofoil. Returns {pos: [x,y,z…], idx, loops}
  // blade k = 0 is stacked at φ = 0 (mid-chord). Camber angle varies linearly from LE to TE, s(x) by integration.
  function blade(R) {
    const pos = [], idx = [], nr = R.nr, nc = R.nc, M = 2 * nc, cam = [];
    for (let i = 0; i <= nr; i++) {
      const u = i / nr, x0 = sample(R.x0, u), x1 = sample(R.x1, u), xm = (x0 + x1) / 2, r = R.hub(xm) + (R.tip(xm) - R.hub(xm)) * u, [k0, k1] = slopes(R, r), a0 = Math.atan(k0), a1 = Math.atan(k1);
      const S = [], X = []; let s = 0; const NS = 24;
      for (let j = 0; j <= NS; j++) { const v = j / NS; X.push(x0 + (x1 - x0) * v); S.push(s); s += Math.tan(a0 + (a1 - a0) * (v + 0.5 / NS)) * (x1 - x0) / NS; }
      const mid = (S[0] + S[NS]) / 2, chord = Math.hypot(x1 - x0, S[NS] - S[0]), th = chord * sample(R.th, u);
      const at = (v) => { const f = clamp(v) * NS, j = Math.min(NS - 1, Math.floor(f)), w = f - j; return [X[j] + (X[j + 1] - X[j]) * w, S[j] + (S[j + 1] - S[j]) * w - mid, Math.atan2(S[j + 1] - S[j], X[j + 1] - X[j])]; };
      cam.push([0, 0.25, 0.5, 0.75, 1].map((v) => { const q = at(v); return [q[0], q[1], r, th]; }));
      for (let j = 0; j < M; j++) {
        const up = j <= nc, v0 = up ? j / nc : (M - j) / nc, v = 0.5 - 0.5 * Math.cos(Math.PI * v0), [x, sc, an] = at(v);
        const t = th * 0.5 * (2.6 * Math.sqrt(v + 1e-6) * (1 - v) + 0.10 * (0.2 + Math.min(1, v * 8)) ) / 1.05 * (v < 1e-4 ? 0 : 1), sg = up ? 1 : -1;
        // local radius follows the flow path so hub / tip meet the walls along the whole chord
        const xx = x - Math.sin(an) * t * sg, rr = R.hub(xx) + (R.tip(xx) - R.hub(xx)) * u, ss = sc + Math.cos(an) * t * sg, ph = -ss / rr;
        pos.push(xx, rr * Math.cos(ph), rr * Math.sin(ph));
      }
    }
    for (let i = 0; i < nr; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + (j + 1) % M, c = a + M, d = b + M; idx.push(a, c, b, b, c, d); }
    // tip cap with its own vertices (flat shading, clean edge)
    const top = pos.length / 3; for (let j = 0; j < M; j++) { const k = 3 * (nr * M + j); pos.push(pos[k], pos[k + 1], pos[k + 2]); }
    for (let j = 1; j < nc; j++) { const a = top + j, b = top + j + 1, c = top + (M - j) % M, d = top + (M - j - 1); if (j < nc - 1) idx.push(a, c, b, b, c, d); else idx.push(a, c, b); }
    idx.push(top, top + M - 1, top + 1);                                 // same winding as the rest of the cap: the leading-edge corner is closed and lit alike
    return { pos, idx, cam, M };
  }
  const xSpan = (R) => { const b = blade(R); let a = 1e9, c = -1e9; for (let i = 0; i < b.pos.length; i += 3) { a = Math.min(a, b.pos[i]); c = Math.max(c, b.pos[i]); } return [a, c]; };

  // ---- air particles: normalised transit x(τ) for the two streams (illustrative display speeds, m per unit τ), always rearward
  const vCore = curve([[-2.6, 0.55], [-1, 0.8], [0, 1], [0.6, 0.95], [1.4, 0.85], [1.56, 0.42], [1.68, 0.5], [1.79, 1.15], [2.0, 1.25], [2.4, 1.3], [3.1, 2.3], [9, 2.0]]);
  const vBy = curve([[-2.6, 0.55], [-1, 0.8], [0, 1], [0.8, 1.05], [1.6, 1.15], [2.25, 1.75], [9, 1.5]]);
  function transit(v) { const T = [], X = [], n = 1400, x0 = -2.6, x1 = 9; let t = 0; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; T.push(t); X.push(x); t += (x1 - x0) / n / v(x + (x1 - x0) / n / 2); } const TT = T[n];
    return { total: TT, x: (tau) => { let lo = 0, hi = n; const q = clamp(tau, 0, TT); while (hi - lo > 1) { const m = (lo + hi) >> 1; if (T[m] <= q) lo = m; else hi = m; } const w = (q - T[lo]) / (T[hi] - T[lo] || 1); return X[lo] + (X[hi] - X[lo]) * w; }, tau: (x) => { const f = clamp((x - x0) / (x1 - x0)) * n, i = Math.min(n - 1, Math.floor(f)); return T[i] + (T[i + 1] - T[i]) * (f - i); } }; }
  const TRC = transit(vCore), TRB = transit(vBy);
  // radius of the streamline carrying fraction f (0 inner … 1 outer) of each stream
  const mix = (a, b, f) => Math.sqrt(a * a + f * (b * b - a * a));
  function rCore(x, f) { if (x < 0.249) return mix(rIn(x), rDiv(x), 0.03 + 0.94 * f); if (x <= 3.1) return mix(rIn(x), rOut(x), 0.04 + 0.92 * f); return mix(x < 3.5 ? rIn(x) : 0.012, jetCore(x), 0.04 + 0.92 * f); }
  function rBy(x, f) { const g = 0.03 + 0.94 * f; if (x < 0.249) return mix(rDiv(x), x < -0.85 ? rCap(x) : nacIn(x), g); if (x <= 2.25) return mix(cowl(x), nacIn(x), g); return mix(x < 3.1 ? cowl(x) : jetCore(x), jetFan(x), g); }
  // gas temperature along the core, °C (shape: take-off, typical values; only drives the colour)
  const tempC = curve([[-2.6, 15], [0, 15], [0.25, 50], [0.9, 110], [1.45, 530], [1.55, 560], [1.62, 1500], [1.76, 1400], [1.86, 1050], [2.27, 560], [3.1, 520], [9, 300]]);

  G.GEO = { clamp, curve, LIP, NACEND, NOZEND, PLUGEND, RFAN, rOut, rIn, nacIn, nacOut, cowl, rDiv, rCap, jetCore, jetFan, area, areaBy, N1, N2, W1, W2, RATIO, omega, ROWS, slopes, blade, xSpan, sample, val, TRC, TRB, vCore, vBy, rCore, rBy, tempC, HC, HW };
})(typeof window !== 'undefined' ? window : globalThis);
