# TECHSPEC: Automatic transmission (ZF 6HP26-type Lepelletier 6-speed). Reference spec, kinematics, deviations

Audit of `at-models.js`, `at-time.js`, `index.html` and `renders/final.mp4` (97.6 s), done 2026-12-25.
- Frames: `/tmp/claude-0/s/842112162524/scratchpad/ataudit/` (`f_*.png` full frames, `c_*.png` full-res crops, `m_*.png` montages, `z1.png` 2× zoom of the Ravigneaux mesh).
- Check scripts: `/tmp/claude-0/s/842112162524/scratchpad/ataudit/js/mesh.cjs` (mesh-phase and speed check) and `js/tab.cjs` (speed table).

Units are those of the model. The gearbox frame G has its axis along +x, from the engine to the output; θ = atan2(z, y).
**Dc = 0.30** is the main-case outer diameter, the reference for every ratio below (current case radius 0.15).

Letters follow the brief and the code:
- A: C1 → S2 small sun. B: C1 → S3 large sun. E: input → Ravigneaux carrier CR. C: brake on S3. D: brake on CR.
- **ZF's own numbering swaps the suns.** ZF calls the small sun "sun gear 3" and the large sun "sun gear 2". Keep the code's names, but do not "correct" them from ZF documents.

Main sources:
- [S1] ZF external training workbook, 6HP/8HP: https://bimmerprofs.com/wp-content/uploads/2020/03/ZF_Workbook-transmission-6-8HP-1.pdf. Pages 3–4 converter, 16 shift elements, 19–26 power flow, 68–84 overhaul.
- [S2] Sonnax ZF6 webinar: https://d2q1ebiag300ih.cloudfront.net/uploads/tech_resource/file/555/ZF6_Webinar-FINAL.pdf. Slides 9 (apply chart), 12–15 (clutch assemblies, centre support), 23–24 (solenoids).
- [S3] Wikipedia, Lepelletier gear mechanism (tooth counts 37/71, 31/38, 38/85, ratio formulas): https://en.wikipedia.org/wiki/Lepelletier_gear_mechanism
- [S4] Wikipedia, ZF 6HP transmission (ratios): https://en.wikipedia.org/wiki/ZF_6HP_transmission
- [S5] 6HP26 teardown (A/E turret, R1 welded to E drum, A hub → hollow shaft → rear sun, E hub → intermediate shaft → carrier): https://xoutpost.com/bmw-sav-forums/x5-e53-forum/90167-zf-6hp26-teardown-2.html
- [S6] 6HP26 parts list, plate quantities per element: https://alltranzau.s08.system7.co.nz/shop/drivetrain/automatic-transmission/6HP26A/
- [S7] Raybestos E-clutch kit (high-energy kit, more plates than stock): https://www.raybestospowertrain.com/blog/6r60-6r80-6hp26-e-clutch-4-5-6-overdrive-installation-rtk-6r85
- [S8] Flat torque converter study, impeller 31 / turbine 29 blades: https://link.springer.com/article/10.1186/s10033-018-0262-1
- [S9] US3071928A hydraulic torque converter (stator 9–23 blades, blade-angle ranges): https://patents.google.com/patent/US3071928A
- [S10] Lepelletier patent US5106352: https://patents.google.com/patent/US5106352A

Tags: **[V]** checked against a source · **[C]** computed · **[E]** estimate, plausible for a 6HP26 but not from a drawing.

---

## (A) Reference spec per part

### A0. Overall layout and axial order (front → rear) [V S1 p.68–82, S2 sl.12–15, S5]
The 6HP is built from three sub-assemblies: input section, intermediate brakes, output.

| # | Part | Rotating member | x range (model, m) | outer radius / Dc | Notes |
|---|---|---|---|---|---|
| 1 | Flexplate + starter ring (132 teeth) | E | −0.016 … −0.008 | 0.57 | as now |
| 2 | Torque converter (cover, lock-up + damper, turbine, stator, impeller) | E / T / ST | 0.000 … 0.115 | 0.51 | see A1 |
| 3 | Front cover / pump housing (crescent pump, stator support tube, **S1 support sleeve**) | fixed | 0.120 … 0.165 | 0.40 | S1 is splined to a fixed sleeve that comes from this housing [S1 p.69] |
| 4 | **Input "turret"** = A drum (C1) holding the front planetary P1 | C1 | 0.170 … 0.250 | 0.32 | "A clutch houses the single planetary carrier and planets" [S1 p.72]; the carrier is snap-ringed into the A drum [S1 p.83] |
| 5 | Clutch A pack (inside the A drum, behind P1) | outer C1 / inner S2 shaft | 0.214 … 0.246 | 0.30 | the A frictions run on the sun-gear shaft that goes to the small sun [S1 p.73] |
| 6 | **Clutch E pack** (directly behind A, same radius) | outer input / inner CR | 0.250 … 0.292 | 0.30 | E outer carrier = input shaft, welded to ring R1 [S1 p.70, S5]; E hub → intermediate shaft → Ravigneaux carrier [S1 p.71] |
| 7 | Clutch B (inner carrier on the A drum = C1; B drum = S3) | outer S3 / inner C1 | 0.300 … 0.336 | 0.28 | "Disc carrier meshes with clutch A drum, friction plates of clutch B" [S1 p.74] |
| 8 | Brake C, **radially over the B drum** | inner S3 (outer face of the B drum) / case | 0.300 … 0.336 | 0.43 | "Clutch B engages with brake C friction plates" [S1 p.75] |
| 9 | Centre support (C and D pistons, B feed) | fixed | 0.338 … 0.352 | 0.45 | D has an apply piston and a reaction piston [S2 sl.15] |
| 10 | Brake D | inner CR / case | 0.354 … 0.396 | 0.43 | shipped with the Ravigneaux set [S1 p.80] |
| 11 | Ravigneaux set (large sun front, small sun rear, ring over the rear half) | S3, S2, CR, R | 0.404 … 0.464 | 0.33 (ring rim) | see A3 |
| 12 | Output drum, output shaft, park gear + pawl, flange | R | 0.47 … 0.71 | 0.36 → 0.17 | |
| 13 | Mechatronic (valve body + TCU + solenoids) in the sump under the case | fixed | 0.18 … 0.52 | under the case | see A6 |

What is correct in the code today, and must be kept:
- **spline topology:** A outer = C1, inner = S2; B outer = S3, inner = C1; C inner = S3; D inner = CR; E outer = input, inner = CR.
- **Ravigneaux topology:** S3 at the front meshes the long pinions; S2 at the rear meshes the short pinions; the short pinions mesh the long pinions; the ring is over the rear part of the long pinions.

What is wrong is the **axial placement**:
- E sits behind the Ravigneaux;
- A and B are nested concentrically at the same x;
- P1 sits ahead of and outside the A drum.

Relative diameters (Dc = 0.30):
- converter torus OD ≈ 0.97 Dc;
- bell housing ≈ 1.3 Dc;
- A/E plates OD ≈ 0.57 Dc, ID ≈ 0.43 Dc;
- B plates OD ≈ 0.53 Dc, ID ≈ 0.40 Dc;
- C/D plates OD ≈ 0.85 Dc, ID ≈ 0.69 Dc;
- Ravigneaux ring pitch Ø ≈ 0.60 Dc;
- P1 ring pitch Ø ≈ 0.40 Dc (needs m1 ≈ 0.0017, see A2);
- input shaft Ø ≈ 0.07 Dc.

Camera keyframes (`TK`, `orb` centres in `cams`) must be re-targeted to the new x positions.

### A1. Torque converter [V S1 p.3–4; E for angles and counts, S8, S9]
ZF part list [S1 p.4]: space behind the lock-up clutch, lock-up piston, lined plate, torsional vibration damper, converter cover, turbine wheel, pump wheel (impeller), stator, stator freewheel.

**Torus (meridian section).**
- Use an elliptical meridian. The 6HP converter is a "flat" design.
- Centre (xc, rc) = (0.060, 0.100). Radial semi-axis ar = 0.046, axial semi-axis ax = 0.036 (ax/ar ≈ 0.78).
- Core ring: same ellipse shape, scaled 0.38 (arc ≈ 0.0175, axc ≈ 0.0137).
- Meridian angle ψ is measured from +x (rear) in the (x, r) plane: 0° rear-mid, 90° outer, 180° front-mid, 270° inner.
- Shell point: (xc + ax·cosψ, rc + ar·sinψ). Core point: the same with arc, axc.

**Sectors** (this is what the current model lacks):

| member | ψ range | position | count | blade angle β vs meridional plane, inlet → exit |
|---|---|---|---|---|
| Impeller (pump wheel), rear shell, welded to the cover | −65° … +85° | rear half, inner-rear to outer | **31** [S8] | ≈ 0° → −15° (near-radial flat blades, slight back-sweep at the exit) |
| Turbine, front shell, on the turbine hub (input shaft spline) | 95° … 240° | outer to inner-front | **29** [S8] | +35° → −55° (strongly cambered, turns the flow back) |
| Stator, on the freewheel, on the fixed stator support tube | 245° … 295° | inner sector, between turbine exit and impeller inlet | **15–17** [S9 range 9–23] | +100° → +25° (cast aerofoil) |

**Blade construction** (Three.js). A blade is a surface over u ∈ [0, 1] along the meridian camber line and v ∈ [0, 1] from core to shell:

```js
// meridian point on the camber line between core (v=0) and shell (v=1)
const P = (psi, v) => { const ax_ = axc + (ax - axc) * v, ar_ = arc + (ar - arc) * v; return [xc + ax_ * Math.cos(psi), rc + ar_ * Math.sin(psi)]; };
// blade wrap angle θ(u): integrate tan β along the meridian, divided by the local radius
function wrap(psi0, psi1, bIn, bOut, v, n = 24) {
  const th = [0]; let acc = 0;
  for (let i = 1; i <= n; i++) { const u0 = (i - 1) / n, u1 = i / n, p0 = P(psi0 + (psi1 - psi0) * u0, v), p1 = P(psi0 + (psi1 - psi0) * u1, v);
    const ds = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), r = (p0[1] + p1[1]) / 2, b = bIn + (bOut - bIn) * sm((u0 + u1) / 2);
    acc += Math.tan(b) * ds / r; th.push(acc); }
  return th;           // radians, add to the blade's base angle
}
// vertex (x, r cos θ, r sin θ); give each blade 1.2 mm thickness by offsetting ± along the surface normal (two skins + edge strips),
// so it reads as a sheet-steel vane, not a zero-thickness ribbon.
```

- Impeller and turbine blades: thin sheet (thickness about 0.004·Dc, exaggerated ×2), with 2 tabs per blade poking through slots in the shell (small boxes on the outside of the shell). Real pressed converters show these tab rows on the outside.
- Stator blades: thick aerofoil.
  - Camber line from β_in = 100° to β_out = 25°, chord ≈ 0.75 × the axial gap.
  - Thickness distribution NACA-like: t(u) = 0.12·chord·(2.97√u − 1.26u − 3.52u² + 2.84u³ − 1.02u⁴), rounded leading edge at the turbine-exit side.
  - Build: a 2D `Shape` (aerofoil section) on a cylinder unrolled at the mid radius, then `ExtrudeGeometry` radially from the stator hub ring (r ≈ rc − ar ≈ 0.054) to the stator shroud ring (r ≈ rc − arc ≈ 0.082). Bend each vertex onto its radius (x stays, θ = s/r).
- Core ring: half-core on the impeller blades and half-core on the turbine blades. Their split faces at ψ ≈ 90° and ψ ≈ 270° are 1 mm apart.

**Stator hub and freewheel.**
- Inner race splined to the fixed stator support tube (from the pump housing).
- Outer race = stator hub. Between them, 12–16 rollers (or sprags) with springs, in ramps.
- Show this as a ring of short cylinders between two rings at r ≈ 0.030–0.045.

**Lock-up clutch and damper** [S1 p.4].
- Piston: dished steel disc, x ≈ 0.010–0.016, r 0.030–0.140, with an outer lip.
- Lined plate: friction ring r 0.105–0.135, thickness 0.003, splined to the damper.
- Damper: **6–8 straight helical coil springs laid tangentially** in windows of two pressed retainer plates, at r ≈ 0.080. Spring OD 0.014, length 0.040, 6–8 coils. Build each with `TubeGeometry` along a helix curve.
- Damper hub is splined to the turbine hub.
- Apply stroke ≈ 1.5 mm, drawn as 3.5 mm.

**Cover.** Stamped steel. Front face with 6 welded drive lugs or studs at r ≈ 0.135, bolted to the flexplate. The rim is welded to the impeller shell at x ≈ xc.

**Oil flow (only in conversion phases).**
- Particles or streak ribbons spread over all 360°. N ≈ 24 streams at θ0 = k·2π/24.
- Each stream follows the torus mid-surface: meridian (ψ advancing at Ω_m) plus a tangential drift.
  - impeller sector: dθ/dt = 2π·E;
  - turbine sector: dθ/dt = 2π·T;
  - stator sector: dθ/dt ≈ 0.
  - So in absolute terms the streams wind helically around the core.
- Ω_m ∝ slip: Ω_m = 2π · 1.5 · (E − T) rev/s (picture clock).
- Draw with a flat ribbon (2 triangles wide) or `TubeGeometry` with radialSegments ≥ 8, radius ≤ 0.0015, and a soft gradient texture. No hexagonal chunks.

**Colours.**
- impeller orange-copper `#d9823e` (the input path);
- turbine steel blue `#4a86d0`;
- stator cast aluminium `#c7ccd2`, tinted red `#ff3a2a` when held;
- shells natural steel `#b9c0c7`;
- lined plate brown `#8a5a32`.

### A2. Front simple planetary P1 [V S3 for S1/R1, C for P1 and N]
- Z: S1 37, R1 71, P1 = (71 − 37)/2 = **17** (standard centres, no profile shift).
- 4 planets [S1 p.84 "four openings in the carrier"]. Assembly check: (37 + 71)/4 = 27, an integer [C].
- Module: P1 must fit inside the A drum (A plates ID ≈ 0.064), so use **m1 = 0.0017**: rS1 0.0315, rP1 0.0145, rR1 0.0604, rc1 0.0459. The Ravigneaux keeps m2 = 0.0021.
- Face width 0.022. Helix 20° [E]. Sun and planets take opposite hands; ring and planets take the same hand.
- S1: hollow, internally splined onto the **fixed sleeve from the pump housing** (red, held). Show the sleeve.
- R1: ring with a thin rim (OD = rR1 + 1.25·m1 + 0.006). It is welded to the front of the E drum, i.e. the input [S5].
- Carrier C1: two plates joined by 4 bridge legs that sit **between** the planets.
  - Legs: an extruded "kidney" section that fills the gap between neighbouring planets, out to the carrier outer radius.
  - Pins: Ø 0.6·rP1, through both plates, with visible ends.
  - Rear plate splined into the A drum, plus a snap ring.
  - Build the legs as a 2D shape (the planet circles subtracted from an annulus sector) with `ExtrudeGeometry` along x. **No `box()` blocks.**
- Planet: helical gear, central bore with needle rollers (a ring of 14 thin cylinders, visible on the end face), thrust washers Ø 1.1·rP1 at both ends.

### A3. Ravigneaux set [V S3 for S2/S3/R, C/E for pinions]
- Z: S2 small sun **31**, S3 large sun **38**, ring R2 **85**, 3 long pinions **23**, 3 short pinions **19** [E; consistent and assemblable].
- Assembly conditions: (38 + 85)/3 = 41 and (85 − 31)/3 = 18, both integers [C]. **3 pinion pairs** (4 would not assemble).
- Profile shift that makes all centre distances exact with m2 = 0.0021:
  - long pinion x_L = **+0.25**, all other gears x = 0;
  - S3–L: (38 + 23)/2 + 0.25 = 30.75 m;
  - R–L: (85 − 23)/2 − 0.25 = 30.75 m;
  - S2–SH: 25.0 m;
  - **L–SH: (23 + 19)/2 + 0.25 = 21.25 m.** The code uses 21 m, so the tips touch the roots.
  - Re-derive the short-pinion offset: dSh = acos((30.75² + 25² − 21.25²)/(2·30.75·25)) = **43.3° (đính chính: 42.0° sai số học)** (code: 42.7°).
  - Draw the long pinion with pitch radius 23·m/2, tip at rp + 1.25·m, root at rp − 1.0·m (shifted). Do **not** draw it at a "23.5-tooth" pitch radius with 23 teeth: the base pitch is then 2 % off.
- Axial layout (Ravigneaux local, x0 = 0.404):
  - S3: x0 … x0 + 0.022, front;
  - long pinion: x0 … x0 + 0.058, full width;
  - short pinion: x0 + 0.030 … x0 + 0.058, rear;
  - S2: x0 + 0.030 … x0 + 0.058, rear;
  - ring: x0 + 0.028 … x0 + 0.060, over the rear half.
  - The short pinion never reaches S3's plane: its inner edge (r ≈ 0.031) is inside S3's tip radius (0.042), so the axial gap is mandatory.
- Carrier CR:
  - front plate, splined to the brake-D hub;
  - rear plate, splined to the **intermediate shaft from clutch E** (coming from the front, through the sun shafts);
  - 3 bridge legs between the pinion pairs, at r ≈ 0.060–0.075, an extruded kidney section as in A2;
  - long and short pins.
- Suns:
  - S3 on a hollow shaft forward to the B drum / brake-C hub;
  - S2 on the innermost hollow "sun-gear shaft" forward to the A hub [S1 p.73];
  - the intermediate shaft runs inside S2's shaft.
- Ring: thin rim, welded or splined to the output drum, which wraps rearward to the output shaft.
- Colours (in the take): S2 gold `#f0c27a`, S3 light blue `#a9c4ef`, long pinions beige `#d8c9a8`, short pinions steel blue `#b8c8d8`, ring `#c8cdd2`. The power-path glow is applied on top.

### A4. Gear teeth (all gears)
Use an involute flank, not a trapezoid. Generator (external gear; for the ring, swap ra/rf and the sign of the thickness):

```js
function involuteGear(Z, m, x = 0, hole = 0, alpha = 20 * Math.PI / 180, nf = 7) {
  const rp = Z * m / 2, rb = rp * Math.cos(alpha), ra = rp + (1 + x) * m, rf = rp - (1.25 - x) * m;
  const inv = (a) => Math.tan(a) - a, s0 = Math.PI / (2 * Z) + 2 * x * Math.tan(alpha) / Z + inv(alpha);   // half tooth angle at rb
  const half = (r) => s0 - inv(Math.acos(Math.min(1, rb / Math.max(r, rb))));                                     // half tooth angle at radius r
  const sh = new THREE.Shape(), p = 2 * Math.PI / Z;
  for (let i = 0; i < Z; i++) {
    const c = i * p, pts = [];
    const r0 = Math.max(rf, rb);
    pts.push([rf, c - p / 2]);                                       // root land (arc, middle of the gap)
    pts.push([rf, c - half(r0) - 0.04 * p]);                         // fillet start
    for (let k = 0; k <= nf; k++) { const r = r0 + (ra - r0) * k / nf; pts.push([r, c - half(r)]); }   // left flank
    for (let k = nf; k >= 0; k--) { const r = r0 + (ra - r0) * k / nf; pts.push([r, c + half(r)]); }   // right flank
    pts.push([rf, c + half(r0) + 0.04 * p]);
    pts.forEach(([r, a], k) => { const X = r * Math.cos(a), Y = r * Math.sin(a); (i === 0 && k === 0) ? sh.moveTo(X, Y) : sh.lineTo(X, Y); });
  }
  sh.closePath(); if (hole) { const h = new THREE.Path(); h.absarc(0, 0, hole, 0, 2 * Math.PI, true); sh.holes.push(h); } return sh;
}
```

- Helical twist: keep the vertex-twist approach (`helical()`), with `steps` ≥ 6 for a 20 mm face. **The twist pivot must be one common plane per gear set (see B4).**
- Add a 0.3·m chamfer ring on each end face (a narrow `LatheGeometry` bevel) so edges catch light.

### A5. Multi-plate clutches A, B, E and brakes C, D [V S1 p.16, 70–80, S2 sl.12–15; plate counts V S6, ± per variant]

| element | frictions | steels (+ pressure plate + waved plate) | friction plates spline to (internal teeth) | steel plates spline to (external lugs) | piston location |
|---|---|---|---|---|---|
| A | **5** | 6 + 1 + 1 | A hub → sun-gear shaft → S2 | A drum = C1 (turret) | in the A drum (rotating, C1), front, fed through the pump hub; return: Belleville spring + oil-dam (balance) plate [S5] |
| E | **7** | 6–7 + 1 + 1 | E hub → intermediate shaft → CR | E drum = input shaft (welded to R1) | in the E drum (rotating, input); coil-spring retainer [S5] |
| B | **5** | 5 + 1 + 1 | inner disc carrier on the A drum (C1) | B drum → S3 | in the B drum (rotating, S3), fed from the centre support |
| C | **5** | 5 + 1 + 1 | outer face of the B drum (S3) | case (centre support) | fixed, in the centre support |
| D | **5–6** | 7 + 1 + 1 | Ravigneaux carrier front hub (CR) | case | fixed, centre support; apply + reaction piston [S2 sl.15] |

Construction to draw:
- Friction plate: steel core (ID internal spline, 40–60 small teeth) with paper lining on both faces.
  - Lining: radial grooves (30–36) or a waffle pattern, brown `#8a5a32`.
  - Thickness 2.0 mm (drawn 2.4).
- Steel plate: plain ground steel `#c8ced4`, 1.8 mm, with 12–20 external lugs that sit in the drum's slots.
- Pressure plate (thick) at the snap-ring end, plus a snap ring (thin torus segment with a gap).
- Waved plate at the piston end (a slightly sinusoidal steel ring: vertex displacement 0.3 mm × sin(6θ)).
- Drum: a cylinder with **axial slots or a pressed spline**.
  - The Sonnax photos show long rectangular windows; ~24 slots.
  - Build as a lathe tube with boolean-free "slats": N thin extruded arcs separated by gaps.
- Hub: cylinder with an external spline (extruded gear-like shape with 40–60 shallow teeth).
- Piston: L-section ring with two lip seals (small torus rings, dark rubber `#1d2024`) on the inner and outer diameters.
- Return springs: a ring of 16–24 small coil springs, or one Belleville washer (dished cone, `LatheGeometry`).
- Release clearance: ≈ 0.25 mm per face (real). Drawn exaggerated as ~1 mm per gap; travel shown ≤ 4 mm.
- Apply motion: the piston moves first and takes up the clearance; then the pack compresses against the pressure plate and snap ring.
- Released: frictions turn with their hub, steels with their drum, and visible relative slip goes **at the slip speed in the table in B2**.

### A6. Valve body / mechatronic [V S1, S2 sl.15, 23–24]
- One "mechatronic" unit bolted under the case in the sump. Layers, top to bottom:
  - upper (channel) body: an aluminium casting whose top face carries the **worm-track channel maze**;
  - steel separator plate with orifices;
  - lower valve body with spool-valve bores running **parallel to the plate** (along x and z), closed by end plugs and retaining clips on the side faces;
  - the TCU: flat aluminium box with sealed electronics and a lead frame, on the solenoid side.
- 6 pressure regulators (EDS, 1 per element plus the TCC) and 1 shift solenoid (MV) on Gen 1 [S2 sl.23–24].
  - They **lie horizontally**, plugged into bores in the valve-body side face.
  - Coloured plastic connectors: Gen 1 M-shift "1 black, 3 blue, 3 yellow".
  - The cylindrical body (Ø 0.08 Dc, length 0.17 Dc) sits outboard and plugs into the lead frame.
- Channels: build as extruded `Shape` paths (rounded rectangles following a deterministic maze) **recessed** into the top face. Oil glow runs along them.
- Oil pan: pressed steel or plastic, with a large flat filter (felt) and a suction neck.

### A7. Case, output, park
- Case:
  - cast aluminium, one piece from the bell housing to the rear;
  - bell housing Ø ≈ 1.3 Dc, tapering in a smooth cone to the main barrel Ø Dc;
  - main barrel slightly polygonal (8–12 shallow facets) with **longitudinal ribs**;
  - mounting bosses, then a rear neck Ø ≈ 0.45 Dc.
  - Keep it translucent, but make the ribs axial (the current ribs are circumferential discs).
- Park:
  - park gear: 18–20 coarse teeth on the output drum;
  - pawl: a pivoted lever with a tooth, a pivot pin and a cone actuator rod. **Not a box.**
- Output: shaft with a splined flange; 4-bolt companion flange or flex-disc.

---

## (B) Kinematics

### B1. Equations [C, checked numerically against at-time.js `solveGear`]
- Front set, S1 held: ω_C1 = ω_R1 · Z_R1/(Z_R1 + Z_S1) = 71/108 = **0.6574** × input.
- Ravigneaux:
  - (ω_S2 − ω_CR) = +(Z_R/Z_S2)(ω_R − ω_CR), via short + long pinion;
  - (ω_S3 − ω_CR) = −(Z_R/Z_S3)(ω_R − ω_CR).
- Pinion spin relative to their carrier:
  - ω_P1 − ω_C1 = −(Z_S1/Z_P1)(ω_S1 − ω_C1)
  - ω_L − ω_CR = −(Z_S3/Z_L)(ω_S3 − ω_CR) = +(Z_R/Z_L)(ω_R − ω_CR)
  - ω_SH − ω_CR = −(Z_L/Z_SH)(ω_L − ω_CR) = −(Z_S2/Z_SH)(ω_S2 − ω_CR)

### B2. Member speeds per gear (input = turbine = R1 = 1; absolute unless marked "rel")

| gear | closed | C1 | S1 | S2 small | S3 large | CR | R2 out | ratio | P1 abs | P1 rel | L abs | L rel | SH abs | SH rel |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | A D | 0.657 | 0 | 0.657 | −0.536 | 0 | 0.240 | **4.171** | 2.088 | 1.431 | 0.886 | 0.886 | −1.073 | −1.073 |
| 2 | A C | 0.657 | 0 | 0.657 | 0 | 0.295 | 0.427 | **2.340** | 2.088 | 1.431 | 0.783 | 0.488 | −0.295 | −0.591 |
| 3 | A B | 0.657 | 0 | 0.657 | 0.657 | 0.657 | 0.657 | **1.521** | 2.088 | 1.431 | 0.657 | 0 | 0.657 | 0 |
| 4 | A E | 0.657 | 0 | 0.657 | 1.279 | 1 | 0.875 | **1.143** | 2.088 | 1.431 | 0.538 | −0.462 | 1.559 | 0.559 |
| 5 | B E | 0.657 | 0 | 1.420 | 0.657 | 1 | 1.153 | **0.867** | 2.088 | 1.431 | 1.566 | 0.566 | 0.315 | −0.685 |
| 6 | C E | 0.657 | 0 | 2.226 | 0 | 1 | 1.447 | **0.691** | 2.088 | 1.431 | 2.652 | 1.652 | −1.000 | −2.000 |
| R | B D | 0.657 | 0 | −0.806 | 0.657 | 0 | −0.294 | **−3.403** | 2.088 | 1.431 | −1.086 | −1.086 | 1.315 | 1.315 |

- All ratios match research.md and [S4].
- The code's `solveGear` gives exactly these values. **The speed kinematics in at-time.js are correct.** The checked absolute pinion rates from `gearAngles` match these formulas (mesh.cjs).
- In 3rd gear the whole Ravigneaux turns as one block (no pinion spin). Showing this is a good teaching beat.

Slip across each element, for showing open packs (positive = inner faster):

| gear | A (S2 − C1) | B (S3 − C1) | C (S3) | D (CR) | E (CR − 1) |
|---|---|---|---|---|---|
| 1 | 0 | −1.194 | −0.536 | 0 | −1.000 |
| 2 | 0 | −0.657 | 0 | 0.295 | −0.705 |
| 3 | 0 | 0 | 0.657 | 0.657 | −0.343 |
| 4 | 0 | 0.622 | 1.279 | 1.000 | 0 |
| 5 | 0.763 | 0 | 0.657 | 1.000 | 0 |
| 6 | 1.568 | −0.657 | 0 | 1.000 | 0 |
| R | −1.463 | 0 | 0.657 | 0 | −1.000 |

### B3. Mesh phase (paste-ready)
Convention: a gear with Z teeth at angle α has tooth 0 centred at θ = α. The phase at direction φ is f = frac((φ − α)·Z/2π), where 0 is a tooth centre.

```js
// External mesh: gear A (angle aA, ZA) drives gear B (ZB); phi = direction from A's centre to B's centre.
// Teeth interleave when fA(phi) + fB(phi+π) ≡ ½.
const extMesh = (aA, ZA, ZB, phi) => phi + Math.PI - Math.PI / ZB + (ZA / ZB) * (phi - aA);          // returns aB (mod 2π/ZB)
// Internal mesh: ring R (ZR) on the axis, pinion P (ZP) whose centre is at direction phi. Interleave: fR(phi) − fP(phi) ≡ ½.
const ringFromPinion = (aP, ZP, ZR, phi) => phi - (ZP / ZR) * (phi - aP) - Math.PI / ZR;              // aR (mod 2π/ZR)
const pinionFromRing = (aR, ZR, ZP, phi) => phi - (ZR / ZP) * (phi - aR) + Math.PI / ZP;              // aP (mod 2π/ZP)
// Snap a mesh-derived angle to the integrated angle (keeps continuity, < ½ pitch correction):
const snap = (geo, integ, Zn) => { const p = 2 * Math.PI / Zn; let d = (geo - integ) / p; d -= Math.round(d); return integ + d * p; };

// Front set (S1 fixed, aS1 = 0): planets k = 0..3
//   phiK = aC1 + k·π/2;  aP1[k] = extMesh(0, 37, 17, phiK);  aR1 = snap(ringFromPinion(aP1[0], 17, 71, aC1), angInput, 71)
// Ravigneaux (S3 integrated): k = 0..2, phiK = aCR + k·2π/3
//   aL[k]  = extMesh(aS3, 38, 23, phiK)
//   cL = rcL·(cos phiK, sin phiK), cS = rcSh·(cos(phiK+dSh), sin(phiK+dSh)), dK = atan2(cS − cL)
//   aSH[k] = extMesh(aL[k], 23, 19, dK)
//   aR  = snap(ringFromPinion(aL[0], 23, 85, aCR), angR, 85)
//   aS2 = snap(extMesh(aSH[0], 19, 31, aCR + dSh + Math.PI), angS2, 31)
// Differentiating any line reproduces the Willis rates in B1, so speed and phase can never disagree.
```

- These are exactly the code's `gearAngles` formulas, rewritten.
- Checked at t = 41, 42.3, 53.5, 58.5, 64, 70 and 75 s: the error at the reference plane is 0.000 pitch for all 3 × 4 Ravigneaux meshes and 4 × 2 front-set meshes.
- **The only phase defect is the helix pivot (B4).**

### B4. Helix pivot: required fix (cause of the clash)
`helical(g, x0, w, rp, hand)` twists each gear about **its own mid-plane** xm = x0 + w/2, while the phase is solved assuming one common plane.

In the Ravigneaux the gears have different mid-planes (S3 0.441, long pinion 0.458, short pinion / S2 / ring 0.472). Measured at each mesh's actual mid-plane, the code produces these errors:

| mesh | error (fraction of a pitch) | result |
|---|---|---|
| long pinion – ring | **0.244** | teeth interpenetrate (flank clearance ≈ 0.10 pitch) |
| long pinion – short pinion | **0.244** | interpenetrate |
| S3 – long pinion | 0.082 | almost touching |
| front set | 0 | equal mid-planes |

Fix: give every gear in a set the **same pivot plane** xref. Phases are solved there, and helical gears with matching leads stay in mesh along the whole face.

```js
// at-models.js
function helical(g, x0, w, rp, hand, xref = x0 + w / 2) {   // pass xref = set centre: PS1 → GB.ps1.x + GB.ps1.w/2 ; Ravigneaux → one constant, e.g. 0.458
  if (!hand) return g; const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const a = hand * (p.getX(i) - xref) * HELIX / rp, y = p.getY(i), z = p.getZ(i), c = Math.cos(a), s = Math.sin(a); p.setY(i, y * c - z * s); p.setZ(i, y * s + z * c); }
  p.needsUpdate = true; g.computeVertexNormals(); return g;
}
```

- Use one `xref` for every Ravigneaux gear (S3, S2, R, L, SH) and one for every P1 gear.
- Hands stay as they are: external pairs opposite, internal pairs the same (S3 +, L −, SH +, S2 −, R −; S1 +, P1 −, R1 −).
- Regression test: run `mesh.cjs` with the twist evaluated at each gear's actual face mid-plane. Every error must be 0.

### B5. Converter kinematics (picture clock, rev/s)
Let E = impeller (engine), T = turbine, ν = T/E.

- **Stall** (car held by the brake, scene 4 start): T = 0, E > 0. Stator held (ST = 0, shown red). Torque ratio μ ≈ 2.0 (display "≈ 2×").
- **Conversion** (0 < ν < 0.85): ST = 0 (freewheel locked, held), μ = 2.0 − 1.0·ν/0.85.
- **Coupling** (ν ≥ 0.85) [S1 p.3, "about 85 %"]: the freewheel overruns.
  - ST = T · sm((ν − 0.85)/0.08). The stator turns forward and is no longer held, so drop the red tint.
  - μ = 1.
- **Lock-up:** T → E over the apply time; the lined plate stops slipping; the oil flow fades with slip.
- Turbine stall must be visible: at least 1.0 s with T exactly 0 while E turns.

Today's code at 13–15.6 s has T = 0 and E = 0.3, with the stator held until 21.6 s (ν = 0.9), and it is fine.

**The take (45–61 s) has ν = 845/1000 = 0.845 with ST = 0.** That is right at the coupling point, so "held" is debatable. Either show ν ≈ 0.6 (engine 1,400 rpm in a creep, still converting) or let the stator freewheel. See C14.

---

## (C) Deviations

Severity: **MUST** = factually wrong, crude, or visibly broken; **SHOULD** = polish that brings it to reference level.

### Gear trains
**C1 · MUST · Ravigneaux teeth intersect (helix pivot).**
- Location: `at-models.js` `helical()` (≈ line 22); the Ravigneaux G3 calls (≈ lines 316–330); `at-time.js` `gearAngles`.
- Wrong: each gear twists about its own mid-plane. Long-pinion/ring and long-pinion/short-pinion meshes are 0.244 pitch out of phase across the face, so the teeth interpenetrate in every Ravigneaux shot (scene 9 39.5–45 s, take 57–60 s, scene 11).
- Becomes: a common `xref` per gear set (B4).

**C2 · MUST · Tooth form is a 7-point trapezoid.**
- Location: `gearShape()` and `ringShape()` (≈ lines 27–52).
- Wrong: straight flanks, no involute, no root fillet, sharp corners. In close-ups (`c_rav.png`, `z1.png`) the gears read as cut-out stars.
- Becomes: the involute generator in A4, nf ≥ 7 points per flank, 20° pressure angle, end-face chamfer, helix steps ≥ 6.

**C3 · MUST · Long-pinion geometry fudge.**
- Location: `GB.rav` (`rL: 23.5*m/2`, triangle side `21*m`) in `at-time.js`.
- Wrong: 23 teeth drawn on a 23.5-tooth pitch circle, so the base pitch is 2 % off the mating gears. The L–SH centre distance (21 m) is smaller than the drawn radii sum (21.25 m), so tips meet roots.
- Becomes: rp = 23·m/2 with profile shift x_L = +0.25; L–SH centre 21.25 m; dSh = 43.3° (đính chính: 42.0° sai số học) (A3).

**C4 · MUST · Carriers are discs plus rectangular blocks.**
- Location: PS1 carrier `box(w, 0.012, 0.014)` × 4 (≈ line 283); Ravigneaux `box(0.06, 0.012, 0.012)` × 3 (≈ line 322).
- Wrong: floating bars that do not follow the space between pinions. In the take (56–60 s, `m_4.png`) the red carrier reads as slabs and sticks.
- Becomes: extruded bridge legs (annulus sector minus the pinion clearance circles), pins with visible ends, needle-bearing rings, thrust washers (A2, A3).

**C5 · MUST · Front planetary module and placement.**
- Location: `Z`, `GB.ps1` (m = 0.0021, x = 0.205), `buildGearbox` PS1 block.
- Wrong: P1 sits on its own ahead of the clutch packs, and its R1 (Ø 0.149) is larger than the A drum. In the real 6HP the planet set lives **inside the A drum**, and R1 is welded to the E drum [S1 p.72, S5]. S1 floats with no visible fixed support.
- Becomes: m1 = 0.0017, P1 inside the A drum at x 0.186–0.208, and S1 splined to a red, held sleeve from the pump housing.

### Clutches and layout
**C6 · MUST · Axial order of the shift elements is wrong.**
- Location: `GB.clA` / `GB.clB` (both 0.250–0.296, concentric), `GB.clE` (0.505–0.550, behind the Ravigneaux, `drumIn 0.011` on the input shaft running to 0.556); `pack()` calls (≈ lines 300–305).
- Wrong:
  - E is behind the gearset, with the input shaft passing through both suns to reach it.
  - A and B are nested at one x.
  - Scene 11 (61–77.5 s) teaches this wrong layout: the E leader goes into the green output drum.
- Becomes the A0 order:
  - pump → turret (P1 inside the A drum → A pack → E pack) → B with brake C radially outside → centre support → D → Ravigneaux → output;
  - the intermediate shaft runs from the E hub back to the CR rear plate;
  - the sun-gear shaft runs from the A hub to S2;
  - S3's hollow shaft runs to the B drum.
  - Re-target `TK` and `orb` centres, and the scene-11 leader anchors in `index.html`.

**C7 · MUST · Plate counts.**
- Location: `pack(..., nf)` calls: A 4, B 4, C 3, D 3, E 4 frictions.
- Becomes: A 5, B 5, C 5, D 5–6, E 7 frictions; steels per the A5 table; plus a pressure plate, a waved plate and a snap ring per pack.

**C8 · MUST · Pack construction is primitive.**
- Location: `pack()` (≈ lines 285–298).
- Wrong:
  - the drum is a smooth closed tube (no slots or splines);
  - the hub is a black tube with no spline;
  - the piston is a flat rectangle-section ring with no seals;
  - there are **no return springs**, no balance dam, no snap ring, no backing plate.
  - The 36-tooth internal spline on the frictions is only 3.5 mm deep and invisible.
  - Frictions and steels look nearly alike in cyan (`c_clA.png`, 36 s).
- Becomes A5:
  - slotted drum, splined hub, L-section piston with lip seals;
  - a coil-spring ring or Belleville spring;
  - brown lined frictions against bright steels, keeping the cyan glow as emissive only.
  - Piston motion: take up clearance first, then clamp.

**C9 · SHOULD · Released-pack slip is not readable.**
- Location: `index.html` pack loop.
- In scene 8, show friction plates at hub speed and steels at drum speed, with a visible relative scroll (a radial mark on one steel and one friction), using the B2 slip values in scene 11.

### Torque converter
**C10 · MUST · Stator sits below the flow path and is invisible.**
- Location: `at-models.js` stator block (`sr0 = 0.034`, `sr1 = rc − a + 0.004 = 0.059`, ≈ lines 204–214).
- Wrong: the torus passage spans r 0.055–0.145, so the stator blades are almost entirely inside the bore. In scene 5 (18–23 s, `c_conv22.png`) the "stato" leader points at a void behind the shaft, and the held → freewheel beat is not visible.
- Becomes: stator blades filling the inner sector ψ 245°–295° between turbine exit and impeller inlet, r ≈ 0.054–0.082, with hub ring, shroud ring and freewheel rollers below (A1).

**C11 · MUST · Blade meridian sectors and shapes.**
- Location: `bladeGeo` calls (≈ lines 186–190).
- Wrong:
  - the turbine spans ψ 97°–263° and the impeller −83°–83°, leaving no stator gap;
  - the turbine twist `−0.32·4(u−½)² + 0.16` is a **symmetric bow**: no inlet/exit angle, so it does not turn the flow;
  - blades have zero thickness and no tabs;
  - the stator twist `0.32(u−½) + 0.25(u−½)²` is a ribbon, not an aerofoil.
- Becomes: the ψ ranges and β laws in A1, the wrap-angle integration snippet, thickness, tabs, and aerofoil stator blades.

**C12 · MUST · Blades are not clipped by the cut-away.**
- Location: `gm('conv','blade',…, false, …)` (clip = false) for impeller and turbine blades, core rings, stator, damper springs and flow tubes.
- Wrong: the shells are clipped but the blades are not. At 13–28 s (`c_conv16.png`) orange impeller blades stick out through the removed wedge like petals outside the shell, and turbine blades hang in mid-air.
- Becomes: every converter mesh uses `clip = true`, or a deliberate exploded view where the shell is removed over the same wedge as its blades.

**C13 · MUST · Oil-flow streams are crude and bunched.**
- Location: converter flow loop (`th0 = 0.2 + k*0.2`, `TubeGeometry(…, 0.0035, 6 …)`, ≈ lines 228–236).
- Wrong: all 7 loops lie in one 70° sector (θ 0.2–1.4 rad). They are pure meridional circles (no tangential component) drawn as hexagonal tubes with 4 dash blocks, so they read as yellow hex nuts floating in the converter (13–28 s, 45–51 s).
- Becomes: 24 streams over 360°, each a helical path around the core with sector-dependent drift (A1, B5); thin ribbons; speed proportional to slip; fade-out with lock-up.

**C14 · SHOULD · Stator state in the take.**
- Location: `state()` take branch (`ST = 0` with ν = 0.845).
- At the coupling point the stator should start to freewheel. Pick engine ≈ 1,400 rpm with turbine 845 rpm (ν ≈ 0.6, stator held and red), or let it freewheel. The current story says "Dầu quay tua-bin" and never says whether the stator is held.

**C15 · MUST · Damper springs are donuts.**
- Location: lock-up block, `TorusGeometry(0.012, 0.0022, …)` × 8 scaled (≈ line 222).
- Becomes: 6–8 helical coil springs (`TubeGeometry` on a helix: 7 coils, wire Ø 0.0025, coil Ø 0.014, length 0.040) laid tangentially at r 0.080 in windows of two retainer plates, plus the lined plate as a separate part (A1).

**C16 · SHOULD · Torus proportions.**
- Location: `xc, rc, a, ac = 0.06, 0.10, 0.045, 0.017`.
- A circular meridian makes a fat doughnut. The 6HP converter is a flattened ellipse (ax/ar ≈ 0.78).
- Blade counts: 26/28/13 are acceptable, but 31/29/15–17 is closer to the reference [S8, S9].

**C17 · SHOULD · Lock-up piston and lined plate.**
- The piston is a flat 4 mm plate with a friction ring glued to it.
- Show the piston (dished, with an outer lip), a separate lined plate splined to the damper, and the "space behind the lock-up clutch" oil gap that empties on apply [S1 p.4].

### Motion and speed
**C18 · MUST · The "real speed" take cannot show meshing.**
- Location: `at-time.js` `rho()`, `EREAL`/`TREAL`, `BLUR` swap in `index.html`.
- Wrong:
  - At 30 fps the turbine (14.1 rev/s, 28 blades) advances 13 blades per frame.
  - P1 planets spin at 29.4 rev/s absolute (353° per frame), so they look frozen or backwards.
  - The `BLUR` logic swaps all teeth for translucent cylinders, so at 50–60 s (`m_3.png`, `m_4.png`) the gears are smooth orange drums and the impeller is a striped disc.
  - The brief is to "match real specs", but nothing in this 16 s meshes visibly.
- Becomes: run the take at ≤ 1/8 real speed with the "chậm lại" pill, so pinion teeth move ≤ 0.3 pitch per frame. Show real speed only as a number ("845 vòng/phút"), or keep real speed only on the converter beat with true multi-sample motion blur (4–8 sub-frame renders accumulated), never proxy cylinders.

**C19 · SHOULD · Scene 8 hub catch-up.**
- The S2 hub accelerates to drum speed over 1.1 s while the piston has already clamped (`piston8` ends at 36.2, `sync8` 36.2–37.3).
- Real order: the piston takes up clearance (no torque), the pack starts slipping under pressure, and the hub follows during the slip phase. Start the sync when the pack first touches (ap ≈ 0.6), not after full clamp.

### Valve body, case, output
**C20 · MUST · Valve body is three boxes, random bars and upright cans.**
- Location: valve block (≈ lines 368–395); frame 81 s (`c_valve.png`).
- Wrong:
  - the channels are 14 random-length boxes (`prng(9)`);
  - the 9 "spool plugs" are disconnected cylinders on one face;
  - the 6 solenoids stand like cans on top;
  - there is no separator plate, TCU, lead frame or connectors.
- Becomes the A6 mechatronic stack:
  - maze channels recessed in the upper body;
  - steel separator plate;
  - lower body with lengthwise spool bores, end plugs and clips;
  - 6 EDS + 1 MV lying horizontally plugged into the side face, coloured connectors, TCU plate.
  - Oil runs along the channels to a bore, then up a case passage to the clutch.

**C21 · SHOULD · Case.**
- Location: housing lathe plus 4 circumferential rib discs.
- Becomes: bell cone to barrel, longitudinal ribs, polygonal facets, bosses, sump flange (A7).

**C22 · SHOULD · Park pawl and output.**
- The pawl is `box(0.012, 0.01, 0.04)`.
- Make it a pivoting lever with a tooth, a pin and an actuator cone. Make the output flange 4-bolt or a flex-disc.

**C23 · SHOULD · Pump.**
- Crescent geometry is roughly right (11/13, eccentric, PO = E·11/13 correct).
- Add suction and pressure kidney ports on the housing face, and drive tangs on the converter hub engaging the inner gear [S1 p.69].

### What is already right (keep)
- Shift table, all ratios, and the Willis solution (`solveGear`).
- Every pinion and member speed and direction (B2, verified at 21 sample times).
- Mesh-phase algebra at the reference plane (0.000 error).
- Clutch spline topology (which member each plate set turns with).
- Ravigneaux topology (S3 front with long pinions, S2 rear with short pinions, ring over the long pinions).
- Converter stall → coupling → lock-up sequence in scenes 4–6.
- Crescent pump speed ratio.
- Helix hands.
