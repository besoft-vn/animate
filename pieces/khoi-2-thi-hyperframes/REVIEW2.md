# REVIEW2: "Vì sao xe 2 thì ra khói thơm?"

Independent round-2 review, based only on frames. Sources:
- `review2/x_001…x_043` (one frame every 1,5 s);
- `review2/full_37.5/39.0/45.5/57.0/61.0.png`;
- dense extractions at 0,1 s across t 47,5–48,6 (scratch only).

These were checked against HYPERFRAMES.md §1b and §2 and research.md. I did not read the code or the README.

## Verdict: **FIX** (one MUST left, and it is small)

Three of the four round-1 MUSTs are fixed properly. The return outside is only half fixed: the Xì-po is now there, but it is on screen for about 0,6 s, and during that time there is no title or badge. Not one of the 1,5 s sample frames catches it.

## Round-1 MUST check

| # | Round-1 MUST | Status | Evidence |
|---|---|---|---|
| 1 | Visual smell beat plus a one-idea end card | ✅ Fixed | **t≈54,3–58,3:** title "Vì sao thơm?" with subtitle "nhớt cháy dở bay ra cùng khói". Gold droplets leave the pipe and give off aroma curls that drift to a nose. There are 2 labels ("nhớt cháy dở", "mùi ngọt") and the small line "nhớt thầu dầu → mùi trái cây". No molecule is named. **End card t≈58,7–64 (≈5,3 s):** "Thơm ≠ vô hại", "khói = giọt nhớt li ti + bụi mịn". One idea, framed. |
| 2 | Back outside: the Xì-po rides at real speed and lays the trail | ⚠ **Partly fixed** | The bike enters during the crossfade out of the cutaway (t≈47,7) and is fully visible only from t≈47,9 to 48,5. It exits right at about 48,6, which is exactly when the title "Vì sao khói xanh?" and the "tốc độ thật" badge fade in. From 48,6 to 54 the scene is a static street with a smoke band and the magnifier. The real-speed result never shares the screen with the scene's text. See MUST 1 below. |
| 3 | "Cháy dở dang" readable on a phone | ✅ Fixed | At t≈34,5 there are about 12 gold specks (~35–40 px) above the crown. Ignition is at t≈36, after which most specks vanish. 3 turn grey ("cháy dở") and 2 stay gold ("chưa cháy"). This state is held about 37–39,5 with the piston near TDC/BDC slowed. Each label has a leader line. The remaining crankcase is dimmed. |
| 4 | "≈1/4" carries a reference | ✅ Fixed | "hoà khí mới lọt ra" (~34 px) sits right under the hero at t≈43,5–48. The port labels also fade to ~35 % while the ports are covered (t≈45,5), which closes a round-1 SHOULD. |

## MUST

| # | Time | Problem | Concrete fix |
|---|---|---|---|
| 1 | 47,7–49,5 | **The Xì-po pass is too short and runs before the scene's text.** The bike is fully visible for about 0,6 s. "tốc độ thật" appears only after it has left, so it labels a static smoke band. The 1-second test fails on almost every frame of the scene's first 2 s, because there is no subject until the magnifier opens at about 49,5. §1b step 5 asks to go back outside at real speed and show the result. | Show the title and badge **together with** the bike, with the bike on screen for **≥1,5–2 s**. Option A: camera-follow (track the bike at real speed with the background scrolling and the wheels spinning) for about 2 s, then let it ride out and leave the trail. Option B: a second pass that starts about 0,3 s after the title lands. Option C: a wider shot where the crossing takes about 1,5 s. Start the magnifier only after the bike is gone, so there is one focus at a time. Pay for it by trimming the magnifier hold (49,5–54) by about 1 s. |

## SHOULD

- **12–15 "Các-te không có nhớt":** the gold specks pooled at the bottom of the crankcase (x_009, t≈12) still contradict the title for about 1,5 s before "nhớt bị cuốn đi" appears. Same note as round 1: ghost or dash the pool, or show the label at the same moment.
- **36–39 "Cháy dở dang":** the 3 grey specks and the 2 gold specks touch or overlap into blobs (full_37.5: the gold pair reads as a single dot). Separate them by about 10 px so the viewer can count "3 xám, 2 vàng". Point the "cháy dở" leader at the middle of the grey group rather than at the leftmost dot.
- **54,3–58,3 smell beat:** at about 4 s it is a little short for one idea (§1b says ≥5 s). If MUST 1 frees time, add about 1 s here. The "nhớt thầu dầu → mùi trái cây" line is accurate (research §3), but most street 2T oils contain no castor. That is acceptable as a small aside. Do not make it larger.
- **43,5–48 "Lọt thẳng ra pô":** the "cửa quét" label sits over the dimmed oil tank (full_45.5, x≈120–290, y≈1225). Nudge it about 40 px right or up, or dim the tank further.
- **33–48 chamber scenes, Reels zone:** the crankcase and flywheel still extend to y≈1500–1600 with small gold and blue dots inside (full_37.5, y≈1660–1770). They are dimmed and not text, so this is acceptable. Raise the camera about 100 px if convenient.
- **0–7,5:** the aroma curls in the opening now echo the smell beat. Good. The "125 lần nổ/giây" hero is still unrelated to the question, which is acceptable.

## New-problem sweep

- **Text placement:** all titles are ≥64 px, and subtitles and labels are ≥30 px. All text sits inside x 120–888 and above y 1250. No clipped text. No overlaps apart from the "cửa quét"/tank note above.
- **Focal point:** one per scene, except the 47,7–48,6 handoff, where the fading cutaway and the bike share the frame (covered by MUST 1).
- **Facts:**
  - The short-circuit ≈1/4 matches research (typical 25 %).
  - Smell = partly burned oil, consistent with research §3.
  - "Thơm ≠ vô hại" and "bụi mịn" are consistent with research.
  - Blue from scattering by tiny droplets is consistent with research.
  - No false claim found.
- **Ending:** the end card holds about 5,3 s (≥4 s ✅).
- **Duration:** 64 s.
