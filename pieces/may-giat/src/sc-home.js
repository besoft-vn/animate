// sc-home.js — owned by its animation agent (hook, end)
for (const id of IDS) if (!SCENES[id]) SCENES[id] = function () {
  if (['myth', 'truth'].includes(id)) { ctx.beginPath(); ctx.arc(CU.cx, CU.cy, CU.R, 0, TAU); hair(PAL.edge); ctx.stroke(); heroTowel({ ...HERO_CU, wet: WET(TT) }); return; }
  if (['hook', 'end'].includes(id)) { machineFront({ ang: DRUM_ANG(TT), display: String(RPM(TT)) }); return; }
  washerSection({ ang: DRUM_ANG(TT), water: WATER(TT), pump: PUMP(TT), speed: clamp(RATE(TT) / 0.6) });
  heroTowel({ ...HERO_SEC(TT), wet: WET(TT) });
};
