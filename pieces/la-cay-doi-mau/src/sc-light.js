// placeholder (director) — replaced by the sc-light agent
for (const id of ['hook', 'green', 'hidden']) SCENES[id] = () => { branchWorld(); const p = id === 'hidden' ? [540, 820, 260] : HOME; heroLeaf(p[0], p[1], p[2], { ...LEAF(TT), lift: id === 'hidden' ? { j: 6, k: 0.8 } : null, mood: 'wow', wave: 1 }); };
