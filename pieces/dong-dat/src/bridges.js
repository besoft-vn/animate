// =====================================================================
//  ERAS, CAMERAS, BRIDGES — động đất (director's file; read by kit/morph.js; loads AFTER the scene files)
//  Screens: A the land (hook, end) · B the globe (plates) · C the fault from above (lock → bend → years, payoff opens
//  on the SLAM) · D the section (focus → waves → surface).
//  LIỀN MẠCH (owner feedback 29/11, DAILY 5e): shape-morphs ONLY at the 4 real changes of screen. Inside C and inside
//  D everything simply continues (no bridge): the same picture, objects keep their places.
// =====================================================================
const ERA_BG = IDS.map(() => '#f2ead8');
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const CIRC = (s, c) => ({ P: ellipsePts(s[0], s[1], s[2], s[2], 0, 64), c });
const BRIDGES = [
  { tc: ET('plates'), d: 0.5, A: () => CIRC(BR.landGlobe.a, SK.ink),    B: () => CIRC(BR.landGlobe.b, SK.ink) },
  { tc: ET('lock'),   d: 0.5, A: () => CIRC(BR.globeFault.a, SK.ink),   B: () => CIRC(BR.globeFault.b, SK.ink) },
  { tc: ET('focus'),  d: 0.5, A: () => CIRC(BR.faultSection.a, SK.ink), B: () => CIRC(BR.faultSection.b, SK.ink) },
  { tc: ET('end'),    d: 0.5, A: () => CIRC(BR.sectionLand.a, SK.ink),  B: () => CIRC(BR.sectionLand.b, SK.ink) },
];
// KHUNG HÌNH GỌN: the kit's boiling page grain reads as noise on a phone — keep it faint
STYLE.post = () => grain({ n: 260, dark: 'rgba(60,56,52,0.08)', light: 'rgba(255,253,245,0.10)' });
// KHÔNG ĐƠ: every era breathes (slow push-in and back, ≤ 5 %, small drift; identity within 0.5 s of both boundaries).
const BREATHE = (t0, t1, z = 0.045, dy = 30, dx = 18, p = [540, 860]) => (t) => {
  const u = seg(t, t0 + 0.5, t1 - 0.5), k = Math.sin(Math.PI * u);
  return camOf({ z: 1 + z * k, p, to: [p[0] + dx * Math.sin(3 * Math.PI * u), p[1] + dy * Math.sin(2 * Math.PI * u)] });
};
// the fault stretch lock → bend → years: ONE camera across the three eras (continuous at each seam); "years" keeps
// pushing in THROUGH the silence and payoff opens at the same zoom (the hard cut changes the picture, not the scale).
const FP = [540, 840];
const FZ = (t) => 1 + 0.025 * Math.sin(Math.PI * seg(t, ET('lock') + 0.5, ET('years'))) + 0.06 * EZ.io(seg(t, ET('years'), SLAM));
for (const id of ['lock', 'bend', 'years']) CAMS[id] = (t) => {
  const u = seg(t, ET('lock') + 0.5, SLAM);
  return camOf({ z: FZ(t), p: FP, to: [FP[0] + 12 * Math.sin(4 * Math.PI * u), FP[1] + 16 * Math.sin(3 * Math.PI * u)] });
};
CAMS.payoff = (t) => { const u = seg(t, SLAM, EE('payoff') - 0.5); return camOf({ z: lerp(1.06, 1.0, EZ.io(u)) + 0.02 * Math.sin(Math.PI * u), p: FP, to: [FP[0] + 14 * Math.sin(2 * Math.PI * u), FP[1]] }); };
// the section stretch focus → waves → surface: one camera too
for (const id of ['focus', 'waves', 'surface']) CAMS[id] = (t) => {
  const u = seg(t, ET('focus') + 0.5, ET('end') - 0.5), k = Math.sin(Math.PI * u);
  return camOf({ z: 1 + 0.035 * k, p: [540, 860], to: [540 + 14 * Math.sin(3 * Math.PI * u), 860 + 18 * Math.sin(2 * Math.PI * u)] });
};
CAMS.hook = (t) => { const u = seg(t, 0, EE('hook') - 0.5), k = Math.sin(Math.PI * u); return camOf({ z: 1.05 - 0.05 * EZ.io(u) + 0.02 * k, p: [540, 860], to: [540 + 16 * Math.sin(2 * Math.PI * u), 860 + 20 * Math.sin(2 * Math.PI * u)] }); };
CAMS.end = (t) => { const u = seg(t, ET('end') + 0.5, DURATION); return camOf({ z: 1 + 0.035 * EZ.io(u), p: [540, 860], to: [540 + 12 * Math.sin(2 * Math.PI * u), 860] }); };
for (const id of IDS) if (!CAMS[id]) CAMS[id] = BREATHE(ET(id), EE(id));
