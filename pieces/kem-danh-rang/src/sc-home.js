// sc-home.js — owned by its animation agent
// TEMP stubs so the piece builds until the other agents register their eras (later files overwrite these)
for (const id of IDS) if (!SCENES[id]) SCENES[id] = function () { const g = ['fill','nozzle','slices','seal'].includes(id) ? TUBE_V : TUBE_H; heroTube({ ...g, ...TUBE(TT) }); };
