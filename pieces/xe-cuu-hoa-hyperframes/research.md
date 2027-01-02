# Research: Có gì trong xe cứu hoả

[V] = seen in a source, [C] = own calculation, [E] = estimate or assumption ("minh hoạ" in the film).

## Sources
- **S1** Vietnamese operating manual of a 4,000 l / 400 l tank truck (crew cab, rear pump), full text read: https://docs.google.com/document/d/1w2SAQ3bapVrGrLaDYwuKDBqtBzUTavun
- **S2** TCVN 13316-2:2022, fire trucks with tank, full text read: https://static.luatvietnam.vn/xem-noi-dung-file-tieu-chuan-tcvn-13316-22022-phong-chay-chua-chay-xe-o-to-chua-chay-phan-2-xe-chua-chay-co-xi-tec-379173-d3/uploaded/vietlawfile/2024/12/tcvn_13316_2_2022_121224134414.pdf.aspx
- **S3** FPN 10-3000 pump data (search extract, sheet itself not opened): https://www.ziegler.de (FPN 10-3000)
- **S4** truck with 4,300 l water, 200 + 500 l foam, 60 l/s at 10 bar (search extract): https://www.isuzuvehicles.com/product/isuzu-5000l-cafs-fire-truck/
- **S5** nozzle reaction formulas and limit for one person (search extract): https://tft.com/understanding-your-nozzle-reaction/ and https://www.fs.usda.gov/t-d/pubs/pdf/02511318.pdf
- **S6** tank baffles (search extract): https://patents.google.com/patent/US5960981
- **S7** foam, class B (search extract): https://www.fireengineering.com/firefighting/fighting-flammable-liquid-fires-a-primer-part-3/ ; gasoline floats and spreads: https://www.tdi.texas.gov/pubs/videoresource/t5gasolinesafety.pdf
- **S8** drafting, primer, strainer (search extract): https://www.fireengineering.com/firefighting/fire-service-drafting-operations/ , https://www.firehouse.com/apparatus/article/10505790/fire-pump-priming-basics-part-1
- **S9** fog: small drops take up heat fast: https://en.wikipedia.org/wiki/Fog_nozzle ; spray cuts radiant heat: https://nfcc.org.uk/wp-content/uploads/2023/10/Publication-2_2001-An-Experimental-Investigation-of-Thermal-Absorption-by-Water-Sprays.pdf
- **S10** road law 36/2024/QH15, Article 27: https://luatvietnam.vn/tin-van-ban-moi/quy-dinh-ve-thu-tu-xe-uu-tien-tu-ngay-01-01-2025-186-99765-article.html ; red lamp for fire trucks (law-firm table): https://luatminhkhue.vn/thu-tu-xe-duoc-quyen-uu-tien-khi-tham-gia-giao-thong.aspx
- **S11** backward-curved vane: https://www.ksb.com/en-global/centrifugal-pump-lexicon/article/vane-1118440
- **S12** car weights: https://bonbanh.com/so-sanh-xe-hyundai-accent-1.4-at-2021-12618,toyota-vios-g-1.5-cvt-2021-12827

## Truck
- [V S1] crew cab, 4 doors, 6 seats; 4x2; wheelbase 4,125 mm; 7,649 x 2,480 x 3,311 mm; tyres 295/80 R22.5; 13.2 t; 6-cylinder in-line diesel; roller shutters of light alloy on both sides; roof monitor on the tank roof; two red turning beacons on the cab roof.
- [E] film truck, 5,000 l: 8.0 x 2.5 x 3.3 m, wheelbase 4.4 m. No exact model; "minh hoạ".
- [V S4] tanks near 5,000 l with a separate foam tank of a few hundred litres exist. [E] film: 5,000 l water, 500 l foam.

## Tank
- [V S1] 400 l foam tank sits inside the water tank; baffles and anti-vortex plate; 125 mm butterfly valve between tank and pump.
- [V S2, 4.4.3.1.3] above 3 m3 the tank must have baffles **across and along**, with no cell above 2 m3. Film: 2 across + 1 along, 6 cells of about 0.83 m3 [C].
- [V S6] cells stay connected through holes; baffles limit surge.
- [C] 5,000 l / 3,000 l/min = 1 min 40 s. 5,000 l of water = 5.0 t.
- [V S12] small sedans weigh about 1.1 t: 5 t is 4 to 5 of them; a 1.6 t family SUV: 3.

## Pump drive
- [V S1] engine -> gearbox power take-off -> cardan shaft -> step-up gear -> single-stage centrifugal pump at the **rear**. Pump flow 2,800 l/min at 10 bar with 3 m suction. Ratio of the take-off 1.18.
- [V S1] order: gear in neutral, hand brake, clutch down, **pump switch on**, clutch up slowly. So the switch is real, but it is not the only step.
- [V S3] class 10-3000, one stage: 3,800 l/min at 10 bar at most, 4,450 rpm at most, 125 kW; driven by a cardan shaft from the take-off; supplied for either direction of turning.
- [E] film: engine 1,500, cardan 1,770, impeller about 3,000 rpm. Turning sense in the film: fixed once in `ch-time.js`; either sense is made, so none is wrong as long as vanes trail and the volute opens in the direction of turning.
- [V S11] backward-curved: vane tips point away from the turning direction. Water enters at the eye, leaves at the rim. [C] tip speed for 10 bar about 45-50 m/s, impeller 0.30 m at 3,000 rpm = 47 m/s.

## Hose and nozzle
- [V S1, S2] outlets with valves, 80 mm or 65 mm; hose rolls of 50 and 65 mm, 20 m; nozzle A bore 16-19 mm, B 13-16 mm; hand reel 32 mm, 40 m; monitor up to 2,400 l/min, about 62 m reach.
- [C] reaction F = rho Q sqrt(2p/rho). 19 mm bore at 7 bar: Q = 10.6 l/s, F = 400 N (about 40 kg force). 13 mm at 5 bar: 130 N.
- [V S5] about 70 lb (310 N) or less is normally manageable for one person. So two people on a large line is usual, not an absolute rule.
- Hose is laid out flat **before** water is let in. Water is never sent into a rolled hose [V S1: lay out, engage pump, then open the valve slowly].
- [V S9] fog: more surface, quicker heat uptake; cuts radiant heat, does not stop all of it.

## Foam
- [V S1] proportioner set to 3 % or 6 %; 90 l/min concentrate makes 3,000 l/min solution.
- [V S7] gasoline floats on water and spreads; foam shuts out air, holds back vapour and cools. Air is mixed in at the nozzle [known practice].
- [C] 500 l at 3 % lasts 16,700 l of water.

## Refill
- [V S1] hydrant: flush it, join the hose to the pump inlet or the tank inlet, open slowly. Pond: suction hose on the pump inlet, **priming pump** first takes the air out (5 s at 3 m, 21 s at 7.5 m), strainer more than 20 cm below the surface, not in mud.
- [V S2] suction hose at least 8 m with strainer; maximum suction depth at least 7 m; primer vacuum at least 85 kPa.
- A centrifugal pump cannot prime itself. The narration leaves this out; no wrong word results.

## Lockers
- [V S2, table 5] on a tank truck: breathing sets (one per person), axe, 2 portable lamps, spreader/cutter tool set, ladders 3 m and 6 m, hydrant key, branch pieces. [E] power saw: common, not on that list.

## Law
- [V S10] on hearing or seeing the signal, road users must slow down, keep to the right edge or stop to give way. Fire trucks rank first. Lamp: red (S1 and S10). The decree text itself (151/2024, changed by 236/2026) could not be opened.

## Assumed in the picture
Engine rpm, exact pipe runs, shape of the step-up gear, locker order, size of the demo fires, number of hose lines at the same time.

## Version 2: the tour
The facts below were first read as text only; the next section lists the photos and drawings viewed afterwards. [E] = assumption of this film.
- Roof monitor, 2,400 l/min class: throw at least 60 m, elevation -15/+75 degrees, 360 degrees, hand operated: https://karba.com.tr/en/firefighting-water-monitors.html ; 800-2,400 l/min, 50/55 m standard, 60/65 m optional, -50/+75 degrees: https://www.magirusgroup.com/de/fileadmin/resources/Sonstige_PDF/IM2_MVN_Monitor.pdf ; S1: about 62 m. In the film: 60.5 m to the house; the jet is a plain ballistic arc without air drag, so its speed (about 26 m/s) is lower than at a real nozzle [E].
- Ladder: 75 degrees, foot a quarter of the working height from the wall: https://sbcc.wa.gov/sites/default/files/2025-08/Fire%20Ladder%20Placement.pdf , https://www.seattle.gov/Documents/Departments/fireJobs/BSM_Chp5_BasicLadders.pdf ; extension ladder of parallel sliding sections: draft standard https://bocongan.gov.vn/media/bca-media/library-20260129152116-a5fa9b05-fee8-47df-af9a-d19655a1e1c9-0-du-thao-tc-thang-cc.pdf ; 3 m and 6 m ladders on a tank truck: S2, table 5. Closed length 3.9 m, drawn out 5.9 m, 14 rungs at 280 mm [E].
- Reel: small hose stays wound up ready for use, water enters through a swivel joint at the hub: https://firesafetyusa.com/products/fire-engine-booster-hose , https://www.thebigredguide.com/datasheets/hannay-reels-sf/co-1425-ga/fire.pdf ; S1: hand reel 32 mm, 40 m. Drum sizes and its place above the rear axle [E].
- Turntable ladder class 23/12 means 23 m rescue height at 12 m outreach (EN 14043): https://www.dinmedia.de/de/norm/din-en-14043/80496113 . The truck beside the building is about 10 m long [E].
- Rotating beacon: lamp, and a mirror turned round it by a motor and gear: https://patents.google.com/patent/US5426417 . Speed 1.45 turns a second [E].
- Crew: 2 + 4 seats in the film; the manual S1 gives 6.

## Photos and drawings compared with the models (viewed 2 January 2027)
Turntable ladder (all on Wikimedia Commons, commons.wikimedia.org/wiki/File:...):
- "DLK 23-12 Moers.jpg", "DLK 23-12 BF Offenbach.JPG", "Praha, hasičská stanice Argentinská, výsuvný žebřík AX 22-65 (pravobok).jpg": equipment room with roller shutter right behind the cab, low side lockers up to the deck, turntable above the rear axle, open lattice sections, ladder laid forward over the cab on a rest. The model had a bare deck: these parts were added.
- "Nufam 2023, Rheinstetten (P1130707).jpg": red plates at the foot of the lowest section, operator's seat with desk on the left of the turntable, looking along the ladder. Added, with an operator.
- "Weihe neue Drehleiter 23 12 (15862944969).jpg": rescue basket with railing and platform at the tip. The model has the railing, floor and front panel; lamps, hose pipe and the gun on the basket are left out.
- "... AX 22-65 (vysunutí).jpg": sections drawn out steeply, each narrower one inside the other. Same in the model; 4 sections (real ones have 4 or 5).
Roof gun: https://karba.com.tr/img/slides/itfaiye-su-monitoru.jpg (red body on a round base, elbow, short barrel, two bars to the rear for the hands) and the data sheet with photos on a truck roof https://www.magirusgroup.com/de/fileadmin/resources/Sonstige_PDF/IM2_MVN_Monitor.pdf (on top of the bodywork, worked by hand from the roof, 360 degrees, -50/+75 degrees, 3,000 l/min version 60/65 m; the photo shows a thick white jet that breaks up). The model has one cross bar for both hands instead of two long bars, and a plain elbow [E]. The jet was redrawn: thick, white, broken into spray, slowed by the air (leaves at 46 m/s; the drag is chosen so that it lands at 60 m [E]).
Hose reel (Commons): "GFLF SIMBA 6 x 6 Hose apel.JPG", "JMSDF MB-1kaiB Hose reels at Maizuru Air Station 20150726.JPG", "Berliet 770 KB - Camiva, FPT (2).jpg": dark round rubber hose on a drum with red or grey side discs in an open locker, pistol nozzle beside it. Same in the model. The third photo shows a crank or motor and a feed pipe at the hub more plainly than the model does.
Hand ladder: figure 5.1 and the photo in https://www.seattle.gov/Documents/Departments/fireJobs/BSM_Chp5_BasicLadders.pdf (two sections, rope and pulley, hooks that lock on a rung; raised with the upper section towards the building, about 70 degrees, foot a quarter of the height away); Commons "Menschenrettung mit der Steckleiter.jpg" (climber with breathing set, face to the ladder). The model stands at 75 degrees with the upper section on the sill.
Not found: a photo of a Vietnamese turntable ladder or roof gun close up.
