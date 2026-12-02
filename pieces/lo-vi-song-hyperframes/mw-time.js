// Shared timeline for the HyperFrames microwave video (picture + sound).
(function (G) {
  G.MW = {
    DUR: 45,
    start: 1.2,        // "start" pressed: light + hum on
    cut: 5.0,          // to the top-view cutaway
    wave: 6.0,         // magnetron fires; the first wave reaches the cavity at wave + 0.9
    spots: 11.0,       // standing-wave hot/cold spots + turntable
    zoom: 17.0,        // into the food: water molecules
    heatOn: 19.5,      // field starts flipping
    depth: 28.0,       // bowl cross-section: 1 cm penetration + conduction
    mesh: 35.0,        // door mesh
    back: 40.0,        // the oven again
    ding: 41.6,
    // scale for the cavity drawings: 20 px per cm (cavity ~30 cm wide = 600 px)
    PXCM: 20, LAMBDA_CM: 12.2,
  };
})(typeof window !== 'undefined' ? window : globalThis);
