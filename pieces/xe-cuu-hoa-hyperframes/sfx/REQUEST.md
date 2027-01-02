# Sound effects for "Có gì trong xe cứu hoả"

Film 136.1 s, voice always on top. Times are film seconds from ch-time.js. All files are in this folder; the cues are in tools/audio.mjs.

## New (10)
| name | s | description | where |
|---|---|---|---|
| siren_approach | 5 | fire truck two-tone siren coming closer on a city street, outdoors, no speech | 0.0-3.1, again 126.6-131 |
| jet_loop | 8, loop | strong solid water jet from a hand nozzle, steady rush | 3.1-7.0, 72.0-79.5, 87.1-93.2, 101.8-112.0 |
| nozzle_open | 1.5 | nozzle lever opens, burst of water starts | 71.7 |
| fog_hiss | 5 | jet widens into fine wide spray, soft hiss | 79.5-85.0 |
| hose_fill | 5 | flat fabric hose filling and stiffening, water running inside, short creak | 65.3-71 |
| pump_spin | 6 | large centrifugal pump speeding up to a steady whine with water rushing inside | 44.3 quiet; 53.8-59.4 |
| fuel_fire | 8, loop | petrol fire in an open tray, deep roar and crackle | 85.0-93.2; fading 97.7-101.2 |
| foam_spray | 5 | foam jet landing softly, thick and airy, fire dying underneath | 97.7-101.8 |
| pond_suck | 4 | strainer sinks with a plop, then water pulled through a ribbed suction hose | 107.3-112 |
| shutter_roll | 2 | aluminium roller shutter of a vehicle locker rolling up, stop at the top | 112.3, and quieter twice |

## Reused from earlier pieces
| name | from | where |
|---|---|---|
| truck_drive | xe-tron-be-tong | 0-3.1, 126.6-136 |
| diesel_idle, diesel_load | may-xuc | idle 34-40; load 40-45 and low under 53.8-77 |
| street_day | xe-tay-ga | 0-3.1, 126.6-136 |
| metal_dock | dong-co-phan-luc | truck opens, 10.5 |
| jar_slosh | xe-tron-be-tong | 14.1; braking 23.7; turn 24.4 |
| metal_creak | may-xuc | balance tips, 18.7 |
| skid (short, low) | vuot-xe-khuat | test tanks brake, 23.7 |
| lever_click | xe-tay-ga | neutral 38.1 |
| joystick_click | may-xuc | switch 39.4 |
| gear_mesh, gear_whine | xe-tay-ga | PTO 42.4; shaft 43.5-45 |
| oil_flow (as water in pipes) | may-xuc | 48.9-53.8, 61.6-65.3, 94.7-97.7, 105.6 |
| valve_clunk | xe-tay-ga | 63.7, 94.7, 105.6 |
| cover_off, latch | xe-tay-ga, mo-cua-o-to | tools lit: 115.2, 117.7, 120.1, 120.7, 121.3 |
| blinker | vuot-xe-khuat | 126.7-130, cars indicate before they move over |
| car_pass | vuot-xe-khuat | truck passes the cars, 129-131 |

No breathing-set sound: in the lockers the sets only hang there.

# Version 2: new sounds (not made yet)

Mono is fine, no music, no voice, no radio. The mixer skips a file that is missing. Every name below is already wired to its moment in `tools/audio.mjs`.

| file | seconds | description | shot |
|---|---|---|---|
| `monitor_jet.mp3` | 6 | Large roof-mounted fire monitor opening: short rush of air, then a powerful, deep, steady high-volume water jet heard from beside the truck, outdoors | 19.4 s, the gun shoots (`mo2`) |
| `gun_swivel.mp3` | 2.5 | Heavy steel swivel joint of a manual fire monitor turned left and right by hand, smooth metal friction, one small stop clunk at each end | 17.9 s, gun turns (`mo1`) |
| `ladder_lift.mp3` | 2 | Two people lift an aluminium ladder out of steel brackets, light hollow metal rattle | 24.6 s (`ld0`) |
| `ladder_extend.mp3` | 2.5 | Aluminium extension ladder drawn out by rope: fast sliding rails with regular clicks of the rung locks, rope creak, final clack | 25.5 s (`ld1`) |
| `boots_rungs.mp3` | 2.5 | Firefighter in heavy rubber boots climbs an aluminium ladder at a steady pace, about three steps a second, light ladder rattle | 26.6 s (`ld2`) |
| `reel_unwind.mp3` | 3 | Hose reel on a bearing unwinds as a rubber hose is pulled off quickly by hand, soft whirr, rubber sliding over a steel roller | 44.2 s (`rl1`) |
| `fire_out.mp3` | 2 | Small wood fire hit by a water jet: sharp steam hiss, crackle dying away | 46.1 s (`rl2`) |
| `pump_dry.mp3` | 2 | Fire pump running out of water: strong flow starts to sputter, coughs air and dies down | 139 s, tank empty (`rf0`) |
| `beacon_motor.mp3` | 5 | Small electric motor and gear of a rotating warning beacon, close, soft steady whirr with a light tick once per turn (about 1.5 turns a second) | 6.4 s (`lt1`) |
| `jam_street.mp3` | 11 | Narrow busy Vietnamese street in a traffic jam: many small motorbikes and a few cars idling and creeping, two or three short distant horn beeps, no shouting, no siren | 157 s to the end (`aq`) |

Copied from other films of this channel: `scooter_idle`, `bike_horn`, `hydraulic_whine` (turntable ladder).
