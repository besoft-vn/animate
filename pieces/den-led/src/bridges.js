// =====================================================================
//  ERAS, BRIDGES — đèn LED (director's file; read by kit/morph.js and the pixel STYLE hooks)
//  One resolution for the whole piece (RES 270x480, 4 px per pixel), PAL16. Three shape-morphs on the hero (who stands
//  at HERO in every scene within 0.5 s of each boundary): room -> chip (chip), chip -> energy step (drop),
//  energy step -> white LED (white). Every other boundary continues on the same screen (no bridge, rule 5e);
//  "payoff" is the hard cut (the slam) back to the room, and "end" continues in that room.
// =====================================================================
const ERA_BG = IDS.map(() => PAL16.night);
const ERA_RES = IDS.map(() => RES);
const ERA_POST = IDS.map(() => ({ pal: PAL16, scan: 0.08, rim: [PAL16.white, PAL16.ink] }));
function pieceCam() { return null; }   // pixel art: no camera, things move instead
const HSP = (p) => SP(p[0], p[1], HR / 0.6, 8);   // STYLE.hero draws r * 0.6 = HR
const BRIDGES = [
  { tc: ET('chip'),  d: 0.5, A: () => HSP(BR.oldChip.a),    B: () => HSP(BR.oldChip.b) },
  { tc: ET('drop'),  d: 0.5, A: () => HSP(BR.pushDrop.a),   B: () => HSP(BR.pushDrop.b) },
  { tc: ET('white'), d: 0.5, A: () => HSP(BR.colorWhite.a), B: () => HSP(BR.colorWhite.b) },
];
