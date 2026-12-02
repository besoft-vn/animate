# Brief — "Động đất xảy ra như thế nào?" (Vạn vật vận hành như thế nào, 02/12/2026)

**Idea (one line):** the ground under us creeps a few cm a year (as fast as fingernails grow); the crust is broken into plates riding the hot, slowly-creeping mantle; where two plates meet, friction locks the fault; the plates keep pushing, so the rock on both sides bends like a bent bamboo stick and stores energy for decades–centuries (Reid's elastic rebound, 1906); when friction loses, the rock slips and snaps back — energy stored for a hundred years released in moments; the rupture starts at the **chấn tiêu** (hypocentre, deep) — the surface point above it is the **chấn tâm** (epicentre); the energy spreads as waves: P first (fastest), S after; surface waves come last but usually shake hardest and do most damage. **The end is the start, changed:** the same land, but the fence across the fault is now offset, and the plates are creeping again — the ground is quietly loading up again.

**Device:** Reid's FENCE across the fault, seen from above: straight → bent (S-curve, energy builds) → SNAP to straight-but-offset. The hero (terracotta doodle) stands by the fence / on the land as the viewer's stand-in.
**Format:** F2 chronology on 4 fixed screens, morph-joined only at the 4 real screen changes; one hard cut (SLAM = 30.0 s) into "payoff" inside the pause after "years". **Style:** sketchbook (plain page, graphite + ink, scribble colour, Pangolin lettering). 9:16, 1080×1920, 24 fps, 120 BPM, 65.25 s, Vietnamese VO (Tuan Khang, eleven_v3).

**Colour = one meaning:** TERRACOTTA = hero only · TAN `COL.plateA/plateAL` = LEFT plate / left fault block · SAGE `COL.plateB/plateBL` = RIGHT plate / right block · RED-ORANGE `COL.hot/hotL` = the hot soft mantle only · YELLOW `COL.energy/energyD` = stored strain energy / its release only (glow on the bent fence, the focus burst) · BLUE `COL.p` = P wave only · PLUM `COL.s` = S wave only · GREEN `COL.surf` = surface wave only · graphite = arrows of motion, ticks, friction teeth · ink = outlines. (Grass line uses SK.green — thin; fine.)

## KHUNG HÌNH GỌN / KHÔNG ĐƠ (channel rules 5b, 5c, 5e)
- One subject per frame, plain page. No dot fields, specks, dust, stars. Wave rings: ≤ 3 rings per wave type on screen, thick (w ≥ 6).
- Every scene keeps gentle purposeful motion tied to the words (plates creep, arrows pulse, fence bends, hero looks/reacts, labels writing on, rings expanding). Only the pause (29.25–30.0 s) may be still. No stretch > 1.5 s static: `node channel/motioncheck.mjs pieces/dong-dat <t0> <t1>` must PASS.
- Text ≥ 50 px, x 60–940; main content y 380–1250; nothing important below y 1260 except the caption (`pageCaption`, size 62, y ≈ 1330–1440). Tag via `viTag` (top-left, y ≈ 340; payoff uses `viTagNow`). Important labels stay ≥ 2 s after written and vanish ≥ 0.5 s before a morph bridge.
- Text does not boil (kit default TEXT_BOIL = false; never re-enable).
- 5e: inside screen C (lock → bend → years) and inside screen D (focus → waves → surface) there is NO bridge: the next era draws the same picture in the same place and simply continues. Objects keep exact positions across those seams (state contract below).

## Screens + shared geometry (head.html, props.js)
- **A THE LAND** `landBlock({drift, mantle, flow})`: grass at GROUND_Y 860, crust (tan) to MANTLE_Y 1110, mantle (red-orange) to 1250; hero at HERO_LAND; `house(HOUSE_LAND[0], GROUND_Y)`.
- **B THE GLOBE** `globe({seams, wedge, spin})` at GLOBE [540,820,330].
- **C THE FAULT FROM ABOVE** `faultField({bend, slip, locked, push, posts})`: fault at FAULT_X 540 (y 420–1220), left block tan, right block sage, fence at FENCE_Y 830; `fenceY(x, bend, slip)`. Left block moves UP the page, right block DOWN (the arrows' directions). Bent (elastic rebound, Reid): far from the fault the blocks keep moving (left part of the fence carried UP, right part DOWN) but AT the fault friction holds → an S-curve continuous at the fault. After the rupture: `slip = SLIP` (150): each half is straight again, left half 75 px higher, right half 75 px lower → offset AT the fault. The hero is an observer standing still at HERO_FENCE (not carried by the block) through lock → bend → years → payoff.
- **D THE SECTION** `section({fault})`: surface SURF_Y 640, rock below; FOCUS [470,1080] (chấn tiêu, `burst()`), EPI [470,640] (chấn tâm, on the surface, straight above), `house(HOUSE_SEC[0], SURF_Y)`; `waveRing(x, y, R, col, {wob})`.

## Bridges (circles, BR in head.html) — scene keeps the named object inside that circle during [tc−0.5, tc+0.5]; cameras identity there
- hook → plates (7.0): A: the land block centre [540,1000,300] → B: GLOBE.
- plates → lock (13.25): A: the seam region on the globe [700,760,150] → C: the fault field [540,820,300].
- payoff → focus (37.25): C: the broken fence/fault [540,820,300] → D: the focus burst [470,1080,120].
- surface → end (56.0): D: the house [810,570,110] → A: the house [720,790,110].

## State contract at the continuation seams
- lock (13.25) start: faultField bend 0, slip 0, posts 1 (fence written on early in lock), push arrows appear in lock.
- lock → bend (18.25): bend 0, locked teeth 1, push 1. Hero (C) at HERO_FENCE = [300, 1030] (below the fence on the left block, r = 48, looking at the fence) — keep it there at the seam.
- bend → years (24.5): bend 0.6, locked 1, push 1, hero HERO_FENCE (+ left block drift is NOT drawn; only the fence bends).
- years ends (pause 29.25–30.0): bend 1.0 + yellow strain glow on the bent part (max), hold still in the pause (camera pushes in).
- payoff (30.0, SLAM): COMPLETE on its first frame: bend 0, slip SLIP, fence offset, yellow released energy burst at the fault + short graphite motion ticks on both blocks (left ↑, right ↓), hero startled ('wow', shake) at HERO_FENCE. Caption already written.
- focus → waves (43.25) → surface (50.75): section same, burst at FOCUS stays (smaller pulse), EPI marker + labels as they were; hero standing on the surface near EPI? No — hero stands at HERO_SEC [250, 640 − 1.42·48 − 4] on the surface left of EPI; house at HOUSE_SEC.

## Beats (era times; cue actions on `VW(id, 'word')`)
| # | id | owner | era (s) | voice (vi) | picture | out |
|---|---|---|---|---|---|---|
| 1 | hook | sc-land | 0–7.0 | Mặt đất dưới chân ta không hề đứng yên: nó trôi chậm, cỡ móng tay mọc. | A. Hero standing on the grass at HERO_LAND, house on the right. On "không hề đứng yên" the crust strata start sliding right (drift grows, `landBlock({drift: k*…})`), a big graphite arrow "→" in the crust; on "móng tay" an inset (top right, y≈430–600): a hand-drawn fingertip with nail + small ruler, label "vài cm / năm". Hero looks down, puzzled. Tag "Mặt đất đang trôi". | land block circle |
| 2 | plates | sc-land | 7.0–13.25 | Vỏ Trái Đất vỡ thành nhiều mảng lớn, trôi chầm chậm trên lớp đá nóng, mềm dẻo. | B. Globe; on "vỡ" seams write on; on "trôi" 2–3 small graphite arrows along plate centres showing them moving apart / together (slow spin); on "lớp đá nóng" the wedge opens: thin crust over red-orange mantle; labels "mảng kiến tạo" (pointing a plate), "lớp phủ (manti)" → keep short: "đá nóng, dẻo" pointing the wedge. Hero small (r≈40) sitting on top of the globe at [540, 470] (optional). | seam circle [700,760,150] |
| 3 | lock | sc-fault | 13.25–18.25 | Ở chỗ hai mảng giáp nhau, ma sát giữ chúng dính chặt, không trượt được. | C. Aerial field: fence writes on early; on "hai mảng" big arrows (left ↑ tan, right ↓ sage) push; label "đứt gãy" on the fault line; on "ma sát" friction teeth along the fault + label "ma sát"; on "dính chặt" a red ✕ / padlock doodle on the fault (graphite) — nothing moves along the fault. Hero walks in to HERO_FENCE. | HERO_FENCE, bend 0 |
| 4 | bend | sc-fault | 18.25–24.5 | Mảng vẫn bị đẩy, nên đá hai bên đứt gãy cong dần, như thanh tre bị uốn. | C continues. Arrows pulse; on "cong dần" bend 0 → 0.6 (fence S-curve); on "thanh tre" an inset (right side, y≈430–560 area, away from fence): a bamboo stick bending in two hands. Yellow strain glow on the bent part of the fence begins (faint). | bend 0.6 |
| 5 | years | sc-fault | 24.5–30.0 | Hàng chục, hàng trăm năm, năng lượng cứ thế dồn lại trong đá. | C continues. bend 0.6 → 1.0, yellow glow grows; a hand-lettered year counter "10… 100 năm" top right; label "năng lượng" (yellow) on "năng lượng"; hero sweats/anxious looking at the fence. Pause 29.25–30.0: hold (camera pushes in). | **SLAM** |
| 6 | payoff | sc-fault | 30.0–37.25 | Rồi ma sát thua: đá trượt phựt, bật về, xả năng lượng trăm năm trong chốc lát! | Complete on the FIRST frame: fence straight-but-OFFSET at the fault (slip), yellow burst at the fault, graphite motion ticks (left ↑, right ↓), hero 'wow' shaking. Then: on "bật về" a small before/after inset or ghosted dashed bent fence fading to show "bật về"; label "trượt!" with offset bracket; on "trong chốc lát" label "vài giây" (≈ seconds). The yellow glow drains out of the rock into the burst (energy released). | fault circle |
| 7 | focus | sc-waves | 37.25–43.25 | Chỗ đá bắt đầu vỡ dưới sâu là chấn tiêu, ngay phía trên mặt đất là chấn tâm. | D. Section: dipping fault line, on "vỡ dưới sâu" the yellow burst pops at FOCUS, label "chấn tiêu"; on "ngay phía trên" a dashed vertical line up to EPI, a red ✕ mark on the surface, label "chấn tâm". Hero on the surface at HERO_SEC, house at HOUSE_SEC. | — |
| 8 | waves | sc-waves | 43.25–50.75 | Năng lượng lan ra thành sóng: sóng Pê nhanh nhất đến trước, sóng Ét theo sau. | D continues. Rings expand from FOCUS: on "Pê" BLUE rings (fast, label "P" + "nhanh nhất", compression ticks along the ring), they reach the hero/house first (hero jolts up-down slightly); on "Ét" PLUM rings (slower, wobbly, label "S"), hero sways side-to-side. Ring spacing shows P ahead of S. | — |
| 9 | surface | sc-waves | 50.75–56.0 | Sóng bề mặt đến sau cùng, nhưng thường lắc mạnh và phá hủy nhiều nhất. | D continues. A GREEN rolling wave runs ALONG the surface from EPI towards the house (surface line itself ripples); on "lắc mạnh" house shakes hard + leans, a crack doodle in its wall on "phá hủy"; hero holds on. Label "sóng bề mặt". House back upright/still at [810,570] by 55.5. | house circle |
| 10 | end | sc-land | 56.0–65.25 | Rồi các mảng lại trôi, đá lại cong: mặt đất dưới chân ta vẫn lặng lẽ tích lực. | A again (same layout as hook): hero on the grass, house intact. Inset (top, y≈420–620): small top-view fence, now offset, and on "đá lại cong" it starts bending again (faint yellow). Crust strata drift again (slow arrow). Hero looks down, calm-thoughtful. Caption "lặng lẽ tích lực". | — |

## Sound plan
Calm low pad; slow pulse for the plates; dull clunk on "dính chặt"; soft creaks during bend/years, pulse thickens; the pause keeps a faint bed + small swell; payoff chord BLOOMS on the SLAM + soft sub rumble (no click); chimes on chấn tiêu / chấn tâm; P = quick high blips, S = slower lower wobbles; surface = soft rolling rumble; hero motif to close.

## Claims + sources (research.md)
- Plates move "roughly at the same rate your fingernails grow" (USGS FAQ); NOAA average ~1.5 cm/yr → script: "trôi chậm, cỡ móng tay mọc"; on-screen "vài cm / năm".
- Mantle: solid rock that creeps slowly ("đá nóng, mềm dẻo"), not liquid.
- Faults locked by friction; elastic strain builds; rupture + elastic rebound (Reid 1910, USGS "principal model of the earthquake cycle").
- Chấn tiêu = hypocentre (underground start), chấn tâm = epicentre (surface above) — vi.wikipedia "Chấn tâm", official bulletins "độ sâu chấn tiêu".
- P ≈ 6 km/s fastest, arrives first; S ≈ 3.5 km/s after (Britannica, BGS).
- Surface waves "probably cause most of the damage" (USGS) → script says "thường".
- No "first/only/largest" claims.
