// Angker Kampus — procedural semi-realistic environment props
// Custom Three.js geometry, generated locally to keep the first asset pack lightweight.
export function createCampusProps(THREE, world) {
  const colliders = [];
  const mats = {
    wood: new THREE.MeshStandardMaterial({ color: 0x49372b, roughness: 0.92 }),
    wornWood: new THREE.MeshStandardMaterial({ color: 0x302820, roughness: 1 }),
    metal: new THREE.MeshStandardMaterial({ color: 0x343941, metalness: 0.58, roughness: 0.72 }),
    rust: new THREE.MeshStandardMaterial({ color: 0x684333, metalness: 0.25, roughness: 0.95 }),
    fabric: new THREE.MeshStandardMaterial({ color: 0x45464a, roughness: 1 }),
    board: new THREE.MeshStandardMaterial({ color: 0x172c2a, roughness: 0.98 }),
    paper: new THREE.MeshStandardMaterial({ color: 0xb7a987, roughness: 1 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x17191c, roughness: 1 }),
    ceramic: new THREE.MeshStandardMaterial({ color: 0x625e55, roughness: 0.9 })
  };
  const root = new THREE.Group();
  root.name = 'AngkerKampus_EnvironmentProps';
  world.add(root);

  function box(parent, x, y, z, w, h, d, mat, solid = true, rotY = 0) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    if (solid) colliders.push(mesh);
    return mesh;
  }
  function cylinder(parent, x, y, z, rt, rb, h, mat, solid = true) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 8), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    if (solid) colliders.push(mesh);
    return mesh;
  }
  function desk(x, y, z, rot = 0) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; root.add(g);
    box(g, 0, .76, 0, 1.25, .12, .72, mats.wood);
    box(g, 0, .61, .27, .98, .06, .12, mats.wornWood);
    for (const px of [-.52, .52]) for (const pz of [-.27, .27])
      box(g, px, .36, pz, .075, .72, .075, mats.metal);
    box(g, 0, .4, -.23, .9, .035, .06, mats.metal);
    // old notebook and loose paper are decorative, not collision surfaces
    box(g, -.22, .83, -.08, .28, .025, .2, mats.paper, false, -.08);
    return g;
  }
  function chair(x, y, z, rot = 0) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; root.add(g);
    box(g, 0, .48, 0, .48, .09, .46, mats.fabric);
    box(g, 0, .82, -.19, .48, .62, .09, mats.wornWood);
    for (const px of [-.18, .18]) for (const pz of [-.16, .16])
      box(g, px, .24, pz, .055, .48, .055, mats.metal);
    return g;
  }
  function locker(x, y, z, rot = 0) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; root.add(g);
    box(g, 0, 1.0, 0, .82, 2, .58, mats.metal);
    box(g, 0, 1.0, .302, .76, 1.9, .035, mats.rust);
    for (const yy of [.55, 1.45]) {
      box(g, 0, yy, .326, .66, .018, .018, mats.dark, false);
    }
    cylinder(g, .27, 1.0, .35, .025, .025, .12, mats.paper, false);
    return g;
  }
  function shelf(x, y, z, rot = 0) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; root.add(g);
    box(g, 0, 1.05, 0, 1.65, 2.1, .42, mats.wornWood);
    for (const yy of [.18, .68, 1.18, 1.68]) {
      box(g, 0, yy, .24, 1.52, .055, .34, mats.wood);
      for (let i = 0; i < 5; i++) {
        const bw = .12 + (i % 2) * .035;
        box(g, -.58 + i * .28, yy + .17, .2, bw, .32 + (i % 3) * .08, .22,
          i % 3 === 0 ? mats.paper : (i % 2 ? mats.rust : mats.fabric), false, (i % 2 ? .04 : -.03));
      }
    }
    return g;
  }
  function bench(x, y, z, rot = 0) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; root.add(g);
    box(g, 0, .52, 0, 1.65, .12, .48, mats.wornWood);
    box(g, 0, .88, -.19, 1.65, .62, .1, mats.wood);
    for (const px of [-.62, .62]) box(g, px, .26, 0, .09, .52, .42, mats.metal);
    return g;
  }
  function table(x, y, z, rot = 0) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; root.add(g);
    box(g, 0, .78, 0, 1.8, .12, 1.05, mats.wood);
    for (const px of [-.72, .72]) for (const pz of [-.38, .38])
      box(g, px, .38, pz, .08, .76, .08, mats.metal);
    return g;
  }
  function bin(x, y, z) {
    const g = new THREE.Group(); g.position.set(x, y, z); root.add(g);
    cylinder(g, 0, .42, 0, .28, .34, .82, mats.metal);
    cylinder(g, 0, .85, 0, .35, .35, .08, mats.dark, false);
    return g;
  }
  function rubble(x, y, z, seed = 0) {
    const g = new THREE.Group(); g.position.set(x, y, z); root.add(g);
    for (let i = 0; i < 6; i++) {
      const s = .12 + ((i * 7 + seed) % 5) * .045;
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), i % 2 ? mats.ceramic : mats.wornWood);
      m.position.set(Math.sin(i * 2.4) * .36, s * .55, Math.cos(i * 1.7) * .28);
      m.rotation.set(i * .4, i * .8, i * .3);
      m.castShadow = true; m.receiveShadow = true; g.add(m); colliders.push(m);
    }
    // a broken plank
    box(g, .15, .12, .05, .9, .08, .12, mats.wornWood, true, .35);
    return g;
  }

  // Ground-floor: information desk, noticeboard and waiting bench.
  box(root, 10.6, .62, 10.8, 2.1, 1.24, .72, mats.wornWood);
  box(root, 10.6, 1.27, 10.8, 2.18, .08, .78, mats.wood);
  box(root, 11.8, 1.65, 12.15, .12, 1.35, 2.2, mats.rust);
  box(root, 11.72, 1.68, 12.0, .035, 1.05, 1.8, mats.paper, false);
  bench(8.4, 0, 12.4, Math.PI / 2);
  box(root, 9.0, .83, 9.8, .38, .04, .28, mats.paper, false, -.12);
  bin(12.3, 0, 9.3);

  // Discussion room: long shared table and chairs.
  table(9.4, 0, .3, Math.PI / 2);
  for (const z of [-1.0, 1.6]) for (const x of [8.8, 10.0])
    chair(x, 0, z, z < 0 ? 0 : Math.PI);
  shelf(12.0, 0, -2.1, Math.PI / 2);

  // Cafeteria: compact table clusters, stools and serving counter.
  for (const z of [-11.2, -8.4]) {
    table(8.8, 0, z);
    chair(8.0, 0, z - .9, 0); chair(9.6, 0, z + .9, Math.PI);
  }
  box(root, 11.7, .58, -9.8, .65, 1.16, 2.4, mats.wornWood);
  box(root, 11.7, 1.2, -9.8, .72, .08, 2.5, mats.metal);
  bin(12.1, 0, -12.0);

  // Library corner: shelves and reading table along the side wall.
  shelf(-7.4, 0, 5.2, Math.PI / 2);
  shelf(-7.4, 0, 1.7, Math.PI / 2);
  table(-5.2, 0, 3.4);
  chair(-4.5, 0, 2.55, 0); chair(-5.9, 0, 4.25, Math.PI);

  // Corridor dressing: lockers and benches kept against the outer wall.
  for (const z of [13.4, 10.8, 8.2, 5.6, 3.0, .4, -2.2, -4.8, -7.4])
    locker(-11.6, 0, z, Math.PI / 2);
  bench(-9.2, 0, -5.8, Math.PI / 2);
  bin(-8.8, 0, 13.2);

  // Upper floor: three classrooms, repeated furniture layout.
  for (const roomZ of [10, 0, -10]) {
    const y = 4.65;
    // chalkboard and teacher desk at the front
    box(root, 12.45, y + 1.65, roomZ, .12, 1.45, 3.6, mats.board);
    box(root, 11.55, y + .76, roomZ, 1.25, .12, .68, mats.wood);
    chair(11.55, y, roomZ + 1.0, Math.PI);
    for (const dz of [-1.45, .15, 1.75]) {
      desk(8.2, y, roomZ + dz, 0);
      chair(8.2, y, roomZ + dz + .72, Math.PI);
      desk(10.35, y, roomZ + dz, 0);
      chair(10.35, y, roomZ + dz + .72, Math.PI);
    }
    // scattered papers and a toppled chair for abandoned atmosphere
    box(root, 9.3, y + .035, roomZ - 2.45, .38, .025, .26, mats.paper, false, .28);
    const fallen = chair(11.8, y, roomZ - 2.0, .65);
    fallen.rotation.z = 1.18;
  }

  // Broken debris near selected wall edges and the entrance, away from the main path.
  rubble(-12.0, 0, 17.2, 2);
  rubble(12.2, 0, 16.5, 4);
  rubble(-12.1, 0, -10.8, 1);
  rubble(12.1, 0, -13.5, 3);
  rubble(-12.0, 4.65, 13.2, 5);
  rubble(-12.0, 4.65, -12.8, 6);

  // Broken wall conduit / hanging cable details, visual-only.
  for (const [x, y, z, len] of [[-12.7, 2.5, 2.0, 1.8], [12.8, 2.8, -4.0, 2.2], [-12.7, 7.0, 4.0, 1.4]]) {
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(.025, .035, len, 6), mats.dark);
    cable.position.set(x, y, z); cable.rotation.z = .28; cable.castShadow = true; root.add(cable);
  }

  return colliders;
}
