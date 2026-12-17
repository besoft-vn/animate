// Shared clock for the "kid tries things" tower video — picture + sound. Pure functions of t (s), no randomness.
// Narration is LOCKED (voice.json → cc-lines.js, speech 0,80–164,10 s): 24 lines, one scene per line. Each scene starts 0,15 s before
// its line's t0 (the end card starts exactly on the reveal line). Key words (wd()) trigger the visual events. Video tail ≈ 5 s.
// World (side view of the site), U = 12 px per metre: ground y 1400, mast axis x 330, building x 420–860, floor 40 px (≈ 3,3 m),
// mast section SH = 33,6 px (2,8 m), jib 56 m (672 px) to the right, counter-jib ≈ 12 m (128 px + root) to the left.
(function (G) {
  const LINES = G.CCL;
  const DUR = 169.2;
  const NS = LINES.length;
  const IDX = {}; LINES.forEach((l, i) => (IDX[l[0]] = i));
  const S = LINES.map((l, i) => (i === 0 ? 0 : l[0] === 'reveal' ? l[1] : +(l[1] - 0.15).toFixed(3))); S.push(DUR);
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const sid = (t) => LINES[scene(t) - 1][0];
  const L0 = (id) => LINES[IDX[id]][1], L1 = (id) => LINES[IDX[id]][2], SS = (id) => S[IDX[id]], SE = (id) => S[IDX[id] + 1];
  function wd(id, w, k = 0) { const ws = LINES[IDX[id]][3]; let n = 0; for (const [x, t] of ws) if (x === w && n++ === k) return t; throw new Error('word ' + w + ' in ' + id); }

  // ---------------- geometry ----------------
  const U = 12, SH = 33.6, GY = 1400, MX = 330, FH = 40, MW = 13, RING = 30;
  const BX0 = 420, BX1 = 860;                 // building
  const BEAM = 62;                             // guide beam end (px right of the mast axis) where the new section is set down
  const TIES = [8, 18, 28];                    // tie-in heights in sections
  const mastTop = (n) => GY - n * SH;

  // ---------------- event times ----------------
  const T = {
    bLen: wd('build', 'lên'), bDung: wd('build', 'dựng'), bCot: wd('build', 'cột'), bDinh: wd('build', 'đỉnh'), bCanh: wd('build', 'cánh'), bMoc: wd('build', 'móc'),
    sTuan: wd('short', 'tuần'), sCao: wd('short', 'cao'), sKhong: wd('short', 'không'),
    gDung: wd('giant', 'dựng'), gCao: wd('giant', 'cao'), gKhong: wd('giant', 'không'), gGio: wd('giant', 'gió'), gBon: wd('giant', 'bốn'),
    kChong: wd('stack', 'chồng'), kDinh: wd('stack', 'đỉnh'), kCanh: wd('stack', 'cánh'), kBuong: wd('stack', 'buồng'), kChan: wd('stack', 'chắn'), kMay: wd('stack', 'máy'),
    cGhep: wd('sections', 'ghép'), cGiong: wd('sections', 'giống'), cMoi: wd('sections', 'mỗi'), cBa: wd('sections', 'ba'), cBu: wd('sections', 'bu'),
    fKhung: wd('frame', 'khung'), fOm: wd('frame', 'ôm'), fKich: wd('frame', 'kích'),
    pTi: wd('push', 'tì'), pDay: wd('push', 'đẩy'), pNang: wd('push', 'nâng'), pKhuc: wd('push', 'khúc'), pLo: wd('push', 'lộ'), pTrong: wd('push', 'trống'),
    lNhac: wd('slide', 'nhấc'), lDat: wd('slide', 'đặt'), lXe: wd('slide', 'xe'), lDay: wd('slide', 'đẩy'), lBat: wd('slide', 'bắt'), lBu: wd('slide', 'bu'), lLap: wd('slide', 'lặp'), lMoc: wd('slide', 'mọc'),
    wKich: wd('wobble', 'kích'), wTua: wd('wobble', 'tựa'), wNang: wd('wobble', 'nặng'), wChui: wd('wobble', 'chúi'),
    eBap: wd('seesaw', 'bập'), eXa: wd('seesaw', 'xa'), eDe: wd('seesaw', 'đè'), eCan: wd('seesaw', 'cân'), eKhoang: wd('seesaw', 'khoảng'),
    tDai: wd('tip', 'dài'), tNam: wd('tip', 'năm'), tTreo: wd('tip', 'treo'), tDo: wd('tip', 'đổ'),
    oNgan: wd('counter', 'ngắn'), oChat: wd('counter', 'chất'), oKhoi: wd('counter', 'khối'), oMuoi: wd('counter', 'mười'), oKeo: wd('counter', 'kéo'),
    vSau: wd('lever', 'sau'), vMuoi: wd('lever', 'mười'), vKhoi: wd('lever', 'khối'), vCan: wd('lever', 'cân'),
    mTruoc: wd('trim', 'trước'), mChinh: wd('trim', 'chỉnh'), mDeu: wd('trim', 'đều'), mKich: wd('trim', 'kích', 1), mKhong: wd('trim', 'không'), mQuay: wd('trim', 'quay'), mKeo: wd('trim', 'kéo'),
    kwKhong: wd('backward', 'không'), kwKhoi: wd('backward', 'khối'), kwNga: wd('backward', 'ngả'),
    aChon: wd('base', 'chọn'), aNua: wd('base', 'nửa'), aBat: wd('base', 'bắt'), aMong: wd('base', 'móng'), aKhong: wd('base', 'không'),
    yXe: wd('trolley', 'xe'), yChay: wd('trolley', 'chạy'), yQuay: wd('trolley', 'quay'), yMam: wd('trolley', 'mâm'),
    hXa: wd('chart', 'xa'), hGan: wd('chart', 'gần'), hSau: wd('chart', 'sáu'), hNhung: wd('chart', 'nhưng'), hDau: wd('chart', 'đầu'), hMot: wd('chart', 'một'),
    iDo: wd('limiter', 'đo'), iNang: wd('limiter', 'nặng'), iXa: wd('limiter', 'xa'), iNgat: wd('limiter', 'ngắt'), iLen: wd('limiter', 'lên'), iRa: wd('limiter', 'ra', 1),
    zBon: wd('ties', 'bốn'), zGiang: wd('ties', 'giằng'), zSan: wd('ties', 'sàn'), zVuon: wd('ties', 'vươn'), zHai: wd('ties', 'hai'),
    nGio: wd('wind', 'gió'), nCap: wd('wind', 'cấp'), nNgung: wd('wind', 'ngừng'),
    qTha: wd('vane', 'thả'), qMam: wd('vane', 'mâm'), qQuay: wd('vane', 'quay'), qCo: wd('vane', 'cờ'), qThay: wd('vane', 'thay'), qCung: wd('vane', 'cứng'),
    dKich: wd('down', 'kích'), dRut: wd('down', 'rút'), dHa: wd('down', 'hạ'), dThao: wd('down', 'tháo'),
    reveal: L0('reveal'), rName: wd('reveal', 'cần'), rMay: wd('reveal', 'máy'),
  };

  // panel scenes: a flat card over the dimmed site
  const PANEL = { seesaw: 1, vane: 1 };
  const view = (id) => (PANEL[id] ? 'panel' : 'side');

  // ---------------- load chart (6 t up to ≈ 14,2 m; 1 t at 56 m — reference 56 m jib) ----------------
  const CH = [[2.5, 6], [14.2, 6], [18, 4.52], [23, 3.35], [28, 2.61], [33, 2.1], [38, 1.73], [43, 1.45], [48, 1.22], [53, 1.07], [56, 1.0]];
  function cap(r) { if (r <= CH[0][0]) return 6; for (let i = 1; i < CH.length; i++) if (r <= CH[i][0]) return lerp(CH[i - 1][1], CH[i][1], (r - CH[i - 1][0]) / (CH[i][0] - CH[i - 1][0])); return 1; }
  const R_LIM = (() => { let r = 14.2; while (cap(r) > 3.0) r += 0.01; return r; })();    // where a 3 t load reaches 100 %

  // ---------------- climbing cycle (fast) ----------------
  // u 0–.3 hook brings a section from the roof to the beam · .3–.6 jack lifts the head one section · .6–.85 slide in · .85–1 bolt, ram back
  const ROOF_X = (k) => 466 + k * 36;
  function cycle(u, n0, roofY, k) {
    const st = { n: n0, gap: 0, step: 0, ext: 0, sec: null, hook: null, bolt: 0 };
    const top0 = mastTop(n0);
    const sx0 = ROOF_X(k), sy0 = roofY - SH, bx = MX + BEAM;
    if (u < 0.3) {
      const a = u / 0.3, up = sm(seg(a, 0, 0.35)), mv = sm(seg(a, 0.3, 0.75)), dn = sm(seg(a, 0.75, 1));
      const yHi = Math.min(sy0, top0) - 30;
      const x = lerp(sx0, bx, mv), y = lerp(lerp(sy0, yHi, up), top0, dn);
      st.sec = { x, top: y, hook: true };
    } else if (u < 0.6) {
      const a = sm((u - 0.3) / 0.3); st.gap = SH * a; st.ext = st.gap;
      st.sec = { x: bx, top: top0 - st.gap, hook: false };
    } else if (u < 0.85) {
      const a = sm((u - 0.6) / 0.25); st.gap = SH; st.ext = SH;
      st.sec = { x: lerp(bx, MX, a), top: top0 - SH, hook: false };
    } else { st.n = n0 + 1; st.gap = 0; st.ext = SH * (1 - sm((u - 0.85) / 0.15)); st.bolt = 1 - (u - 0.85) / 0.15; }
    return st;
  }

  // ---------------- per-scene raw state ----------------
  // n: installed sections · gap: head lifted above the mast top (px) · ext: ram extension (px) · step: ram foot stepped up (px)
  // r: trolley radius (m) · L: hook drop below the jib bottom chord (px) · load: what hangs on the hook
  // tilt: degrees (+ = forward/right) about piv ('H' head on frame, 'R' right foot, 'L' left foot) · f: building floors (float)
  // cj: counter-jib 0–1 · blk: concrete blocks 0–8 · fr: climbing frame raised 0–1 (−1 = absent) · stock: sections on the roof
  const N0 = 10, N1 = 13, NT = 36, ND = 33;
  const FTOP = (nf) => 8 + (nf - N1) * (19 / (NT - N1));    // floors keep pace with the mast while it climbs (ties scene)
  function raw(id, t) {
    const s = { slew: 1, bend: 0, grow: 0, n: N1, gap: 0, ext: 0, step: 0, r: 14, L: 70, load: '', tilt: 0, piv: 'R', f: 8, cj: 1, blk: 8, fr: 1, stock: 0, sec: null, secHook: false, bolt: 0, headA: 1, hookA: 1 };
    switch (id) {
      case 'build': {
        s.n = Math.floor(lerp(5, N0, sm(seg(t, 0.15, T.bDung + 1.0))) + 1e-6); s.headA = sm(seg(t, T.bDinh - 0.15, T.bDinh + 0.45));
        s.hookA = sm(seg(t, T.bMoc - 0.35, T.bMoc + 0.1)); s.f = 3; s.cj = 0; s.blk = 0; s.fr = -1; s.load = 'steel'; s.r = 34;
        s.L = 150;
        return s;
      }
      case 'short': {
        s.n = N0; s.cj = 0; s.blk = 0; s.fr = -1; s.load = 'steel';
        s.L = lerp(lerp(150, 34, sm(seg(t, SS('short'), SS('short') + 1.6))), 16, sm(seg(t, T.sKhong - 1.2, T.sKhong + 0.2)));
        s.r = lerp(34, 26, sm(seg(t, SS('short') + 0.2, T.sTuan + 1.2)));
        s.f = 3 + 3.55 * sm(seg(t, T.sTuan, T.sKhong + 0.1));
        return s;
      }
      case 'giant': case 'stack': case 'sections': case 'frame': {
        s.n = N0; s.cj = 0; s.blk = 0; s.load = 'steel'; s.r = 26; s.L = 34; s.f = 6.55;
        s.fr = id === 'frame' ? sm(seg(t, T.fKhung - 0.1, T.fOm + 0.6)) : -1;
        if (id === 'giant') {
          // the kid's idea: a much taller column from the start — the whole top rides up on extra sections, then the lone column bends in the wind
          const back = sm(seg(t, SE('giant') - 0.75, SE('giant') - 0.1));
          const nf = N0 + 9 * sm(seg(t, T.gDung - 0.1, T.gCao + 0.3)) * (1 - back);
          s.n = Math.floor(nf + 1e-6); s.grow = nf - s.n; s.gap = s.grow * SH;
          s.bend = 30 * sm(seg(t, T.gKhong - 0.3, T.gGio + 0.3)) * (1 - back) * Math.sin((t - T.gKhong) * 2.3);
        }
        if (id === 'sections' || id === 'frame') { s.load = ''; s.r = 12; s.L = 40; s.stock = id === 'frame' ? sm(seg(t, SS('frame'), SS('frame') + 0.6)) * 3 : 0; }
        if (id === 'stack') {
          // a section coming down from above lands on the head — blocked by the jib and the cab
          const a = sm(seg(t, T.kChong - 0.2, T.kDinh + 0.15)), top = mastTop(N0) - RING - 100 - SH;
          s.sec = { x: MX, top: lerp(top - 220, top, a) + 4 * Math.sin(Math.max(0, t - T.kDinh - 0.15) * 14) * Math.exp(-Math.max(0, t - T.kDinh - 0.15) * 4), hang: true };
        }
        return s;
      }
      case 'push': {
        s.n = N0; s.cj = 0; s.blk = 0; s.r = 12; s.L = 40; s.f = 6.55; s.stock = 3;
        const g1 = 0.55 * SH * sm(seg(t, T.pDay - 0.1, T.pNang + 0.4)), g2 = 0.45 * SH * sm(seg(t, T.pNang + 0.95, T.pKhuc + 0.2));
        s.gap = g1 + g2; s.step = 0.55 * SH * sm(seg(t, T.pNang + 0.45, T.pNang + 0.9)); s.ext = s.gap - s.step;
        return s;
      }
      case 'slide': {
        s.cj = 0; s.blk = 0; s.f = 6.55;
        const c0 = T.lLap - 0.55, CD = 1.25, rr = (x) => (x - MX) / U, bx = MX + BEAM;
        if (t < c0) {
          // the gap is open (from "push"): hook takes a section from the roof, sets it on the beam trolley, it rolls in, bolts
          s.n = N0; s.stock = 3; s.gap = SH; s.step = 0.55 * SH; s.ext = s.gap - s.step;
          const top0 = mastTop(N0), sx0 = ROOF_X(2), roof = GY - 6.55 * FH, jibB = top0 - SH - RING, tp = T.lNhac + 0.05;
          if (t < tp) { s.r = lerp(12, rr(sx0), sm(seg(t, SS('slide'), tp - 0.35))); s.L = lerp(40, roof - SH - jibB - 12, sm(seg(t, tp - 0.45, tp))); }
          else if (t < T.lDat + 0.1) {
            const up = sm(seg(t, tp, tp + 0.5)), mv = sm(seg(t, tp + 0.45, T.lDat - 0.3)), dn = sm(seg(t, T.lDat - 0.3, T.lDat + 0.1));
            const top = lerp(lerp(roof - SH, Math.min(roof - SH, top0 - SH) - 40, up), top0 - SH, dn);
            s.r = lerp(rr(sx0), rr(bx), mv); s.L = top - jibB - 12; s.stock = 2; s.sec = { x: MX + s.r * U, top, hook: true };
          } else {
            const a = sm(seg(t, T.lDay - 0.05, T.lDay + 0.85));
            s.stock = 2; s.sec = { x: lerp(bx, MX, a), top: top0 - SH, hook: false };
            s.r = lerp(rr(bx), 12, sm(seg(t, T.lDat + 0.2, T.lDat + 0.9))); s.L = lerp(top0 - SH - jibB - 12, 40, sm(seg(t, T.lDat + 0.1, T.lDat + 0.7)));
            if (t > T.lBat - 0.3) {
              const w = sm(seg(t, T.lBat - 0.3, T.lBat + 0.3));
              s.n = N0 + 1; s.gap = 0; s.sec = null; s.bolt = 1 - seg(t, T.lBat - 0.3, T.lBat + 0.9); s.step = 0.55 * SH * (1 - w); s.ext = 0.45 * SH * (1 - w);
            }
          }
          return s;
        }
        s.f = lerp(6.55, 8, seg(t, c0, c0 + 2 * CD));
        if (t >= c0 + 2 * CD) { s.n = N0 + 3; s.r = 12; s.L = 40; return s; }
        const k = Math.floor((t - c0) / CD), u = clamp((t - c0 - k * CD) / CD), roofY = GY - s.f * FH;
        const c = cycle(u, N0 + 1 + k, roofY, 1 - k);
        Object.assign(s, { n: c.n, gap: c.gap, ext: c.ext, step: 0, bolt: c.bolt, stock: u < 0.03 ? 2 - k : 1 - k });
        const jibB = mastTop(c.n) - c.gap - RING;
        if (c.sec && c.sec.hook) { s.sec = c.sec; s.r = rr(c.sec.x); s.L = c.sec.top - jibB - 12; }
        else {
          if (c.sec) s.sec = c.sec;
          const a = sm(seg(u, 0.3, 0.6)), nxt = k === 0 ? rr(ROOF_X(0)) : 12;
          s.r = lerp(BEAM / U, nxt, a); s.L = lerp(RING - 12, k === 0 ? roofY - SH - jibB - 12 : 40, a);
          if (u >= 0.85) { s.r = nxt; s.L = k === 0 ? roofY - SH - (mastTop(c.n) - RING) - 12 : 40; }
        }
        return s;
      }
      case 'wobble': {
        s.cj = 0; s.blk = 0; s.f = 8; s.load = 'crate'; s.L = 90;
        s.r = lerp(12, 34, sm(seg(t, SS('wobble') + 0.2, T.wNang)));
        s.gap = 0.5 * SH * sm(seg(t, SS('wobble') + 0.1, T.wKich + 0.5)); s.ext = s.gap;
        s.piv = 'H'; s.tilt = 5 * sm(seg(t, T.wNang - 0.1, T.wChui + 0.3));
        return s;
      }
      case 'seesaw': { s.cj = 0; s.blk = 0; s.load = 'crate'; s.r = 34; s.L = 90; return s; }
      case 'tip': {
        s.cj = 0; s.blk = 0; s.load = 'crate';
        s.r = lerp(34, 55, sm(seg(t, T.tNam - 0.3, T.tTreo + 0.5))); s.L = lerp(90, 140, sm(seg(t, T.tTreo - 0.2, T.tTreo + 0.6)));
        s.piv = 'R'; s.tilt = 6 * sm(seg(t, T.tTreo - 0.3, T.tDo + 0.4));
        return s;
      }
      case 'counter': {
        s.load = 'crate'; s.r = 55; s.L = 140;
        s.cj = sm(seg(t, T.oNgan - 0.6, T.oNgan + 0.5)); s.blk = 8 * seg(t, T.oKhoi - 0.5, T.oMuoi + 0.6);
        s.piv = 'R'; s.tilt = 6 * (1 - sm(seg(s.blk, 0, 8)));
        return s;
      }
      case 'lever': { s.load = 'crate'; s.r = 55; s.L = 140; return s; }
      case 'trim': {
        s.load = 'sec'; s.r = lerp(55, 15, sm(seg(t, SS('trim') + 0.05, SS('trim') + 0.85))); s.L = lerp(140, 60, sm(seg(t, SS('trim') + 0.05, SS('trim') + 0.85)));
        s.gap = 0.4 * SH * sm(seg(t, T.mKhong - 0.1, SE('trim') - 0.3)); s.ext = s.gap;
        return s;
      }
      case 'backward': {
        s.load = ''; s.r = lerp(15, 8, sm(seg(t, SS('backward') + 0.2, T.kwKhong + 0.4))); s.L = lerp(60, 34, sm(seg(t, SS('backward') + 0.2, T.kwKhong + 0.4)));
        s.piv = 'L'; s.tilt = -3.4 * sm(seg(t, T.kwNga - 0.5, T.kwNga + 0.5));
        return s;
      }
      case 'base': { s.load = ''; s.r = 8; s.L = 34; s.piv = 'L'; s.tilt = -3.4 * (1 - sm(seg(t, SS('base') + 0.1, SS('base') + 1.0))); return s; }
      case 'trolley': {
        s.load = 'crate'; s.L = 90;
        s.r = lerp(8, 34, sm(seg(t, T.yXe - 0.2, T.yChay + 0.9)));
        // slewing seen from the side: the arms foreshorten as the top turns away and comes back
        s.slew = Math.cos(1.15 * Math.sin(Math.PI * sm(seg(t, T.yQuay - 0.1, SE('trolley') - 0.2))));
        return s;
      }
      case 'chart': {
        s.load = 'cap'; s.L = 40;
        s.r = lerp(lerp(22, 12, sm(seg(t, SS('chart') + 0.1, T.hGan))), 55, sm(seg(t, T.hNhung - 0.15, T.hNhung + 1.0)));
        return s;
      }
      case 'limiter': {
        s.load = 'heavy'; s.L = 80;
        const go = seg(t, T.iNang - 0.2, T.iNgat - 0.05);
        s.r = lerp(lerp(55, 23, sm(seg(t, SS('limiter'), SS('limiter') + 1.1))), R_LIM, go) + 0.25 * Math.sin(seg(t, T.iNgat - 0.05, T.iNgat + 0.25) * Math.PI) * (t > T.iNgat - 0.05 ? 1 : 0);
        return s;
      }
      case 'ties': {
        const nf = lerp(N1, NT, sm(seg(t, T.zBon - 0.3, T.zHai + 0.2)));
        s.n = Math.floor(nf + 1e-6); s.gap = (nf - s.n) * SH; s.ext = s.gap; s.f = FTOP(nf); s.r = 12; s.L = 40;
        return s;
      }
      case 'wind': { s.n = NT; s.f = 27; s.r = lerp(12, 6, sm(seg(t, T.nNgung - 0.3, T.nNgung + 0.6))); s.L = lerp(40, 24, sm(seg(t, T.nNgung - 0.3, T.nNgung + 0.6))); return s; }
      case 'vane': { s.n = NT; s.f = 27; s.r = 6; s.L = 24; return s; }
      case 'down': {
        s.f = 27; s.r = 6; s.L = 24;
        const c0 = T.dKich - 0.1, CD = (SE('down') - 0.15 - c0) / 3, k = Math.min(2, Math.floor((t - c0) / CD)), u = clamp((t - c0 - k * CD) / CD);
        if (t < c0) { s.n = NT; return s; }
        if (t >= c0 + 3 * CD) { s.n = ND; return s; }
        // reverse cycle: the top section slides out onto the beam, the hook sets it on the roof, the head comes down one section
        const n0 = NT - k, top0 = mastTop(n0), bx = MX + BEAM, roof = GY - 27 * FH;
        s.n = n0 - 1; s.stock = k;
        if (u < 0.25) { const a = sm(u / 0.25); s.gap = SH; s.sec = { x: lerp(MX, bx, a), top: top0, hook: false }; s.ext = SH; }
        else if (u < 0.6) {
          const a = (u - 0.25) / 0.35, up = sm(seg(a, 0, 0.3)), mv = sm(seg(a, 0.25, 0.8)), dn = sm(seg(a, 0.8, 1));
          const gx = ROOF_X(k) + 120, x = lerp(bx, gx, mv), top = lerp(lerp(top0, top0 - 20, up), roof - SH, dn);
          s.gap = SH * (1 - sm(seg(a, 0.2, 1))); s.ext = s.gap; s.sec = { x, top, hook: true }; s.r = (x - MX) / U; s.L = top - (mastTop(n0 - 1) - s.gap - RING) - 12;
        } else { const a = sm(seg(u, 0.6, 0.85)); s.stock = k + 1; s.r = lerp((ROOF_X(k) + 120 - MX) / U, 6, a); s.L = lerp(roof - SH - (mastTop(n0 - 1) - RING) - 12, 24, a); }
        return s;
      }
      case 'reveal': { s.n = ND; s.f = 27; s.stock = 3; s.r = 20; s.L = 60; return s; }
    }
    return s;
  }
  // numeric continuity across cuts (0,6 s blend from the previous scene's last state)
  const BLEND = ['gap', 'ext', 'step', 'r', 'L', 'tilt', 'f'];
  const NOBLEND = { seesaw: 1, vane: 1 };
  function state(t) {
    const sc = scene(t), id = LINES[sc - 1][0], s = raw(id, t);
    if (sc > 1 && !NOBLEND[id] && t < S[sc - 1] + 0.6) {
      const pid = LINES[sc - 2][0], q = raw(pid, S[sc - 1] - 1e-3), w = sm(seg(t, S[sc - 1], S[sc - 1] + 0.6));
      for (const k of BLEND) {
        if (k === 'tilt' && q.piv !== s.piv) { if (Math.abs(q.tilt) > 0.01 && w < 1) { s.tilt = q.tilt * (1 - w); s.piv = q.piv; } continue; }
        s[k] = lerp(q[k], s[k], w);
      }
    }
    if (id === 'reveal') s.r = lerp(6, 34, seg(t, T.reveal + 0.6, DUR));
    return s;
  }
  // derived: head base y (top of the climbing frame / bottom of the slewing unit)
  const headBase = (s) => mastTop(s.n) - s.gap;

  // wind level (0 calm … 1 strong) and slewing angle for the side-view scenes
  const windL = (t) => { const id = sid(t); if (id === 'wind') return sm(seg(t, T.nGio - 0.4, T.nCap + 0.4)); if (id === 'vane') return 1; if (id === 'giant') return sm(seg(t, T.gGio - 0.6, T.gGio + 0.4)); return 0.12; };

  // ---------------- sound events [time, kind, value] ----------------
  const EVENTS = [
    [T.bDung, 'part', 0], [T.bDinh, 'clank', 0], [T.bMoc, 'part', 1],
    [T.sTuan, 'hero', 0], [T.sTuan + 1.1, 'tick', 1], [T.sTuan + 2.2, 'tick', 2], [T.sKhong, 'x', 0],
    [T.gCao + 0.4, 'creak', 0], [T.gKhong, 'x', 0], [T.gBon, 'hero', 1],
    [T.kDinh + 0.15, 'clank', 1], [T.kChan, 'x', 0], [T.kMay, 'idea', 0],
    [T.cGhep, 'part', 2], [T.cMoi, 'hero', 2], [T.cBu, 'bolt', 0], [T.cBu + 0.18, 'bolt', 1],
    [T.fKhung, 'part', 3], [T.fOm + 0.6, 'clank', 2], [T.fKich, 'part', 4],
    [T.pDay - 0.1, 'pump', 1.5], [T.pNang + 0.5, 'clunk', 0], [T.pNang + 0.95, 'pump', 1.3], [T.pKhuc + 0.25, 'hiss', 0], [T.pLo, 'hero', 3],
    [T.lNhac + 0.05, 'clank', 3], [T.lDat + 0.1, 'clank', 4], [T.lDay, 'roll', 0.85], [T.lDay + 0.9, 'clunk', 1], [T.lBat, 'bolt', 0], [T.lBu, 'bolt', 1], [T.lBu + 0.2, 'bolt', 2],
    [T.wTua, 'part', 5], [T.wNang + 0.2, 'creak', 1], [T.wChui, 'x', 0],
    [T.eBap, 'idea', 1], [T.eDe, 'creak', 2], [T.eCan, 'hero', 4],
    [T.tNam, 'hero', 5], [T.tDo - 0.4, 'creak', 3], [T.tDo + 0.2, 'x', 0],
    [T.oNgan, 'part', 6], [T.oMuoi, 'hero', 6], [T.oKeo + 0.3, 'ok', 0],
    [T.vMuoi, 'hero', 7], [T.vCan, 'ok', 1],
    [T.mDeu, 'ok', 2], [T.mKhong, 'lock', 0], [T.mQuay, 'lock', 1], [T.mKeo + 0.1, 'pump', 1.4],
    [T.kwKhong, 'part', 7], [T.kwNga - 0.3, 'creak', 4], [T.kwNga + 0.3, 'x', 0],
    [T.aNua, 'hero', 8], [T.aMong, 'thud', 0], [T.aBat, 'bolt', 0], [T.aBat + 0.2, 'bolt', 1], [T.aKhong, 'ok', 3],
    [T.yXe, 'part', 8], [T.yMam, 'part', 9],
    [T.hSau, 'hero', 9], [T.hMot, 'hero', 10],
    [T.iDo, 'part', 10], [T.iNgat, 'alarm', 0], [T.iLen, 'x', 0], [T.iRa, 'x', 0],
    [T.zGiang, 'clank', 5], [T.zSan, 'clank', 6], [T.zHai, 'hero', 11],
    [T.nCap, 'hero', 12], [T.nNgung, 'ok', 4],
    [T.qTha, 'click', 0], [T.qCo, 'ok', 5], [T.qCung, 'x', 0],
    [T.dRut, 'part', 11],
    [T.reveal, 'reveal0', 0], [T.rName, 'reveal', 0],
  ];
  // blocks landing on the counter-jib (8 thuds), sped-up cycles (pump + bolt clicks), down cycles
  for (let k = 0; k < 8; k++) EVENTS.push([lerp(T.oKhoi - 0.5, T.oMuoi + 0.6, (k + 1) / 8) + 0.05, 'thud', k < 6 ? 1 : 2]);
  { const c0 = T.lLap - 0.55; for (let k = 0; k < 2; k++) { const a = c0 + k * 1.25; EVENTS.push([a + 0.3 * 1.25, 'pump', 0.35], [a + 0.6 * 1.25, 'roll', 0.3], [a + 0.86 * 1.25, 'bolt', k], [a + 0.92 * 1.25, 'bolt', k + 1]); } }
  { const c0 = T.dKich - 0.1, CD = (SE('down') - 0.15 - c0) / 3; for (let k = 0; k < 3; k++) { const a = c0 + k * CD; EVENTS.push([a + 0.02, 'roll', 0.3], [a + 0.28 * CD, 'clank', 3], [a + 0.35 * CD, 'pump', 0.5]); } }
  for (let k = 0; k < 9; k++) EVENTS.push([lerp(T.gDung - 0.1, T.gCao + 0.3, (k + 0.5) / 9), 'tick', k % 3]);
  // ties appear while the mast climbs: one clank each

  G.CC = { DUR, S, NS, LINES, T, scene, sid, wd, L0, L1, SS, SE, view, state, raw, headBase, mastTop, windL, cap, R_LIM, ROOF_X,
    U, SH, GY, MX, FH, MW, RING, BX0, BX1, BEAM, TIES, N0, N1, NT, ND, EVENTS, clamp, seg, sm, lerp };
})(typeof window !== 'undefined' ? window : globalThis);
