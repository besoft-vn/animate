// =====================================================================
//  ERAS, CAMERAS, BRIDGES — nginx-http2 (director's file; read by kit/morph.js)
//  LIỀN MẠCH (owner feedback 29/11: "chỉ làm chuyển cảnh khi đổi sang màn khác hoàn toàn"): only the six changes of
//  screen (paper <-> navy) keep a 1.0s bridge (d = 0.5) on the server's outline at SRV. Between two beats on the same
//  backdrop the server stays put (camera z = 1 at every boundary) and only the side annotations change, so those
//  boundaries are a 0.6s dissolve ({ fade: true }): the server stays solid, the old notes melt into the new beat
//  (a hard swap made every tag/card pop off in one frame). "root" stays a hard cut (the slam).
// =====================================================================
const PAPER = '#f4ecd9', NAVY = '#0c0d1c';
const ERA_BG_MAP = { hook: PAPER, cve: NAVY, since: PAPER, how: NAVY, impact: NAVY, risk: NAVY, root: NAVY, barrier: NAVY, check: PAPER, version: PAPER, disable: PAPER, trade: PAPER, upgrade: PAPER, four: PAPER, defend: NAVY, today: PAPER };
const ERA_BG = IDS.map((id) => ERA_BG_MAP[id]);
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const SRVP = () => ({ P: rrectPts(SRV[0] - SW / 2, SRV[1] - SH / 2, SW, SH, 18, 8), c: '#e9e2d2' });
const BRIDGES = [
  { tc: ET('cve'),   d: 0.5, A: SRVP, B: SRVP },   // paper -> navy (inside the server)
  { tc: ET('since'), d: 0.5, A: SRVP, B: SRVP },   // navy -> paper (the timeline)
  { tc: ET('how'),   d: 0.5, A: SRVP, B: SRVP },   // paper -> navy (the mechanism)
  // same navy stage, server in place: continuation (dissolve of the annotations only)
  { tc: ET('impact'), d: 0.3, fade: true },
  { tc: ET('risk'),   d: 0.3, fade: true },
  { tc: ET('barrier'), d: 0.3, fade: true },
  { tc: ET('check'), d: 0.5, A: SRVP, B: SRVP },   // navy -> paper (the ops advice)
  // same paper stage, server in place: continuation (dissolve of the annotations only)
  { tc: ET('version'), d: 0.3, fade: true },
  { tc: ET('disable'), d: 0.3, fade: true },
  { tc: ET('trade'),   d: 0.3, fade: true },
  { tc: ET('upgrade'), d: 0.3, fade: true },
  { tc: ET('four'),    d: 0.3, fade: true },
  { tc: ET('defend'), d: 0.5, A: SRVP, B: SRVP },  // paper -> navy (defences)
  { tc: ET('today'),  d: 0.5, A: SRVP, B: SRVP },  // navy -> paper (the to-do list)
];
STYLE.post = () => grain({ n: 700 });
// KHÔNG ĐƠ: every scene breathes with a slow linear push-in (≤ 4%) centred on the server, so held cards never read as
// frozen. Not on "risk" (its end is the deliberate silence) — and "root" (after the hard cut) starts at 1.0 like risk.
// (a push in and back out — z = 1 at both ends of every scene — so beats that continue on the same stage without a
// bridge meet at the same zoom: no 3% size pop at the boundary)
const BREATHE = (id, t) => Math.sin(Math.PI * seg(t, ET(id), EE(id)));
for (const id of IDS) if (id !== 'risk') CAMS[id] = (t) => camOf({ z: 1 + 0.03 * BREATHE(id, t), p: [540, 860], to: [540, 860] });
// text no longer boils (TEXT_BOIL = false) → two card-heavy scenes read as still: a slightly stronger, still slow push
// (a slow upward glide, not a stronger zoom: zooming pushed the 'mainline/stable' labels into the right-hand UI zone)
// (rises and settles back, so it meets the neighbouring beats at z = 1, SRV in place)
for (const id of ['upgrade', 'four']) CAMS[id] = (t) => camOf({ z: 1 + 0.02 * BREATHE(id, t), p: [540, 860], to: [540, 860 - 40 * BREATHE(id, t)] });
