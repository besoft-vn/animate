# Brief — "Pin điện thoại lưu điện ra sao?" (Vạn vật vận hành như thế nào, 01/12/2026)

**Idea (one line):** a phone battery is not a jug of electricity — it is a chemical slope: charging pushes lithium ions (through the separator) into the graphite while the electrons go round the outside wire; using the phone lets the ions roll back, and since the separator blocks electrons, they must go the long way — through the phone — and that detour current is what runs it. Each cycle a few ions get stuck in a crust (SEI): the battery ages.
**Device / hero:** ONE lithium ion with tiny eyes (ion index 0, `ion(..., { face: true })`) among 8 ions. **The end is the start, changed:** the same phone; the "jug of electricity?" thought is replaced by a slope with ions on it.

**Format:** F5 fixed-hero journey, three screens: A phone (hook, end) · B cell cross-section (inside → detour continuous; wear) · C phone x-ray (payoff). 3 morphs (circle bridges, BR in head.html) + one SLAM (36.75 s) inside the pause after "detour". **Style:** crosshatch (cream paper, ink, hatching, Pangolin lettering). 9:16, 1080×1920, 24 fps, 120 BPM, 55.0 s, VO Tuan Khang (eleven_v3).

**Colour = one meaning:** TERRACOTTA `COL.ion` = lithium ion ONLY · BLUE `COL.el` = electron ONLY · YELLOW `COL.en` = energy / light ONLY · RED `C.red` (`blockX`) = "no / blocked" ONLY · sage = cực dương (oxide) · graphite grey = cực âm (than chì) · ink = everything else. Motion arrows (`goArrow`) are INK, never coloured.

## PHYSICS (the 6b reviewer will check these — get them right)
- Cell layout: LEFT = cực dương (+, sage oxide on aluminium foil), MIDDLE = màng ngăn (violet membrane), RIGHT = cực âm (−, graphite layers on copper foil). TOP = the outside wire loop with a device at its middle (charger while charging, a mini phone while discharging).
- CHARGE: ions move LEFT → RIGHT, through the separator pores, into the gaps between graphite layers (SLOT_AN). Electrons move LEFT → RIGHT along the TOP wire (`wirePoint(u)`, u 0 → 1), through the charger.
- DISCHARGE: ions move RIGHT → LEFT through the separator back into the oxide (SLOT_CAT). Electrons move RIGHT → LEFT along the top wire (u 1 → 0), through the mini phone, which lights up.
- Electrons NEVER pass the separator (one tries in "detour" and is stopped by a red ✕). Ions NEVER travel along the wire. Never label the electron flow "dòng điện".
- Ions sit BETWEEN graphite layers (in the gaps), not on top of the block.

## KHUNG HÌNH GỌN / KHÔNG ĐƠ (channel rules 5b, 5c, 5e)
- One subject per frame, flat paper (`paperSheet(key, { ruled: false })`). ≤ 8 ions + ≤ 4 electrons visible, r ≥ 18. No dust / dot fields / sparkles.
- Every scene keeps gentle purposeful motion tied to the words (ions travelling, electrons running the wire, labels writing on, a gentle ion jiggle ±3 px when parked, the hero ion glancing). Only the pause (36.0–36.75 s) may be still. `node channel/motioncheck.mjs pieces/pin-dien-thoai <t0> <t1>` must PASS for your eras.
- Text ≥ 50 px, inside x 60–940; main content y 380–1250; nothing important below y 1260. Tag via `inkTag('…')` (top-left, y≈330). Important labels stay ≥ 2 s after written and are gone/held ≥ 0.5 s before a morph. Text does not boil (never enable TEXT_BOIL).

## Shared (head.html + props.js + bridges.js — director's, read-only for agents)
props: `COL`, `CELL` (layout), `SLOT_AN[8]`, `SLOT_CAT[8]`, `wirePoint(u)`, `ion(x,y,{r,face,trapped,al,key})`, `electron(x,y,{r,al,key})`, `cell({wire,lyte,sepGlow,crust,labels,key})`, `wireDevice({kind:'charger'|'phone',lit,s,key})`, `blockX(x,y,{s,frac,key})`, `goArrow(ax,ay,bx,by,{frac,w,color,key})`, `label(str,x,y,px,py,{size,frac,al,key})`, `phone(x,y,{s,screen,xray,batt,key})`. head: `PH_X, PH_Y` (540, 840), `BAT` [540,1020,140], `CELL_C` [525,915,440], `BR`, `VW(id, word)`, `VE`, `ET(id)`, `EE(id)`, `SLAM`. Ion paths through the separator: go through a pore (y between layers), e.g. via the gap line y of the slot.

## Bridge / state contract
- hook → inside (morph at 4.25): hook ends with the phone x-ray on, battery pouch at BAT; inside opens on the full cell (CELL_C).
- inside / charge / park / uphill / discharge / detour: SAME cell, same camera, NO bridge: each era must start exactly where the previous one ended (see "ION STATE CONTRACT" in head.html).
- detour → payoff: SLAM (hard cut). Payoff is complete on its first frame.
- payoff → wear (morph at 41.5): payoff ends with the phone x-ray, battery pouch at BAT (screen still lit is fine).
- wear → end (morph at 47.75): wear ends on the full cell; end opens with the phone x-ray (battery at BAT), x-ray fades out after +0.5 s.

## Beats (era times, s)
| # | id | owner | era | voice (vi) | picture | out |
|---|---|---|---|---|---|---|
| 1 | hook | sc-phone | 0–4.25 | Pin điện thoại không hề đựng điện như nước trong bình. | The phone (screen dark, battery icon). A thought-bubble / dashed outline beside it: a glass JUG filling with yellow "điện" liquid poured in (yellow = energy, here the misconception), label "điện?". On "bình" a red ✕ over the jug (`blockX`), jug fades. Then (≈3.0–4.0 s) the phone goes x-ray: the battery pouch appears at BAT. | BAT |
| 2 | inside | sc-charge | 4.25–9.25 | Bên trong là hai cực, ngăn bởi một màng nhựa xốp mỏng hơn sợi tóc. | The cell. 8 ions in SLOT_CAT. Labels write on (`cell({labels})` ramp) on "hai cực"; on "màng nhựa xốp" the separator glows (`sepGlow`) + a small magnified circle/callout showing it is porous (holes) and the label "mỏng hơn sợi tóc" with a hair line drawn thicker beside it. Plain wire, no device yet (the charger can pop on at the end of the era or start of charge). | cell |
| 3 | charge | sc-charge | 9.25–16.5 | Khi sạc, ion liti len qua màng ngăn sang cực âm, còn electron đi vòng theo dây. | Charger on the wire (`wireDevice charger`). On "ion liti" the hero ion (0) and others leave SLOT_CAT one after another, travel RIGHT, squeeze through separator pores ("len qua"), arrive in SLOT_AN gaps. On "electron đi vòng theo dây" 3–4 blue electrons run along the top wire u 0→1 (left → right) through the charger, into the copper foil, then vanish. Ink `goArrow`s show directions briefly. Label "ion liti" pointing at the hero; "electron" at a running electron. By the end ≈5 ions in the anode. | — |
| 4 | park | sc-charge | 16.5–21.25 | Chúng chui vào giữa các lớp than chì, như xe đỗ vào bãi nhiều tầng. | The remaining ions arrive; each slides INTO a gap between graphite layers like a car into a parking deck (slow in, settle). A small "P" parking sign / floor numbers "tầng 1…4" at the anode's left edge on "bãi nhiều tầng". More electrons arrive along the wire to match. Ends: all 8 in SLOT_AN, no electrons, charger on wire. | contract |
| 5 | uphill | sc-flow | 21.25–26.75 | Dồn ion về đây giống như đẩy bóng lên dốc: năng lượng được cất lại. | Ions stay parked (gentle jiggle). A card (paper, inked frame) appears over the top area (y ≈ 380–590, above the electrode labels): a slope rising from LEFT (low, label "cực dương") to RIGHT (high, "cực âm"); a terracotta ion ball pushed UP the slope by an ink hand / the charger bolt on "đẩy bóng lên dốc"; on "năng lượng được cất lại" a yellow glow fills at the hilltop + label "năng lượng". The anode block gets a soft yellow outline glow (energy stored). Card gone by 26.25. | contract |
| 6 | discharge | sc-flow | 26.75–31.5 | Khi bạn dùng máy, ion liti lăn xuống dốc, len về cực dương. | The charger is replaced by the mini phone on the wire (`wireDevice phone`, dim). On "lăn xuống dốc" ions 0,1,2 leave SLOT_AN and travel LEFT through the separator back into SLOT_CAT (hero first). Ink goArrow right→left. The yellow glow on the anode starts to fade. | contract |
| 7 | detour | sc-flow | 31.5–36.75 | Nhưng màng ngăn chặn electron, nên chúng phải đi vòng qua điện thoại. | An electron leaves the anode toward the separator, bumps it: red ✕ (`blockX`) on "chặn", it bounces back. On "đi vòng qua điện thoại" electrons (≤4) run the top wire u 1→0 (right → left), through the mini phone, which lights up (`lit` → 1) and arrive at the cathode, meeting returning ions. Labels "electron", "đi vòng". Pause 36.0–36.75: hold (camera keeps pushing in). | SLAM |
| 8 | payoff | sc-phone | 36.75–41.5 | Dòng electron đi vòng ấy chính là thứ nuôi cả chiếc máy! | Complete on frame 1: the big phone, screen LIT (yellow-white), x-ray on (battery at BAT); a loop drawn on the phone: from the battery's right (−) side up the phone's right edge, across the screen top, down the left edge back into the battery's left (+) side; 4 blue electrons run it (counter-clockwise: up the right, across the top right→left, down the left). Small screen-content shapes glowing. Label "dòng electron" near the loop and "nuôi cả máy" near the screen. Ends with the x-ray pouch at BAT. | BAT |
| 9 | wear | sc-flow | 41.5–47.75 | Mỗi lần sạc xả, vài ion bị kẹt lại, nên pin chai dần theo năm tháng. | The cell again (opens with all 8 in SLOT_AN). Ions shuttle in 2 quick round trips (sạc xả) with a small counter "lần sạc: 1, 2, … 500"; a grey crust grows on the graphite face (`cell({crust})`); on "bị kẹt lại" two ions turn grey and stop in the crust (`ion({trapped:1})`), label "ion bị kẹt". On "pin chai dần" a small battery-capacity bar beside the counter shrinks a little (label "dung lượng"). Ends 6 in SLOT_CAT + 2 grey in the crust. | CELL_C |
| 10 | end | sc-phone | 47.75–55.0 | Vậy pin không phải bình chứa điện: nó là con dốc cho ion liti. | Same phone as the hook (x-ray fades out after +0.5 s). The jug bubble returns briefly with a ✕ on "bình chứa điện", then morphs/redraws into a SLOPE bubble (low left → high right) with 3 terracotta ions on it (the hero on top) on "con dốc cho ion liti"; the screen turns on with a full battery icon. Gentle life: the hero ion rolls slightly, wobble. | — |

## Sound plan
src/score.js: light pad; pour sweep for the jug + soft ✕ blip; a gentle 8th pulse while ions travel (charge/park), thinner on "lên dốc" with a rising sweep + chime on "cất lại"; the pulse turns downward in discharge; a muted blip on "chặn"; faint bed + small swell in the pause (never dead silence); payoff chord blooms on the SLAM (0.3 s attack, no click) + soft sub; darker pad for wear; motif to close.

## Claims + sources (research.md)
- Li-ion works by lithium ions moving back and forth between the electrodes (Nobel 2019 press release N1); battery stays neutral → "không đựng điện như nước trong bình".
- Graphite anode on copper, metal-oxide cathode on aluminium; porous plastic separator passes ions, blocks electrons (BU-204, LG Energy Solution, NASA NTRS).
- Separator < 30 µm (NASA) vs a hair (~50–100 µm) → "mỏng hơn sợi tóc".
- Charging: electrons via the charger to graphite, ions through the separator; intercalation between graphite layers (LiC6) (LG ES, Wikipedia GIC).
- Energy = chemical potential difference ("đẩy lên dốc") (N1, research §2).
- Discharge: electrons can't cross the separator → external circuit through the phone (LG ES).
- SEI traps lithium permanently and thickens → capacity fade (Peled & Menkin 2017; BU-808).
