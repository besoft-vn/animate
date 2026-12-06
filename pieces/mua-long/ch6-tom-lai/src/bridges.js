// =====================================================================
//  ERAS, CAMERAS, BRIDGES — chapter file (GENERATED from shared/bridges.js; the chapter agent owns this copy).
//  LONG FORM RULES (LONGFORM.md §2): the chapter is ONE page (or a few regions of one big page). Eras = voice lines.
//  Default: every boundary is a plain continuation (no bridge) — the next line's drawing takes over on the same page,
//  and the camera travels across the page. Use { tc, d: 0.3, fade: true } only for a jump in time on the same page;
//  a shape morph at most once per chapter, only for a completely new screen.
//  CAMS[id] = (t) => CAM — CAMERA RULE: one-direction move per era; identity (or the SAME camera) on both sides of a
//  boundary so the page does not jump. Default: breathe(id) (≤ 4 % push, small drift).
// =====================================================================
const ERA_BG = IDS.map(() => '#f2ead8');
const CAMS = {};
function pieceCam(era, t) { const f = CAMS[IDS[era]]; return f ? f(t) : null; }
const BRIDGES = [];
STYLE.post = () => grain({ n: 300, dark: 'rgba(60,56,52,0.07)', light: 'rgba(255,253,245,0.09)' });
// ch6: ONE global camera path (c6_cam in sc.js) for every era, so every boundary is continuous
for (const id of IDS) CAMS[id] = (t) => c6_cam(t);
for (const id of IDS) if (!CAMS[id]) CAMS[id] = () => breathe(id);
