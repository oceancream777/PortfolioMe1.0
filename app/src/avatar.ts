import * as THREE from "three";
export type Outfit =
  | "driver"
  | "campus"
  | "competition"
  | "japan"
  | "conference"
  | "dubai";
const mats = new Map<string, THREE.MeshStandardMaterial>();
const material = (c: string) => {
  if (!mats.has(c))
    mats.set(c, new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 }));
  return mats.get(c)!;
};
const sphere = new THREE.SphereGeometry(1, 24, 16),
  capsule = new THREE.CapsuleGeometry(0.35, 0.5, 6, 12),
  boxGeo = new THREE.BoxGeometry(1, 1, 1);
export function createAryan(
  outfit: Outfit = "driver",
  fictional = false,
  fictionalColor = "#879e9a",
) {
  const root = new THREE.Group(),
    body = new THREE.Group();
  root.add(body);
  const skin = fictional ? "#b79d80" : "#bc8d6d";
  const shirt = fictional
    ? fictionalColor
    : {
        driver: "#c87343",
        campus: "#283e53",
        competition: "#25383b",
        japan: "#ded6bc",
        conference: "#2f4259",
        dubai: "#f0ead8",
      }[outfit];
  const ell = (
    parent: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    c: string,
  ) => {
    const m = new THREE.Mesh(sphere, material(c));
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.castShadow = true;
    parent.add(m);
    return m;
  };
  const cube = (
    parent: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    c: string,
  ) => {
    const m = new THREE.Mesh(boxGeo, material(c));
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.castShadow = true;
    parent.add(m);
    return m;
  };
  const rounded = (
    parent: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    c: string,
  ) => {
    const m = new THREE.Mesh(capsule, material(c));
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.castShadow = true;
    parent.add(m);
    return m;
  };
  const pants =
    outfit === "japan" || outfit === "dubai"
      ? "#7e8582"
      : outfit === "campus"
        ? "#dedbca"
        : "#344342";
  const legs = [new THREE.Group(), new THREE.Group()];
  legs.forEach((leg, i) => {
    leg.position.set(i ? 0.22 : -0.22, 1.15, 0);
    body.add(leg);
    rounded(leg, 0, -0.43, 0, 0.44, 0.74, 0.5, pants);
    ell(
      leg,
      0,
      -0.98,
      0.08,
      0.2,
      0.13,
      0.32,
      outfit === "competition" ? "#dedfd4" : "#35453c",
    );
  });
  rounded(body, 0, 1.76, 0, 1.1, 0.9, 0.7, shirt);
  if (outfit === "campus") rounded(body, 0, 1.3, 0, 1.08, 0.9, 0.7, shirt);
  if (outfit === "driver" || outfit === "conference") {
    cube(body, 0, 1.9, 0.255, 0.2, 0.65, 0.05, "#eee3ca");
    for (const x of [-0.16, 0.16]) {
      const lapel = cube(body, x, 2, 0.29, 0.12, 0.45, 0.04, shirt);
      lapel.rotation.z = x > 0 ? -0.25 : 0.25;
    }
  }
  if (["japan", "dubai"].includes(outfit)) {
    cube(body, 0, 2.02, 0.25, 0.3, 0.64, 0.06, "#f3ecda");
    const tie = cube(
      body,
      0,
      1.91,
      0.3,
      0.09,
      0.55,
      0.04,
      outfit === "japan" ? "#8c4d52" : "#a49e8c",
    );
    tie.rotation.z = 0.03;
  }
  if (["campus", "competition", "conference"].includes(outfit)) {
    for (const x of [-0.11, 0.11])
      cube(
        body,
        x,
        1.95,
        0.3,
        0.04,
        0.62,
        0.03,
        outfit === "competition" ? "#5b76a2" : "#d5d1bb",
      );
    cube(body, 0, 1.57, 0.33, 0.28, 0.34, 0.035, "#e1d6ba");
    cube(
      body,
      0,
      1.57,
      0.35,
      0.2,
      0.14,
      0.01,
      outfit === "competition" ? "#596ba1" : "#976053",
    );
  }
  ell(body, 0, 2.34, 0, 0.19, 0.25, 0.18, skin);
  const head = new THREE.Group();
  head.position.y = 2.79;
  body.add(head);
  ell(head, 0, 0, 0, 0.49, 0.58, 0.43, skin);
  ell(head, 0, -0.25, 0.06, 0.36, 0.32, 0.36, skin);
  for (const x of [-0.49, 0.49]) {
    ell(head, x, -0.04, 0, 0.1, 0.16, 0.08, skin);
    ell(head, x, -0.04, 0.04, 0.04, 0.08, 0.03, "#a66f58");
  }
  for (const x of [-0.18, 0.18]) {
    ell(head, x, 0.04, 0.365, 0.135, 0.105, 0.06, "#eee5cf");
    ell(head, x, 0.035, 0.416, 0.071, 0.079, 0.024, "#3e3c30");
    ell(head, x, 0.04, 0.438, 0.038, 0.05, 0.014, "#222e27");
    ell(head, x - 0.018, 0.068, 0.449, 0.016, 0.018, 0.008, "#fff4dd");
    const brow = ell(head, x, 0.205, 0.37, 0.15, 0.042, 0.038, "#30382e");
    brow.rotation.z = x < 0 ? 0.1 : -0.1;
  }
  ell(head, 0, -0.075, 0.43, 0.07, 0.12, 0.09, skin);
  ell(head, 0, -0.26, 0.37, 0.15, 0.045, 0.035, "#7e4b3e");
  ell(head, 0, -0.248, 0.392, 0.1, 0.015, 0.013, "#eee3cb");
  const hair = new THREE.Group();
  head.add(hair);
  if (fictional) {
    head.scale.set(1.06, 0.92, 1);
    hair.rotation.y = 0.9;
    hair.scale.y = 0.55;
  }
  ell(hair, 0, 0.37, -0.08, 0.51, 0.28, 0.4, fictional ? "#626253" : "#2c352d");
  const locks = [
    [-0.29, 0.47, 0.17, 0.23, 0.25, 0.18],
    [-0.08, 0.57, 0.12, 0.24, 0.3, 0.2],
    [0.15, 0.6, 0.06, 0.24, 0.3, 0.23],
    [0.33, 0.45, -0.03, 0.19, 0.23, 0.22],
    [-0.38, 0.27, -0.11, 0.14, 0.27, 0.22],
  ];
  locks.forEach(([x, y, z, a, b, c]) => {
    const lock = ell(hair, x, y, z, a, b, c, fictional ? "#626253" : "#2b342d");
    lock.rotation.z = -0.42;
  });
  const arms = [new THREE.Group(), new THREE.Group()];
  arms.forEach((arm, i) => {
    arm.position.set(i ? 0.5 : -0.5, 2.1, 0);
    body.add(arm);
    rounded(arm, 0, -0.32, 0, 0.4, 0.58, 0.43, shirt);
    ell(arm, 0, -0.76, 0.02, 0.14, 0.17, 0.12, skin);
    ell(arm, i ? -0.11 : 0.11, -0.72, 0.08, 0.07, 0.1, 0.07, skin);
  });
  root.userData = { head, body, arms, legs, outfit };
  return { root, head, body, arms, legs };
}
export function animateAryan(
  rig: ReturnType<typeof createAryan>,
  cycle: number,
  kind: string,
  time: number,
) {
  const wave = Math.sin(cycle * Math.PI * 2),
    action = cycle > 0.33 && cycle < 0.72;
  rig.head.rotation.y = Math.sin(time * 0.8) * 0.13;
  rig.head.rotation.z = Math.sin(time * 0.6) * 0.025;
  rig.body.position.y = Math.sin(cycle * Math.PI * 4) * 0.08;
  rig.arms[0].rotation.x = 0;
  rig.arms[0].rotation.z = 0.1;
  rig.arms[0].rotation.z = 0.1;
  rig.arms[1].rotation.z = action ? -0.85 : -0.15;
  rig.arms[1].rotation.x = action ? -0.6 : 0;
  if (["campus", "buildathon", "press", "convention"].includes(kind)) {
    rig.arms[0].rotation.x = -0.8;
    rig.arms[1].rotation.z = -0.6 + Math.sin(time * 1.3) * 0.2;
  }
  if (kind === "japan") {
    rig.arms[1].rotation.z = cycle < 0.3 ? -1.5 : -0.6;
    rig.arms[1].rotation.x = cycle < 0.3 ? Math.sin(time * 3) * 0.2 : -0.7;
  }
  if (kind === "credentials") {
    rig.arms[0].rotation.x = -0.8;
    rig.arms[1].rotation.x = -0.8;
  }
  if (kind !== "press") {
    rig.legs[0].rotation.x = Math.sin(cycle * Math.PI * 8) * 0.32;
    rig.legs[1].rotation.x = -Math.sin(cycle * Math.PI * 8) * 0.32;
    if (cycle < 0.33) {
      rig.arms[0].rotation.x = -0.9;
      rig.arms[1].rotation.z = -1.25 + Math.sin(cycle * Math.PI * 16) * 0.35;
      rig.head.rotation.y = 0.35;
    } else if (cycle < 0.67) {
      rig.arms[0].rotation.x = -1.3;
      rig.arms[1].rotation.x = -1.15 + Math.sin(cycle * Math.PI * 20) * 0.25;
      rig.arms[1].rotation.z = -0.35;
      rig.head.rotation.x = 0.18;
    } else {
      rig.arms[0].rotation.x = -0.75;
      rig.arms[1].rotation.z = -1.1;
      rig.arms[1].rotation.x = -0.5;
      rig.head.rotation.x = 0;
    }
    if (kind === "japan" && cycle < 0.18)
      rig.body.rotation.x = Math.sin((cycle / 0.18) * Math.PI) * 0.2;
    else rig.body.rotation.x = 0;
  }
}
