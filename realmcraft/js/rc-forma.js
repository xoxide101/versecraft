// Props made by code with the Forma engine (js/craft-forma.js, the shared Craft part): solid models with real cuts, bevels,
// shells, gears and lettering, which plain three.js boxes and cylinders cannot do. Each prop is a few lines of Forma-Pipe
// (metres, Z up; it arrives in the game Y up in metres, so sizes match the town). Nothing in the town uses them yet:
// lab/forma.html is the workbench. Use: RC.Forma.make('millstone').then((g) => scene.add(g)), or make(code) for new ones.
(function () {
  const RC = window.RC = window.RC || {};
  const PROPS = {
    millstone: { name: 'Millstone', about: 'A dressed millstone with the eye cut through and a bevelled edge',
      code: `stone = cyl(0.6, 0.2, segs=48, z0=0)
  | cut(cyl(0.09, 1.0))
  | bevel(top_rim, 0.03, segs=2)
  | mat("granite", color=(0.55, 0.53, 0.50), roughness=0.95)
` },
    cartwheel: { name: 'Cart wheel', about: 'Rim, hub and twelve spokes, standing up',
      code: `_spoke = box(0.46, 0.05, 0.04) | move(0.27, 0, 0)
wheel = pipe(0.55, 0.48, 0.07)
  | add(cyl(0.09, 0.16))
  | add(_spoke | radial(12))
  | cut(cyl(0.035, 1.0))
  | rot(90, 0, 0)
  | move(0, 0, 0.55)
  | mat("oak", color=(0.48, 0.32, 0.18), roughness=0.85)
` },
    bell: { name: 'Bell', about: 'A cast bell, hollow, with its hanging loop',
      code: `# made mouth-up (the open face must be flat and on top), then turned over
bell = revolve([(0.0, 0.0), (0.12, 0.0), (0.17, 0.08), (0.22, 0.28), (0.29, 0.44), (0.30, 0.48), (0.0, 0.48)], segs=48)
  | shell(0.025, open_top=true)
  | rot(180, 0, 0)
  | move(0, 0, 0.48)
  | mat("bronze", color=(0.72, 0.52, 0.28), metallic=0.9, roughness=0.35)
loop = torus(0.06, 0.018) | rot(90, 0, 0) | move(0, 0, 0.53)
  | mat("iron", color=(0.20, 0.21, 0.23), metallic=0.7, roughness=0.6)
` },
    millcog: { name: 'Mill cog', about: 'A wooden-toothed cog wheel for the mill, with lightening holes',
      code: `def ring(n, r, z=0) = [(r * cos(2 * pi * i / n), r * sin(2 * pi * i / n), z) for i in range(n)]
cog = gear(24, module=0.05, h=0.1, bore=0.06, z0=0)
  | cut(cyl(0.09, 1.0), at=ring(6, 0.34, 0.05))
  | rot(90, 0, 0)
  | move(0, 0, 0.65)
  | mat("oak", color=(0.45, 0.30, 0.17), roughness=0.85)
` },
    innsign: { name: 'Inn sign', about: 'A board with raised letters',
      code: `board = box(0.9, 0.06, 0.4, z0=0)
  | bevel(all, 0.015)
  | mat("painted", color=(0.20, 0.30, 0.22), roughness=0.8)
word = text3d("INN", height=0.24, depth=0.02)
  | rot(90, 0, 0)
  | move(0, -0.04, 0.2)
  | mat("gilt", color=(0.90, 0.74, 0.30), metallic=0.9, roughness=0.3)
` },
    trough: { name: 'Water trough', about: 'A stone trough hollowed out, rounded corners',
      code: `trough = box(1.4, 0.55, 0.45, z0=0)
  | bevel(vertical, 0.08, segs=2)
  | shell(0.07, open_top=true)
  | mat("stone", color=(0.60, 0.58, 0.54), roughness=0.95)
` },
  };
  const cache = {};
  RC.Forma = {
    PROPS,
    ready: () => !!window.CraftForma,
    // name of a prop above, or Forma-Pipe code → a THREE.Group (cached: ask again and you get a copy)
    async make(nameOrCode) {
      if (!window.CraftForma) throw new Error('craft-forma.js is not on this page');
      const code = PROPS[nameOrCode] ? PROPS[nameOrCode].code : String(nameOrCode);
      if (!cache[code]) cache[code] = (async () => {
        const r = await CraftForma.build(code);
        try {
          if (!r.ok) throw new Error(r.error);
          const glb = CraftForma.bytes(r, 'glb');
          const g = await new Promise((ok, no) => new THREE.GLTFLoader().parse(glb.buffer.slice(glb.byteOffset, glb.byteOffset + glb.byteLength), '', ok, no));
          g.scene.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } });
          g.scene.userData.forma = { code, parts: Object.keys(r.parts), solid: CraftForma.solid(r) };
          return g.scene;
        } finally { CraftForma.free(r); }
      })().catch((e) => { delete cache[code]; throw e; });
      return (await cache[code]).clone(true);
    },
  };
})();
