// =====================================================================
//  ERAS, CAMERAS, BRIDGES — pin điện thoại (director's file; read by kit/morph.js; loads AFTER the scene files)
//  Screens: A the phone (hook, end) · B the cell cross-section (inside → … → detour, and wear) · C the phone x-ray
//  with the electron loop (payoff, opens on the SLAM).
//  LIỀN MẠCH (owner feedback 29/11): shape-morphs ONLY at the 3 real changes of screen (phone → cell, payoff phone →
//  cell, cell → phone). Inside the cell everything simply continues (no bridge): the same diagram, ions keep their slots.
// =====================================================================
const ERA_BG = IDS.map(() => '#f4ecd9');
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const CIRC = (s, c) => ({ P: ellipsePts(s[0], s[1], s[2], s[2], 0, 64), c });
const BRIDGES = [
  { tc: ET('inside'), d: 0.5, A: () => CIRC(BR.phoneCell.a, COL.catD), B: () => CIRC(BR.phoneCell.b, COL.catD) },
  { tc: ET('wear'),   d: 0.5, A: () => CIRC(BR.payoffCell.a, COL.catD), B: () => CIRC(BR.payoffCell.b, COL.catD) },
  { tc: ET('end'),    d: 0.5, A: () => CIRC(BR.cellPhone.a, COL.catD), B: () => CIRC(BR.cellPhone.b, COL.catD) },
];
// KHUNG HÌNH GỌN: the kit's grain reads as noise on a phone — keep it faint
STYLE.post = () => grain({ n: 220 });
// KHÔNG ĐƠ: every era breathes (slow push-in and back, ≤ 4.5 %, small drift; identity within 0.5 s of both boundaries).
// Cell eras that simply continue into each other use one long shared breath (no jump of zoom at the seam).
const BREATHE = (t0, t1, z = 0.045, dy = 26, dx = 16, p = [540, 900]) => (t) => {
  const u = seg(t, t0 + 0.5, t1 - 0.5), k = Math.sin(Math.PI * u);
  return camOf({ z: 1 + z * k, p, to: [p[0] + dx * Math.sin(3 * Math.PI * u), p[1] + dy * Math.sin(2 * Math.PI * u)] });
};
// the cell stretch inside → detour: one camera across all six eras (it stays continuous at each seam);
// detour keeps pushing in THROUGH the silence and payoff opens at the same zoom.
const CELL_T0 = () => ET('inside'), CELL_T1 = () => SLAM;
const CZ = (t) => 1 + 0.03 * Math.sin(Math.PI * seg(t, CELL_T0() + 0.5, ET('detour') + 0.5)) + 0.05 * EZ.io(seg(t, ET('detour') + 0.5, SLAM));
for (const id of ['inside', 'charge', 'park', 'uphill', 'discharge', 'detour']) CAMS[id] = (t) => {
  const u = seg(t, CELL_T0() + 0.5, CELL_T1());
  return camOf({ z: CZ(t), p: [540, 900], to: [540 + 14 * Math.sin(5 * Math.PI * u), 900 + 18 * Math.sin(4 * Math.PI * u)] });
};
CAMS.payoff = (t) => { const u = seg(t, SLAM, EE('payoff') - 0.5); return camOf({ z: lerp(1.05, 1.0, EZ.io(u)) + 0.02 * Math.sin(Math.PI * u), p: [540, 900], to: [540 + 14 * Math.sin(2 * Math.PI * u), 900] }); };
CAMS.hook = (t) => { const u = seg(t, 0, EE('hook') - 0.5), k = Math.sin(Math.PI * u); return camOf({ z: 1.06 - 0.06 * EZ.io(u) + 0.02 * k, p: [540, 860], to: [540, 860 + 20 * Math.sin(2 * Math.PI * u)] }); };
CAMS.end = (t) => { const u = seg(t, ET('end') + 0.5, DURATION); return camOf({ z: 1 + 0.025 * EZ.io(u), p: [540, 860], to: [540 + 8 * Math.sin(2 * Math.PI * u), 860] }); };
for (const id of IDS) if (!CAMS[id]) CAMS[id] = BREATHE(ET(id), EE(id));
