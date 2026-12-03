// stub
for (const id of ['dome', 'full', 'up', 'down']) SCENES[id] = () => { room('#cfe2ee', 1300); torsoSide({ breath: 0.5 + 0.5 * Math.sin(TT * 2), full: id === 'dome' ? 0 : 1, fizz: id === 'full' ? 1 : 0, up: id === 'up' ? seg(TT, ET('up'), EE('up')) : null, down: id === 'down' ? seg(TT, ET('down'), EE('down')) : null }); };
