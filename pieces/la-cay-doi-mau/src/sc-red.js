for (const id of ['red', 'weather', 'end']) SCENES[id] = () => { branchWorld({ later: id === 'end' }); heroLeaf(...HOME, { ...LEAF(TT) }); };
