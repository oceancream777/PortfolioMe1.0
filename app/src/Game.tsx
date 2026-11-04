import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { eventEra } from "./era";
import { getMilestone } from "./data";
import { createAryan, animateAryan } from "./avatar";
import type { Outfit } from "./avatar";
import {
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Camera,
  Maximize,
  MapPin,
  RotateCcw,
} from "lucide-react";
import { worldStops, nearestStop, roadPath, roadsX, roadsZ } from "./world";
export type DriveTarget = { id: string; serial: number } | null;
export function Game({
  active,
  paused,
  reduced,
  target,
  focusStop,
  preview,
  onNearby,
  onVisit,
  onReady,
}: {
  active: boolean;
  paused: boolean;
  reduced: boolean;
  target: DriveTarget;
  focusStop: string | null;
  preview: boolean;
  onNearby: (id: string | null) => void;
  onVisit: (id: string) => void;
  onReady: () => void;
}) {
  const mount = useRef<HTMLDivElement>(null),
    keys = useRef(new Set<string>()),
    api = useRef<{
      setTarget: (id: string) => void;
      reset: () => void;
      camera: () => void;
    } | null>(null),
    state = useRef({
      active,
      paused,
      reduced,
      focusStop,
      preview,
      onNearby,
      onVisit,
      onReady,
    }),
    [fallback, setFallback] = useState(false),
    [speed, setSpeed] = useState(0),
    [view, setView] = useState("Chase camera");
  useEffect(() => {
    state.current = {
      active,
      paused,
      reduced,
      focusStop,
      preview,
      onNearby,
      onVisit,
      onReady,
    };
    if (paused || !active) keys.current.clear();
  }, [active, paused, reduced, focusStop, preview, onNearby, onVisit, onReady]);
  useEffect(() => {
    if (target) api.current?.setTarget(target.id);
  }, [target]);
  useEffect(() => {
    if (!active) api.current?.reset();
  }, [active]);
  useEffect(() => {
    const el = mount.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "low-power",
      });
    } catch {
      setFallback(true);
      state.current.onReady();
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor("#080d26");
    renderer.domElement.setAttribute(
      "aria-label",
      "D’aM City passenger view. Aryan drives a predetermined route. Say Stop here to pause or Continue to move on. Hindi and Hinglish alternatives also work.",
    );
    renderer.domElement.tabIndex = 0;
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog("#080d26", 75, 170);
    const camera = new THREE.PerspectiveCamera(
      48,
      el.clientWidth / el.clientHeight,
      0.1,
      220,
    );
    camera.position.set(0, 10, 77);
    scene.add(new THREE.HemisphereLight("#7f9cff", "#141128", 2.0));
    const sun = new THREE.DirectionalLight("#a2ceff", 2.7);
    sun.position.set(-35, 55, 28);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -80;
    sun.shadow.camera.right = 80;
    sun.shadow.camera.top = 80;
    sun.shadow.camera.bottom = -80;
    sun.shadow.normalBias = 0.06;
    sun.shadow.bias = -0.00025;
    scene.add(sun);
    const materials = new Map<string, THREE.MeshStandardMaterial>();
    const mat = (c: string) => {
      if (!materials.has(c))
        materials.set(
          c,
          new THREE.MeshStandardMaterial({
            color:
              (
                {
                  "#91ad87": "#06091b",
                  "#b8c5a0": "#10192e",
                  "#9a9f8f": "#101628",
                  "#d4cfb1": "#202a45",
                  "#d4c5a5": "#202b44",
                  "#eee0ba": "#344262",
                  "#e5dfc7": "#36cddd",
                  "#304f47": "#112039",
                } as Record<string, string>
              )[c] || c,
            roughness: 0.48,
            metalness: 0.25,
          }),
        );
      return materials.get(c)!;
    };
    const geoBox = new THREE.BoxGeometry(1, 1, 1),
      geoSphere = new THREE.SphereGeometry(1, 12, 8),
      geoCylinder = new THREE.CylinderGeometry(1, 1, 1, 12),
      geoCone = new THREE.ConeGeometry(1, 1, 4);
    function box(
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      c: string,
      parent: THREE.Object3D = scene,
    ) {
      const m = new THREE.Mesh(geoBox, mat(c));
      m.position.set(x, y, z);
      m.scale.set(w, h, d);
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    }
    function ball(
      x: number,
      y: number,
      z: number,
      r: number,
      c: string,
      parent: THREE.Object3D = scene,
    ) {
      const m = new THREE.Mesh(geoSphere, mat(c));
      m.position.set(x, y, z);
      m.scale.setScalar(r);
      m.castShadow = true;
      parent.add(m);
      return m;
    }
    function cylinder(
      x: number,
      y: number,
      z: number,
      r: number,
      h: number,
      c: string,
      parent: THREE.Object3D = scene,
    ) {
      const m = new THREE.Mesh(geoCylinder, mat(c));
      m.position.set(x, y, z);
      m.scale.set(r, h, r);
      m.castShadow = true;
      parent.add(m);
      return m;
    }
    const textures: THREE.Texture[] = [];
    function label(
      text: string,
      w: number,
      h: number,
      bg = "#111b34",
      fg = "#67efff",
    ) {
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 256;
      const c = canvas.getContext("2d")!;
      c.fillStyle = bg;
      c.fillRect(0, 0, 1024, 256);
      c.strokeStyle = fg;
      c.lineWidth = 9;
      c.strokeRect(12, 12, 1000, 232);
      c.fillStyle = fg;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = `bold ${text.length > 20 ? 43 : 58}px sans-serif`;
      c.fillText(text, 512, 128, 930);
      const t = new THREE.CanvasTexture(canvas);
      t.colorSpace = THREE.SRGBColorSpace;
      textures.push(t);
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide }),
      );
      return m;
    }
    box(0, -0.3, 0, 180, 0.5, 220, "#91ad87");
    box(0, -0.05, 2, 145, 0.12, 195, "#b8c5a0");
    for (const x of roadsX) {
      box(x, 0.035, -10, 9, 0.12, 174, "#9a9f8f");
      for (let z = -92; z < 62; z += 6)
        box(x, 0.11, z, 0.18, 0.02, 2.6, "#e5dfc7");
    }
    for (const z of roadsZ) {
      box(0, 0.04, z, 124, 0.13, 8, "#9a9f8f");
      for (let x = -58; x < 61; x += 6)
        if (Math.min(...roadsX.map((a) => Math.abs(a - x))) > 5)
          box(x, 0.12, z, 2.5, 0.02, 0.18, "#e5dfc7");
    }
    const colliders: { x: number; z: number; w: number; d: number }[] = [];
    const moving: THREE.Object3D[] = [];
    worldStops.forEach((s, index) => {
      const w = s.kind === "tower" ? 11 : 13,
        d = 11,
        h = s.kind === "tower" ? 18 : s.kind === "observatory" ? 12 : 7;
      colliders.push({ x: s.x, z: s.z, w: w / 2 + 0.8, d: d / 2 + 0.8 });
      box(s.x, 0.18, s.z, w + 4, 0.3, d + 4, "#d4cfb1");
      box(
        s.x,
        h / 2 + 0.4,
        s.z,
        w,
        h,
        d,
        ["#202a50", "#30234b", "#173e50", "#30315c"][index % 4],
      );
      box(s.x, h + 0.65, s.z, w + 1, 0.5, d + 1, "#eee0ba");
      box(s.x, 0.36, s.z + 8, w + 2, 0.2, 4, "#d4c5a5");
      if (s.kind === "japan") {
        for (let level = 0; level < 2; level++) {
          const roof = new THREE.Mesh(geoCone, mat("#663e34"));
          roof.position.set(s.x, 8 + level * 3, s.z);
          roof.scale.set(11 - level * 2, 3, 9 - level);
          roof.rotation.y = Math.PI / 4;
          roof.castShadow = true;
          scene.add(roof);
        }
        for (const xx of [-5, 5])
          cylinder(s.x + xx, 4, s.z + 5.8, 0.25, 7, "#793e34");
        for (const xx of [-6, 6]) ball(s.x + xx, 5, s.z - 7, 3.4, "#e0a4ab");
      } else if (s.kind === "observatory") {
        ball(s.x, 13, s.z, 6, "#d6d9c6");
        const telescope = cylinder(s.x, 17, s.z, 1, 8, "#566f7f");
        telescope.rotation.z = 0.8;
      } else if (
        s.kind === "arena" ||
        s.kind === "campus" ||
        s.kind === "press"
      ) {
        const dome = ball(
          s.x,
          h + 1,
          s.z,
          4,
          s.kind === "press" ? "#c4a56c" : "#664491",
        );
        dome.scale.y = 2.3;
        for (const xx of [-5, -2.5, 2.5, 5])
          cylinder(s.x + xx, 3.7, s.z + 5.8, 0.25, 6.5, "#344366");
      } else if (s.kind === "construction") {
        box(s.x, 15, s.z, 0.7, 20, 0.7, "#d8a257");
        box(s.x + 5, 24, s.z, 15, 0.5, 0.5, "#d8a257");
        box(s.x + 10, 21, s.z, 0.15, 6, 0.15, "#606b5e");
      }
      if (s.kind === "tower") {
        for (let yy = 3; yy < h; yy += 3)
          for (let xx = -4; xx <= 4; xx += 2)
            box(s.x + xx, yy, s.z + 5.56, 1.35, 1.7, 0.1, "#d2e4df");
      } else {
        box(s.x, 2.7, s.z + d / 2 + 0.07, 4.3, 4.6, 0.15, "#304f47");
        for (const xx of [-4.5, 4.5])
          box(s.x + xx, 3.6, s.z + 5.57, 1.6, 2.6, 0.13, "#e4ecd9");
      }
      const sign = label(s.sign, Math.min(w + 1, 14), 2.7);
      sign.position.set(s.x, 6.3, s.z + 5.8);
      scene.add(sign);
      const marker = cylinder(s.x, 0.5, s.z + 10, 1.1, 0.12, "#eed383");
      moving.push(marker);
      const num = label(
        String(index + 1).padStart(2, "0"),
        1.7,
        0.9,
        "#f3db91",
      );
      num.position.set(s.x, 2, s.z + 10);
      scene.add(num);
      if (s.kind === "market") {
        for (let i = -1; i <= 1; i++) {
          box(s.x + i * 4, 1.2, s.z + 7, 3, 1.5, 2, "#b58b54");
          box(
            s.x + i * 4,
            3,
            s.z + 7,
            3.4,
            0.25,
            2.6,
            i % 2 ? "#e0ba67" : "#e09566",
          );
          for (let j = 0; j < 3; j++)
            ball(s.x + i * 4 + (j - 1) * 0.65, 2.1, s.z + 7, 0.4, "#8caa61");
        }
      }
    });
    function tree(x: number, z: number, color = "#6c9471") {
      cylinder(x, 1.5, z, 0.25, 3, "#967d53");
      ball(x, 4, z, 2, color);
      ball(x + 0.8, 4.8, z, 1.5, color);
    }
    for (let x = -66; x <= 66; x += 11) {
      if (Math.abs(x) > 8) tree(x, 52);
      tree(x, -98);
    }
    for (let z = -88; z <= 42; z += 12) {
      tree(-64, z);
      tree(64, z);
    }
    for (const s of worldStops) {
      tree(s.x - 8, s.z - 7, s.kind === "japan" ? "#dba1aa" : "#7c9d6e");
      tree(s.x + 8, s.z - 7, s.kind === "japan" ? "#e4b5b8" : "#7c9d6e");
    }
    // Gateway and the visitor's pickup bay.
    for (const x of [-6, 6]) {
      box(x, 4.3, 49, 2.3, 8.6, 3, "#6b9983");
      ball(x, 9.1, 49, 1.5, "#b550ce");
      box(x, 1, 49, 3, 2, 3.6, "#e3d6b1");
    }
    box(0, 8.6, 49, 14, 2, 2.8, "#67927d");
    const gate = label("D’aM CITY", 11, 2.2, "#f3dfac");
    gate.position.set(0, 8.7, 50.5);
    scene.add(gate);
    const gateBack = gate.clone();
    gateBack.position.z = 47.5;
    scene.add(gateBack);
    const welcome = label("VISITORS WELCOME", 8, 1.4);
    welcome.position.set(0, 6.7, 50.5);
    scene.add(welcome);
    box(-13, 1.8, 58, 5, 3.6, 4, "#b58f64");
    box(-13, 4, 58, 6, 0.4, 5, "#e1b26d");
    const chai = label("CHAI / IDEAS", 4, 1);
    chai.position.set(-13, 3, 60.1);
    scene.add(chai);

    const neonMaterials = ["#18eaff", "#f43ad0", "#9669ff"].map(
      (color) => new THREE.MeshBasicMaterial({ color }),
    );
    function neon(
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      index = 0,
    ) {
      const mesh = new THREE.Mesh(geoBox, neonMaterials[index % 3]);
      mesh.position.set(x, y, z);
      mesh.scale.set(w, h, d);
      scene.add(mesh);
      return mesh;
    }
    for (const s of worldStops) {
      neon(s.x, 0.52, s.z + 9, 14, 0.08, 0.12);
      for (const x of [-6.3, 6.3])
        neon(s.x + x, 4.4, s.z + 5.9, 0.13, 8, 0.13, 1);
      neon(s.x, 8.4, s.z + 5.9, 13, 0.12, 0.12, 2);
      const era = label(eventEra(s.id), 9, 1, "#10192e", "#51f3fa");
      era.position.set(s.x, 9.7, s.z + 5.9);
      scene.add(era);
    }
    for (let i = 0; i < 22; i++) {
      const x = i % 2 ? -76 : 76,
        z = -92 + Math.floor(i / 2) * 15,
        h = 15 + ((i * 7) % 30);
      box(x, h / 2, z, 8, h, 10, "#16243e");
      for (let y = 3; y < h; y += 4)
        neon(x + (i % 2 ? -4.1 : 4.1), y, z, 0.1, 0.5, 7, i);
    }
    for (const x of roadsX)
      for (const edge of [-4.25, 4.25])
        neon(x + edge, 0.14, -12, 0.08, 0.06, 174);
    const hoverTraffic = Array.from({ length: 8 }, (_, i) => {
      const g = new THREE.Group();
      box(0, 0, 0, 1.1, 0.45, 2.2, "#283757", g);
      const glow = new THREE.Mesh(geoBox, neonMaterials[i % 3]);
      glow.scale.set(1.15, 0.12, 2.25);
      glow.position.y = -0.3;
      g.add(glow);
      scene.add(g);
      return g;
    });
    const stars = new THREE.BufferGeometry(),
      points = [];
    for (let i = 0; i < 160; i++)
      points.push(
        Math.sin(i * 93) * 110,
        30 + (i % 17) * 3,
        Math.cos(i * 71) * 100,
      );
    stars.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
    scene.add(
      new THREE.Points(
        stars,
        new THREE.PointsMaterial({ color: "#7fa9ef", size: 0.18 }),
      ),
    );
    // Each memory has an original 3D cast and a three-beat action, not historical footage.
    const memories: {
      id: string;
      actor: THREE.Group;
      set: THREE.Group;
      arm: THREE.Group;
      prop: THREE.Object3D;
      tokens: THREE.Object3D[];
      baseX: number;
      baseZ: number;
      rig: ReturnType<typeof createAryan>;
      actionObject: THREE.Object3D;
      statusSign: THREE.Mesh;
      statusTextures: THREE.Texture[];
      beat: number;
    }[] = [];
    function person(
      x: number,
      z: number,
      color: string,
      aryan = false,
      outfit: Outfit = "driver",
    ) {
      const rig = createAryan(outfit, !aryan, color);
      const g = rig.root;
      g.position.set(x, 0, z);
      scene.add(g);
      return { g, arm: rig.arms[1], rig };
    }

    for (const s of worldStops) {
      if (s.id === "finale") continue;
      const before = new Set(scene.children);
      const outfit: Outfit =
        s.id === "campus"
          ? "campus"
          : ["arena", "case", "princeton", "buildathon"].includes(s.id)
            ? "competition"
            : s.id === "japan"
              ? "japan"
              : s.id === "dubai"
                ? "dubai"
                : ["convention", "press"].includes(s.id)
                  ? "conference"
                  : "driver";
      const performer = person(s.x - 2.2, s.z + 7.7, "#c77342", true, outfit);
      const tokens: THREE.Object3D[] = [];
      let prop: THREE.Object3D;
      if (
        [
          "campus",
          "buildathon",
          "case",
          "arena",
          "princeton",
          "credentials",
          "press",
          "convention",
        ].includes(s.id)
      ) {
        prop = cylinder(s.x - 1.3, 1.7, s.z + 8.3, 0.08, 2.8, "#4c655b");
        ball(s.x - 1.3, 3.15, s.z + 8.3, 0.22, "#34483f");
        if (s.id === "press") {
          performer.g.position.y = -0.1;
          performer.rig.legs.forEach((l) => (l.rotation.x = -1.15));
          box(s.x - 2.2, 1.15, s.z + 7.3, 1.3, 0.25, 1.2, "#52675b");
          box(s.x - 2.2, 1.8, s.z + 7, 1.3, 1.4, 0.2, "#52675b");
          box(s.x - 2.2, 0.85, s.z + 8.2, 3.3, 1.5, 1.1, "#8b7154");
          const pl = label("ASK ARYAN", 2.3, 0.6);
          pl.position.set(s.x - 2.2, 1.3, s.z + 8.8);
          scene.add(pl);
        }
        for (let i = 0; i < (s.id === "press" ? 0 : 3); i++) {
          const npc = person(
            s.x + 1.1 + i * 1.1,
            s.z + 7.2,
            i % 2 ? "#77968c" : "#c6b88c",
          );
          npc.g.scale.setScalar(0.75);
          tokens.push(npc.g);
        }
      } else if (s.id === "loan") {
        prop = box(s.x + 2.5, 2.8, s.z + 7.3, 1.6, 3.3, 0.3, "#344e48");
        box(s.x + 2.5, 2.8, s.z + 7.51, 1.3, 2.5, 0.04, "#e6e6cc");
        for (let i = 0; i < 3; i++)
          tokens.push(
            box(
              s.x + 2.5,
              3.5 - i * 0.6,
              s.z + 7.55,
              1,
              0.18,
              0.05,
              i === 2 ? "#7fa477" : "#c7b889",
            ),
          );
        person(s.x + 4.8, s.z + 7.7, "#aba7b7");
      } else if (s.id === "bank") {
        prop = box(s.x + 2.5, 1.1, s.z + 7.8, 4.6, 0.25, 1.8, "#a9ae94");
        for (let i = 0; i < 4; i++) {
          const doc = box(
            s.x + 0.5 + i,
            1.5,
            s.z + 7.8,
            0.6,
            0.8,
            0.1,
            i === 2 ? "#cc8664" : "#f3e9cc",
          );
          tokens.push(doc);
        }
      } else if (s.id === "recovery") {
        prop = box(s.x + 2.5, 1, s.z + 7.5, 3.8, 1.3, 1.7, "#699a8f");
        for (let i = 0; i < 4; i++)
          tokens.push(
            ball(
              s.x + 1 + i,
              2.5,
              s.z + 7.5,
              0.3,
              ["#e0c782", "#b693a9", "#78a789", "#cc8b64"][i],
            ),
          );
        const truck = box(s.x + 2, 1.3, s.z + 8.3, 1.2, 0.7, 0.8, "#e3be7c");
        tokens.push(truck);
      } else if (s.id === "merchant") {
        prop = box(s.x + 2.5, 1.4, s.z + 7.6, 3.6, 2, 1.2, "#ae8e59");
        for (let i = 0; i < 3; i++)
          tokens.push(
            ball(
              s.x + 1.5 + i,
              2.8,
              s.z + 7.6,
              0.4,
              ["#b6c374", "#d7ad66", "#be845e"][i],
            ),
          );
        person(s.x + 4.8, s.z + 7.7, "#8b9d79");
      } else {
        prop = box(s.x + 2.2, 2.8, s.z + 7.4, 3.8, 2.8, 0.25, "#374f48");
        box(s.x + 2.2, 2.8, s.z + 7.56, 3.4, 2.4, 0.05, "#e6e9d6");
        for (let i = 0; i < 4; i++) {
          tokens.push(
            box(
              s.x + 0.9 + i * 0.8,
              2.4 + i * 0.3,
              s.z + 7.62,
              0.45,
              0.5 + i * 0.5,
              0.07,
              s.color,
            ),
          );
        }
        if (s.id === "japan") {
          const crane = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.45),
            mat("#eac879"),
          );
          crane.position.set(s.x + 4.7, 4, s.z + 7.5);
          scene.add(crane);
          tokens.push(crane);
          const ambassador = person(s.x + 0.5, s.z + 7.7, "#495968");
          tokens.push(ambassador.g);
          person(s.x + 4.8, s.z + 8.2, "#98aaa0");
          box(s.x + 2.8, 1.2, s.z + 8.7, 3.6, 0.2, 1.2, "#9f8b68");
          box(s.x + 2.7, 1.65, s.z + 8.7, 1, 0.65, 0.1, "#3d5a4f");
        }
      }
      if (["buildathon", "case", "arena", "princeton"].includes(s.id)) {
        box(s.x + 2.2, 1.5, s.z + 8.6, 3.5, 0.2, 1.3, "#9e865e");
        for (let i = 0; i < 2; i++) {
          box(s.x + 1.3 + i * 1.5, 1.95, s.z + 8.6, 1, 0.8, 0.1, "#355b51");
          const screen = label(
            i === 0 ? "IDEA" : "BUILD",
            0.85,
            0.5,
            "#d3dfc4",
          );
          screen.position.set(s.x + 1.3 + i * 1.5, 2, s.z + 8.67);
          scene.add(screen);
        }
        if (s.id === "arena" || s.id === "princeton") {
          const trophy = cylinder(s.x + 4.7, 2, s.z + 8, 0.22, 1.2, "#ddbb6c");
          ball(s.x + 4.7, 2.8, s.z + 8, 0.55, "#ddbb6c");
          tokens.push(trophy);
        }
      }
      if (s.id === "credentials") {
        const certificate = label("LEARN / APPLY / REPEAT", 2.1, 1.2);
        certificate.position.set(s.x - 2.2, 1.8, s.z + 8.15);
        scene.add(certificate);
      }
      if (s.id === "dubai") {
        person(s.x + 4.8, s.z + 8, "#7a8da0");
        const sketch = label("RESEARCH → REVIEW", 3.2, 0.65);
        sketch.position.set(s.x + 2.2, 4.5, s.z + 7.55);
        scene.add(sketch);
      }
      if (s.id === "growth") {
        const experiment = label("A / B", 2.4, 0.6);
        experiment.position.set(s.x + 2.2, 4.45, s.z + 7.6);
        scene.add(experiment);
      }
      // A carried object makes the task visible: microphone, work tablet or document.
      const handheld = new THREE.Group();
      const publicSpeaking = [
        "campus",
        "buildathon",
        "arena",
        "princeton",
        "convention",
        "press",
      ].includes(s.id);
      if (publicSpeaking) {
        cylinder(0, 0, 0, 0.07, 0.4, "#4b6079", handheld);
        ball(0, 0.25, 0, 0.12, "#c5d6ed", handheld);
      } else {
        box(0, 0, 0, 0.52, 0.7, 0.06, "#253956", handheld);
        box(0, 0, 0.04, 0.43, 0.54, 0.02, "#58dae9", handheld);
      }
      handheld.position.set(0, -0.72, 0.12);
      performer.rig.arms[0].add(handheld);
      const actionObject = box(
        s.x + 1.8,
        2.1,
        s.z + 8.6,
        0.6,
        0.45,
        0.3,
        "#f4bd72",
      );
      const captions = getMilestone(s.id)?.beats || [
        "Welcome",
        "Ask a question",
        "Discuss the work",
      ];
      const statuses = captions.map((text) => {
        const board = label(text, 11, 1, "#11182d", "#58eff7");
        return board.material as THREE.MeshBasicMaterial;
      });
      const statusSign = new THREE.Mesh(
        new THREE.PlaneGeometry(11, 1),
        statuses[0],
      );
      statusSign.position.set(s.x, 4.5, s.z + 9);
      scene.add(statusSign);
      const memorySet = new THREE.Group();
      for (const child of [...scene.children])
        if (!before.has(child)) memorySet.add(child);
      scene.add(memorySet);
      memories.push({
        id: s.id,
        actionObject,
        statusSign,
        statusTextures: statuses.map((m) => m.map!),
        beat: -1,
        set: memorySet,
        actor: performer.g,
        arm: performer.arm,
        prop,
        tokens,
        baseX: s.x - 2.2,
        baseZ: s.z + 7.7,
        rig: performer.rig,
      });
    }

    // Original low-poly vehicle: motorcycle + two-wheel passenger sidecar.
    const car = new THREE.Group();
    scene.add(car);
    car.position.set(0, 0.2, 65);
    const wheels: THREE.Mesh[] = [];
    for (const [x, z] of [
      [-0.45, -1.1],
      [-0.45, 1.1],
      [1.35, 0.8],
    ]) {
      const wheel = cylinder(x, 0.5, z, 0.48, 0.25, "#33433d", car);
      wheel.rotation.z = Math.PI / 2;
      wheels.push(wheel);
      const hub = cylinder(x, 0.5, z, 0.22, 0.28, "#c1cbb8", car);
      hub.rotation.z = Math.PI / 2;
    }
    box(-0.45, 0.85, 0, 0.65, 0.55, 1.6, "#356e63", car);
    ball(-0.45, 1.05, -0.7, 0.42, "#e7d8b6", car);
    box(-0.45, 1.2, 0.9, 0.65, 0.18, 1.9, "#967451", car);
    box(1.0, 0.75, 0.2, 1.05, 0.55, 1.65, "#356e63", car);
    box(1.0, 1, 0.35, 0.85, 0.3, 0.8, "#e3c9a1", car);
    box(1, 0.9, -0.55, 0.95, 0.65, 0.35, "#e7d8b6", car);
    box(0.35, 0.7, 0.5, 1.6, 0.12, 0.12, "#aebdab", car);
    const lamp = ball(-0.45, 1.12, -1.15, 0.25, "#f2db90", car);
    lamp.scale.z = 0.4;
    // The same photo-informed rig drives the bike and appears in every memory.
    const driver = createAryan("driver");
    driver.root.position.set(-0.45, 0.45, 0.25);
    driver.root.scale.setScalar(0.78);
    driver.root.rotation.y = Math.PI;
    driver.legs[0].rotation.x = -1.15;
    driver.legs[1].rotation.x = -1.15;
    driver.arms[0].rotation.x = -1.15;
    driver.arms[1].rotation.x = -1.15;
    car.add(driver.root);
    box(-0.45, 1.36, -0.6, 1, 0.1, 0.1, "#9aada0", car);
    // Passenger is only a camera. No visitor avatar, account or camera access.
    const birds = new THREE.Group();
    scene.add(birds);
    for (let i = 0; i < 5; i++) {
      const b = box(i * 2, 20 + (i % 2), 0, 0.8, 0.08, 0.18, "#7b8977", birds);
      b.rotation.z = 0.2;
    }
    const cityClock = new THREE.Clock();
    let animationTime = 0,
      memoryStart = 0,
      memoryKey = "",
      angle = 0,
      velocity = 0,
      raf = 0,
      lastUI = 0,
      lastNear: string | null = null,
      autoPath: { x: number; z: number }[] = [];
    let destination: string | null = null,
      passengerView = true;
    const up = new THREE.Vector3(0, 1, 0),
      desired = new THREE.Vector3(),
      look = new THREE.Vector3();
    api.current = {
      setTarget(id) {
        destination = id;
        autoPath = roadPath(car.position.x, car.position.z, id);
        if (state.current.reduced) {
          const end = autoPath[autoPath.length - 1];
          car.position.set(end.x, 0.2, end.z);
          angle = 0;
          autoPath = [];
          destination = null;
          state.current.onVisit(id);
        }
      },
      reset() {
        car.position.set(0, 0.2, 65);
        angle = 0;
        velocity = 0;
        autoPath = [];
        destination = null;
        lastNear = null;
        state.current.onNearby(null);
      },
      camera() {
        passengerView = !passengerView;
        setView(passengerView ? "Passenger camera" : "Chase camera");
      },
    };
    if (target) api.current.setTarget(target.id);
    const resize = () => {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const blur = () => keys.current.clear();
    window.addEventListener("blur", blur);

    function draw() {
      raf = requestAnimationFrame(draw);
      const dt = Math.min(cityClock.getDelta(), 0.04);
      if (document.hidden) return;
      const st = state.current;
      const canMove = st.active && !st.paused;
      if (canMove && autoPath.length) {
        const p = autoPath[0],
          dx = p.x - car.position.x,
          dz = p.z - car.position.z,
          dist = Math.hypot(dx, dz);
        const desiredSpeed =
          autoPath.length === 1 ? Math.min(7, Math.max(0.8, dist * 1.8)) : 7;
        velocity = THREE.MathUtils.lerp(
          velocity,
          desiredSpeed,
          Math.min(1, dt * 3),
        );
        const step = Math.min(dist, velocity * dt);
        if (dist > 0.001) {
          car.position.x += (dx / dist) * step;
          car.position.z += (dz / dist) * step;
          const wanted = Math.atan2(-dx, -dz);
          const diff = Math.atan2(
            Math.sin(wanted - angle),
            Math.cos(wanted - angle),
          );
          angle += diff * Math.min(1, dt * 5);
        }
        if (dist <= 0.08) {
          autoPath.shift();
          if (!autoPath.length) {
            velocity = 0;
            angle = 0;
            const arrived = destination;
            destination = null;
            if (arrived) st.onVisit(arrived);
          }
        }
      } else velocity = 0;

      if (canMove && st.preview && st.focusStop && !st.reduced) {
        velocity = 0.45;
        car.position.x += velocity * dt;
        angle = -Math.PI / 2;
      }
      car.visible = st.focusStop !== "press";
      car.rotation.y = angle;
      for (const w of wheels) w.rotation.x -= velocity * dt * 1.8;
      const near = nearestStop(car.position.x, car.position.z);
      const nearby = near.distance < 16 ? near.stop.id : null;
      if (nearby !== lastNear) {
        lastNear = nearby;
        st.onNearby(nearby);
      }
      if (!st.paused) animationTime += dt;
      const t = animationTime,
        key = st.focusStop + ":" + st.preview;
      if (key !== memoryKey) {
        memoryKey = key;
        memoryStart = t;
      }
      for (const mem of memories)
        mem.set.visible =
          Math.hypot(mem.baseX - car.position.x, mem.baseZ - car.position.z) <
          46;
      if (!st.reduced && !st.paused) {
        for (const mem of memories) {
          if (!mem.set.visible) continue;
          const length = st.preview && st.focusStop === mem.id ? 5 : 15,
            cycle =
              ((st.focusStop === mem.id ? t - memoryStart : t) % length) /
              length;
          animateAryan(mem.rig, cycle, mem.id, t);
          const a = Math.sin(cycle * Math.PI * 2),
            progress = Math.sin(cycle * Math.PI) ** 2;
          const seated = mem.id === "press";
          mem.actor.position.x = mem.baseX + (seated ? 0 : progress * 2.0);
          mem.actor.position.z =
            mem.baseZ + Math.sin(cycle * Math.PI * 2) * 0.35;
          mem.actor.rotation.y = seated
            ? 0
            : cycle < 0.33
              ? -0.25
              : cycle < 0.67
                ? 0.8
                : 0;
          const beat = Math.min(2, Math.floor(cycle * 3));
          if (mem.beat !== beat) {
            mem.beat = beat;
            const material = mem.statusSign.material as THREE.MeshBasicMaterial;
            material.map = mem.statusTextures[beat];
            material.needsUpdate = true;
          }
          mem.actionObject.position.y =
            2.1 + Math.sin(cycle * Math.PI * 2) * 0.65;
          mem.actionObject.rotation.y = cycle * Math.PI * 2;
          mem.actionObject.position.x =
            mem.baseX + 3 + Math.sin(cycle * Math.PI * 2) * 1.2;

          mem.tokens.forEach((o, i) => {
            o.rotation.y = Math.sin(t * 0.6 + i) * 0.15;
            if (o instanceof THREE.Group && o.userData.arms) {
              o.userData.arms[1].rotation.z =
                -0.4 - Math.sin(cycle * Math.PI * 4 + i) * 0.7;
              o.position.y =
                Math.max(0, Math.sin(cycle * Math.PI * 4 + i)) * 0.1;
            }
            if (
              o instanceof THREE.Mesh &&
              ["growth", "risk", "japan", "dubai"].includes(mem.id)
            )
              o.scale.y =
                0.5 + Math.abs(Math.sin(cycle * Math.PI * 2 + i)) * 2.3;
            if (o instanceof THREE.Mesh && mem.id === "bank")
              o.position.x = mem.baseX + 2.7 + ((cycle * 4 + i) % 4);
            if (mem.id === "recovery" && i === 4)
              o.position.x =
                mem.baseX + 3 + Math.sin(cycle * Math.PI * 2) * 1.5;
          });
        }
      }
      if (!st.reduced && !st.paused) {
        hoverTraffic.forEach((vehicle, i) =>
          vehicle.position.set(
            roadsX[i % 3] + 2,
            1.1 + Math.sin(t + i) * 0.12,
            ((t * (i % 2 ? 3 : -3) + i * 25 + 1000) % 155) - 90,
          ),
        );
        moving.forEach(
          (o, i) => (o.position.y = 0.55 + Math.sin(t * 2 + i) * 0.1),
        );
        birds.position.set(
          Math.sin(t * 0.025) * 60,
          0,
          Math.cos(t * 0.025) * 45,
        );
      }
      if (!st.active) {
        desired.set(0, 11, 79);
        look.set(0, 4, 44);
      } else if (st.focusStop === "press") {
        desired.set(-3.8, 3.3, -67);
        look.set(
          camera.aspect > 1 ? 0.2 : -1.8,
          camera.aspect > 1 ? 2.3 : 0.8,
          -77,
        );
      } else if (st.focusStop) {
        const stop = worldStops.find((s) => s.id === st.focusStop)!;
        desired.set(car.position.x + 1.2, 5.1, car.position.z + 10.5);
        look.set(stop.x - 0.7, 2.9, stop.z + 7.4);
      } else if (passengerView) {
        desired
          .set(-0.45, 2.9, 2.25)
          .applyAxisAngle(up, angle)
          .add(car.position);
        look.set(-0.45, 2.5, -15).applyAxisAngle(up, angle).add(car.position);
      } else {
        desired
          .set(0, st.reduced ? 12 : 9, 15)
          .applyAxisAngle(up, angle)
          .add(car.position);
        look
          .copy(car.position)
          .add(new THREE.Vector3(0, 1.6, -3).applyAxisAngle(up, angle));
      }
      camera.position.lerp(desired, st.reduced ? 1 : 1 - Math.exp(-dt * 5));
      camera.lookAt(look);
      renderer.render(scene, camera);
      if (t - lastUI > 0.2) {
        lastUI = t;
        setSpeed(Math.round(Math.abs(velocity) * 3.6));
        const dot = el.querySelector(".radar-rider") as HTMLElement | null;
        if (dot) {
          dot.style.left = `${((car.position.x + 82) / 164) * 100}%`;
          dot.style.top = `${((car.position.z + 100) / 180) * 100}%`;
          dot.style.transform = `translate(-50%,-50%) rotate(${(-angle * 180) / Math.PI}deg)`;
        }
      }
    }
    const contextLost = (e: Event) => {
      e.preventDefault();
      setFallback(true);
      cancelAnimationFrame(raf);
    };
    renderer.domElement.addEventListener("webglcontextlost", contextLost);
    draw();
    state.current.onReady();
    const click = (e: MouseEvent) => {
      if (!state.current.active || state.current.paused) return;
      renderer.domElement.focus();
    };
    renderer.domElement.addEventListener("click", click);
    return () => {
      renderer.domElement.removeEventListener("webglcontextlost", contextLost);
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("blur", blur);
      renderer.domElement.removeEventListener("click", click);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
          else o.material.dispose();
        }
      });
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      el.removeChild(renderer.domElement);
      api.current = null;
      keys.current.clear();
    };
  }, []);
  const hold = (key: string) => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      keys.current.add(key);
    },
    onPointerUp: () => keys.current.delete(key),
    onPointerCancel: () => keys.current.delete(key),
    onLostPointerCapture: () => keys.current.delete(key),
  });
  return (
    <div ref={mount} className="game-world">
      {fallback && (
        <div className="game-fallback">
          <h2>The city, in low-power mode.</h2>
          <p>
            3D graphics are unavailable on this browser. Read every district in
            the accessible text edition.
          </p>
          <a className="primary" href="/work.html">
            Open the complete portfolio
          </a>
        </div>
      )}
      {active && !paused && !fallback && (
        <>
          <div className="radar" aria-label="Predetermined city route">
            <span className="radar-north">N</span>
            {roadsX.map((x) => (
              <i
                key={"x" + x}
                className="radar-road-v"
                style={{ left: `${((x + 82) / 164) * 100}%` }}
              />
            ))}
            {roadsZ.map((z) => (
              <i
                key={"z" + z}
                className="radar-road-h"
                style={{ top: `${((z + 100) / 180) * 100}%` }}
              />
            ))}
            {worldStops.map((s) => (
              <i
                className="radar-stop"
                key={s.id}
                title={s.name}
                style={{
                  left: `${((s.x + 82) / 164) * 100}%`,
                  top: `${((s.z + 100) / 180) * 100}%`,
                  background: s.color,
                }}
              />
            ))}
            <span className="radar-rider">▲</span>
            <small>D’aM CITY</small>
          </div>
          <div className="speedometer">
            <strong>{speed.toString().padStart(2, "0")}</strong>
            <span>KM/H · ARYAN IS DRIVING</span>
          </div>
        </>
      )}
    </div>
  );
}
