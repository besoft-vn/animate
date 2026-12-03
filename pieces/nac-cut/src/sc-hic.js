// stub
for (const id of ['jolt', 'payoff', 'rate']) SCENES[id] = () => { room('#e7dff3', 1300); torsoSide({ full: 1, jolt: id === 'jolt' ? joltCurve(TT, VW('jolt', 'giật')) : 0, airIn: id === 'jolt' ? seg(TT, VW('jolt', 'hút'), VW('jolt', 'hút') + 1) : 0, glot: id === 'payoff' ? 0 : 1, hic: id === 'payoff' ? 1 : 0, mood: 'wow' }); };
