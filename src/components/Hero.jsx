import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { profile } from '../data/portfolioData';

const C = {
  navy: '#1F2E5C',
  mustard: '#E0A93B',
  ivory: '#F2EBDD',
  sky: '#8FC3E6',
  inside: '#1A1D2B',
};

const SIZES = {
  std: { L: 252, H: 104, D: 104 },
  hero: { L: 430, H: 158, D: 140 },
  cube: { L: 142, H: 96, D: 112 },
};

const SUPPORTS = {
  about: [['kit', { dy: 90 }]],
  work: [
    ['about', { dy: 194 }],
    ['kit', { dy: 194 }],
    ['hello', { dy: 126, drz: 0.3, drx: -0.05 }],
  ],
};

function getContainersData() {
  return [
    {
      id: 'experience',
      label: ['EXPERI', 'ENCE'],
      color: C.navy,
      ink: '#FFFFFF',
      size: 'std',
      pos: [190, 614, 115],
      rot: [0.2, 0.3, 0.32],
      card: {
        eb: '08 / Experience',
        h: 'Work <em>experience.</em>',
        chips: ['Ankle Gaming', 'EY GDS Intern', 'Vibrantiq', 'DropAlert'],
        scrollTo: '#experience',
        cta: 'View Experience ↓',
      },
    },
    {
      id: 'process',
      label: ['PROCESS'],
      color: C.ivory,
      ink: C.navy,
      size: 'std',
      pos: [352, 575, 34],
      rot: [0.22, -0.52, 0.27],
      card: {
        eb: '04 / Process',
        h: 'How I <em>work.</em>',
        p: 'Plan, design, code, test, and ship. Clean architecture and smooth UX across phone, tablet & desktop.',
      },
    },
    {
      id: 'work',
      label: ['MY', 'PROJECTS'],
      color: C.navy,
      ink: '#FFFFFF',
      size: 'hero',
      pos: [676, 620, 0],
      rot: [0.14, 0.06, 0],
      card: {
        eb: '03 / Projects',
        h: 'Featured <em>projects.</em>',
        chips: ['Learnology', 'PassOp Manager', 'E-Commerce', 'Todo App'],
        scrollTo: '#projects',
        cta: 'See All Projects ↓',
      },
    },
    {
      id: 'about',
      label: ['ABOUT', 'ME'],
      color: C.mustard,
      ink: '#FFFFFF',
      size: 'cube',
      pos: [560, 500, -6],
      rot: [0.16, 0.2, 0],
      card: {
        eb: '01 / About Me',
        h: 'Hi, I’m <em>Dheeraj.</em>',
        p: 'Full Stack Web & App Developer from Noida. Building responsive, scalable digital experiences.',
        scrollTo: '#about',
        cta: 'About Me ↓',
      },
    },
    {
      id: 'kit',
      label: ['TECH', 'STACK'],
      color: C.sky,
      ink: '#FFFFFF',
      size: 'cube',
      pos: [556, 410, -14],
      rot: [0.18, 0.14, 0],
      card: {
        eb: '05 / Tech Stack',
        h: 'My <em>stack.</em>',
        chips: ['Three.js', 'Tailwind CSS', 'Express.js', 'Firebase'],
        scrollTo: '#skills',
        cta: 'View Stack ↓',
      },
    },
    {
      id: 'hello',
      label: ['CONTACT', 'ME'],
      color: C.sky,
      ink: '#FFFFFF',
      size: 'std',
      pos: [792, 474, -40],
      rot: [0.24, -0.2, -0.4],
      card: {
        eb: '07 / Contact Me',
        h: 'Got an <em>idea?</em>',
        p: 'Send a note, collaborate on a project, or just say hi.',
        mail: profile.email,
        scrollTo: '#contact',
        cta: 'Contact Form ↓',
      },
    },
    {
      id: 'do',
      label: ['SKILLS &', 'EDU'],
      color: C.navy,
      ink: '#FFFFFF',
      size: 'std',
      pos: [1000, 592, 28],
      rot: [0.22, -0.4, -0.4],
      card: {
        eb: '02 / Skills & Education',
        h: 'Skills &amp; <em>Edu.</em>',
        chips: ['React.js', 'React Native', 'Node.js', 'MongoDB', 'B.Tech CSE'],
        scrollTo: '#skills',
        cta: 'Skills & Education ↓',
      },
    },
    {
      id: 'archive',
      label: ['ACHIEVE', 'MENTS'],
      color: C.mustard,
      ink: '#FFFFFF',
      size: 'std',
      pos: [1196, 616, 120],
      rot: [0.2, -0.28, -0.32],
      card: {
        eb: '06 / Milestones',
        h: '10+ <em>certificates.</em>',
        p: 'Certifications, hackathons, and milestones earned along my engineering journey.',
        routeTo: '/achievements',
        cta: 'View Achievements →',
      },
    },
  ];
}

export default function Hero() {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const wordRef = useRef(null);
  const pillRef = useRef(null);
  const eyebrowRef = useRef(null);
  const cardRef = useRef(null);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const wordEl = wordRef.current;
    const pillEl = pillRef.current;
    const eyebrowEl = eyebrowRef.current;
    const cardEl = cardRef.current;
    const menuEl = menuRef.current;
    if (!stage || !canvas || !wordEl || !pillEl || !cardEl || !menuEl) return;

    let disposed = false;
    let rafId = 0;
    const timers = [];
    const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const CONTAINERS = getContainersData();

    /* ---------- renderer ---------- */
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(20, 1, 10, 20000);
    const PITCH = THREE.MathUtils.degToRad(8);

    scene.add(
      new THREE.AmbientLight(0xffffff, 2.2),
      new THREE.HemisphereLight(0xffffff, 0xd27a5e, 0.22)
    );
    const sun = new THREE.DirectionalLight(0xfffaf4, 0.78);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.radius = 6;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.6;
    scene.add(sun, sun.target);

    const fill = new THREE.DirectionalLight(0xffe6d8, 0.35);
    scene.add(fill, fill.target);

    /* shadow catcher */
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.22 });
    const shadowCut = { value: 0 };
    const shadowFade = { value: 12 };
    floorMat.onBeforeCompile = (sh) => {
      sh.uniforms.uCut = shadowCut;
      sh.uniforms.uFade = shadowFade;
      sh.fragmentShader =
        'uniform float uCut; uniform float uFade;\n' +
        sh.fragmentShader.replace(
          '#include <tonemapping_fragment>',
          'gl_FragColor.a *= smoothstep(uCut, uCut + uFade, gl_FragCoord.y);\n#include <tonemapping_fragment>'
        );
    };
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(6000, 3000), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    /* ---------- corrugation normal map ---------- */
    function corrugation() {
      const w = 64;
      const h = 4;
      const cv = document.createElement('canvas');
      cv.width = w;
      cv.height = h;
      const x = cv.getContext('2d');
      const img = x.createImageData(w, h);
      for (let i = 0; i < w; i++) {
        const a = (i / w) * Math.PI * 2;
        const nx = Math.cos(a) * 0.62;
        const nz = Math.sqrt(1 - nx * nx);
        for (let j = 0; j < h; j++) {
          const k = (j * w + i) * 4;
          img.data[k] = (nx * 0.5 + 0.5) * 255;
          img.data[k + 1] = 128;
          img.data[k + 2] = nz * 255;
          img.data[k + 3] = 255;
        }
      }
      x.putImageData(img, 0, 0);
      const t = new THREE.CanvasTexture(cv);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.colorSpace = THREE.NoColorSpace;
      return t;
    }

    const CORR = corrugation();
    const RIDGE = 10;
    const matCache = new Map();

    function paint(color, uLen, horizontal = false) {
      const key = `${color}|${Math.round(uLen)}|${horizontal}`;
      if (matCache.has(key)) return matCache.get(key);
      const n = CORR.clone();
      n.needsUpdate = true;
      if (horizontal) {
        n.rotation = Math.PI / 2;
        n.center.set(0.5, 0.5);
      }
      n.repeat.set(Math.max(1, Math.round(uLen / RIDGE)), 1);
      const m = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.6,
        metalness: 0,
        normalMap: n,
        normalScale: new THREE.Vector2(0.55, 0.55),
      });
      matCache.set(key, m);
      return m;
    }

    const plain = (color, r = 0.5) =>
      new THREE.MeshStandardMaterial({ color, roughness: r, metalness: 0.1 });

    function slab(w, h, d, mats) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats);
      m.castShadow = true;
      m.receiveShadow = true;
      return m;
    }

    function labelTexture(lines, ink, L, H) {
      const cw = 1024;
      const ch = Math.round((1024 * H) / L);
      const cv = document.createElement('canvas');
      cv.width = cw;
      cv.height = ch;
      const x = cv.getContext('2d');
      let fs = ch * (lines.length > 1 ? 0.27 : 0.3);
      const font = (s) => `900 ${s}px "Archivo X", "Space Grotesk", sans-serif`;
      x.font = font(fs);
      const maxW = cw * 0.82;
      const widest = Math.max(...lines.map((l) => x.measureText(l).width));
      if (widest > maxW) {
        fs *= maxW / widest;
        x.font = font(fs);
      }
      x.fillStyle = ink;
      x.textBaseline = 'alphabetic';
      const lh = fs * 0.9;
      const total = lh * lines.length;
      const top = (ch - total) / 2 + fs * 0.76;
      lines.forEach((l, i) => x.fillText(l, cw * 0.075, top + i * lh));
      const t = new THREE.CanvasTexture(cv);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      return t;
    }

    function makeContainer(def) {
      const { L, H, D } = SIZES[def.size];
      const T = 4;
      const g = new THREE.Group();
      const out = def.color;
      const inn = C.inside;
      const oL = paint(out, L);
      const oD = paint(out, D);
      const oLh = paint(out, L, true);
      const iL = paint(inn, L);
      const iD = paint(inn, D);
      const iLh = paint(inn, L, true);
      const flat = plain(out, 0.55);

      const back = slab(L, H, T, [flat, flat, flat, flat, iL, oL]);
      back.position.z = -D / 2 + T / 2;
      g.add(back);

      const roof = slab(L, T, D, [flat, flat, oLh, iLh, flat, flat]);
      roof.position.y = H / 2 - T / 2;
      g.add(roof);

      const flr = slab(L, T, D, [flat, flat, iLh, oLh, flat, flat]);
      flr.position.y = -H / 2 + T / 2;
      g.add(flr);

      const endL = slab(T, H, D, [iD, oD, flat, flat, flat, flat]);
      endL.position.x = -L / 2 + T / 2;
      g.add(endL);

      const endR = slab(T, H, D, [oD, iD, flat, flat, flat, flat]);
      endR.position.x = L / 2 - T / 2;
      g.add(endR);

      const fr = plain(new THREE.Color(out).multiplyScalar(0.9).getStyle(), 0.45);
      const F = 7;
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const p = slab(F, H + 1, F, fr);
          p.position.set(sx * (L / 2 - F / 2 + 0.5), 0, sz * (D / 2 - F / 2 + 0.5));
          g.add(p);
        }
      }
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const r = slab(L + 1, F, F, fr);
          r.position.set(0, sy * (H / 2 - F / 2 + 0.5), sz * (D / 2 - F / 2 + 0.5));
          g.add(r);
        }
      }
      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          const r = slab(F, F, D + 1, fr);
          r.position.set(sx * (L / 2 - F / 2 + 0.5), sy * (H / 2 - F / 2 + 0.5), 0);
          g.add(r);
        }
      }

      const dW = L / 2 - F;
      const dH = H - 2 * F;
      const doorMat = paint(out, dW);
      const mkDoor = (side) => {
        const pivot = new THREE.Group();
        pivot.position.set(side * (L / 2 - F), 0, D / 2 - F / 2);
        const panel = slab(dW, dH, T, doorMat);
        panel.position.set((-side * dW) / 2, 0, 0);
        pivot.add(panel);
        const barM = plain('#d8d3cb', 0.4);
        for (const f of [0.32, 0.72]) {
          const b = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, dH * 0.92, 8), barM);
          b.position.set(-side * dW * f, 0, -T / 2 - 1.6);
          b.castShadow = true;
          pivot.add(b);
        }
        g.add(pivot);
        return pivot;
      };
      const doorL = mkDoor(-1);
      const doorR = mkDoor(1);

      const lt = labelTexture(def.label, def.ink, L, H);
      const label = new THREE.Mesh(
        new THREE.PlaneGeometry(L - 2 * F, H - 2 * F),
        new THREE.MeshStandardMaterial({
          map: lt,
          transparent: true,
          roughness: 0.6,
          metalness: 0,
          polygonOffset: true,
          polygonOffsetFactor: -2,
        })
      );
      label.position.z = D / 2 - F / 2 + T / 2 + 2.2;
      g.add(label);

      g.traverse((o) => {
        o.userData.box = def;
      });
      const homeP = new THREE.Vector3(def.pos[0], -def.pos[1], def.pos[2]);
      const homeQ = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(def.rot[0], def.rot[1], def.rot[2], 'XYZ')
      );
      g.position.copy(homeP);
      g.quaternion.copy(homeQ);
      Object.assign(def, {
        g,
        L,
        H,
        D,
        F,
        T,
        doorL,
        doorR,
        labelMesh: label,
        homeP,
        homeQ,
        open: 0,
      });
      scene.add(g);
      return def;
    }

    /* ---------- crane ---------- */
    const crane = new THREE.Group();
    scene.add(crane);
    const steel = plain('#E4E1DC', 0.38);
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 9000, 24), steel);
    rail.rotation.z = Math.PI / 2;
    crane.add(rail);

    const bolts = new THREE.InstancedMesh(
      new THREE.SphereGeometry(2.2, 10, 8),
      plain('#9b968f', 0.5),
      140
    );
    crane.add(bolts);

    const trolley = new THREE.Group();
    crane.add(trolley);
    {
      const body = new THREE.Mesh(new RoundedBoxGeometry(62, 30, 30, 4, 7), steel);
      body.castShadow = true;
      trolley.add(body);
      for (const s of [-1, 1]) {
        const w = new THREE.Mesh(
          new THREE.CylinderGeometry(6, 6, 32, 16),
          plain('#bdb8b0', 0.4)
        );
        w.rotation.x = Math.PI / 2;
        w.position.set(s * 17, 2, 0);
        trolley.add(w);
      }
      const hub = new THREE.Mesh(new RoundedBoxGeometry(22, 16, 20, 3, 4), steel);
      hub.position.y = -22;
      trolley.add(hub);
    }

    const cable = new THREE.Mesh(
      new THREE.CylinderGeometry(2.4, 2.4, 1, 10),
      plain('#d9d6d0', 0.35)
    );
    crane.add(cable);

    const spreader = new THREE.Group();
    crane.add(spreader);
    {
      const plate = new THREE.Mesh(new RoundedBoxGeometry(58, 22, 30, 3, 6), steel);
      plate.position.y = 11;
      plate.castShadow = true;
      spreader.add(plate);
      const knob = new THREE.Mesh(
        new THREE.CylinderGeometry(7, 7, 32, 18),
        plain('#cfcac2', 0.35)
      );
      knob.rotation.x = Math.PI / 2;
      knob.position.set(0, 11, 1);
      spreader.add(knob);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(90, 6, 10), steel);
      arm.position.y = 2;
      arm.castShadow = true;
      spreader.add(arm);
    }

    const SPREADER_H = 24;
    const TROLLEY_DROP = 31;

    /* ---------- layout ---------- */
    const V = {
      vw: 0,
      vh: 0,
      k: 1,
      tx: 0,
      ty: 0,
      railY: 73,
      portrait: false,
      target: new THREE.Vector3(),
      fitW: 0,
      fitH: 0,
      wordTop: 0,
    };
    const toWorld = (sx, sy) => new THREE.Vector3((sx - V.tx) / V.k, -(sy - V.ty) / V.k, 0);

    const state = {
      trolleyX: 720,
      cableLen: 118,
      held: null,
      open: null,
      busy: false,
      pending: undefined,
      swing: 0,
    };

    function layout() {
      if (disposed) return;
      const vw = stage.clientWidth || window.innerWidth;
      const vh = stage.clientHeight || window.innerHeight;
      V.vw = vw;
      V.vh = vh;
      V.portrait = vw / vh < 1.05;
      const kL = Math.min(vw / 1440, vh / 900);
      const n = V.portrait ? Math.min(1, Math.max(0.62, vw / 560)) : Math.max(0.62, kL);
      stage.style.setProperty('--n', `${n}px`);

      const fsProbe = 200;
      wordEl.style.fontSize = `${fsProbe}px`;
      const ww = wordEl.getBoundingClientRect().width || 1;
      const fs = (fsProbe * (vw * 1.005)) / ww;
      stage.style.setProperty('--wordFS', `${fs}px`);
      stage.style.setProperty('--wordX', `${-vw * 0.004}px`);

      const mc = document.createElement('canvas').getContext('2d');
      mc.font = `900 ${fs}px "Archivo X", "Space Grotesk", sans-serif`;
      const mt = mc.measureText('PORTFOLIO');
      const fA = mt.fontBoundingBoxAscent || fs * 0.78;
      const fD = mt.fontBoundingBoxDescent || fs * 0.22;
      const cap = mt.actualBoundingBoxAscent || fs * 0.74;
      const baseFromBoxBottom = (fs - (fA + fD)) / 2 + fD;
      const baseGap = V.portrait ? 34 * n : 35 * kL;
      stage.style.setProperty('--wordB', `${baseGap - baseFromBoxBottom}px`);
      stage.style.setProperty('--wordH', `${baseGap + cap + 40}px`);
      V.wordTop = vh - baseGap - cap;
      wordEl.style.fontSize = '';

      if (!V.portrait) {
        V.k = kL;
        V.tx = (vw - 1440 * V.k) / 2;
        V.ty = vh - 900 * V.k;
      } else {
        V.k = vw / 1130;
        V.tx = vw / 2 - 768 * V.k;
        V.ty = V.wordTop - 716 * V.k;
      }
      const k = V.k;
      stage.style.setProperty('--k', `${k}px`);

      for (const b of CONTAINERS) {
        const [x, y, z] = b.pos;
        b.homeP.set(x, -y, z);
        if (!b.dropped && state.held !== b && state.open !== b) {
          b.g.position.copy(b.homeP);
        }
      }

      const railScreen = Math.max(78 * k, 64 + 14 * n);
      stage.style.setProperty('--rail', `${railScreen}px`);
      V.railY = -(railScreen - V.ty) / k;

      const c = toWorld(vw / 2, vh / 2);
      const h = vh / k;
      camera.aspect = vw / vh;
      camera.fov = 20;
      const D = h / 2 / Math.tan(THREE.MathUtils.degToRad(10));
      camera.position.set(c.x, c.y + Math.sin(PITCH) * D, Math.cos(PITCH) * D);
      camera.lookAt(c);
      camera.near = D * 0.3;
      camera.far = D * 3;
      camera.updateProjectionMatrix();

      sun.position.set(c.x - 500, c.y + 1500, 1100);
      sun.target.position.copy(c);
      const sc = sun.shadow.camera;
      const ext = (Math.max(vw, vh) / k) * 0.75;
      sc.left = -ext;
      sc.right = ext;
      sc.top = ext;
      sc.bottom = -ext;
      sc.near = 10;
      sc.far = 5000;
      sc.updateProjectionMatrix();
      fill.position.set(c.x + 900, c.y + 200, 900);
      fill.target.position.copy(c);

      floor.position.set(c.x, -742, 0);

      rail.position.set(c.x, V.railY, -10);
      const m = new THREE.Matrix4();
      let i = 0;
      for (let x = c.x - 4500; x < c.x + 4500 && i < 140; x += 72, i++) {
        m.makeTranslation(Math.round(x / 72) * 72, V.railY + 4, -3.5);
        bolts.setMatrixAt(i, m);
      }
      bolts.count = i;
      bolts.instanceMatrix.needsUpdate = true;

      const pileTop = toWorld(0, V.ty + 372 * k).y;
      if (!V.portrait) {
        const bodyH = Math.max(218 * k, Math.min(170, vh * 0.42)) / k;
        V.fitH = bodyH;
        V.fitW = bodyH * 2.5;
        V.target.set(c.x, V.railY - 48 * Math.min(1, bodyH / 218) - bodyH / 2, 70);
      } else {
        const gapTop = V.railY - 40;
        const gapBot = pileTop + 30;
        V.target.set(c.x, (gapTop + gapBot) / 2 + 10, 70);
        V.fitW = (vw * (vw < 360 ? 0.93 : 0.86)) / k;
        V.fitH = Math.min(V.fitW * 0.62, (gapTop - gapBot) * 0.8);
      }
      for (const b of CONTAINERS) {
        b.s = Math.min(V.fitW / b.L, V.fitH / b.H);
      }

      renderer.setSize(vw, vh, false);
      const pr = renderer.getPixelRatio();
      shadowCut.value = (vh - V.wordTop) * pr;
      shadowFade.value = 14 * pr;
      if (state.open) {
        placeOpen(state.open);
        placeCard(state.open);
        pillAway(state.open);
      }
      updateCrane();
    }

    /* ---------- tween engine ---------- */
    const tweens = [];
    const E = {
      outQuad: (t) => 1 - (1 - t) * (1 - t),
      inQuad: (t) => t * t,
      outCubic: (t) => 1 - Math.pow(1 - t, 3),
      inOutQuad: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
      inOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    };
    function tween(dur, fn, ease = E.outQuad) {
      return new Promise((res) => {
        if (disposed || REDUCED || dur <= 0) {
          fn(1);
          res();
          return;
        }
        tweens.push({ t0: performance.now(), dur: dur * 1000, fn, ease, res });
      });
    }
    const wait = (s) =>
      disposed || REDUCED
        ? Promise.resolve()
        : new Promise((r) => {
            const id = setTimeout(r, s * 1000);
            timers.push(id);
          });

    const tmp = new THREE.Vector3();
    function attachPoint(b) {
      return b.g.localToWorld(tmp.set(0, b.H / 2, 0)).clone();
    }
    function updateCrane() {
      trolley.position.set(state.trolleyX, V.railY - 6, 6);
      const topY = V.railY - TROLLEY_DROP;
      let spY;
      if (state.held) {
        const a = attachPoint(state.held);
        spY = a.y;
        state.trolleyX = a.x;
        trolley.position.x = a.x;
      } else {
        spY = topY - state.cableLen - SPREADER_H;
      }
      spreader.position.set(state.trolleyX, spY, 6);
      const len = Math.max(1, topY - (spY + SPREADER_H));
      cable.scale.y = len;
      cable.position.set(state.trolleyX, topY - len / 2, 6);
      cable.visible = len > 2;
    }

    function targetQuat() {
      return new THREE.Quaternion();
    }
    function placeOpen(b) {
      b.g.position.copy(V.target);
      b.g.quaternion.copy(targetQuat());
      b.g.scale.setScalar(b.s);
    }
    function setDoors(b, a) {
      const th = THREE.MathUtils.degToRad(V.portrait ? 98 : 122) * a;
      b.doorL.rotation.y = th;
      b.doorR.rotation.y = -th;
      b.open = a;
      b.labelMesh.material.opacity = Math.max(0, 1 - a * 8);
      b.labelMesh.visible = b.labelMesh.material.opacity > 0.01;
    }

    function cardHTML(c) {
      let h = `<div class="eb">${c.eb}</div><h2>${c.h}</h2>`;
      if (c.p) h += `<p>${c.p}</p>`;
      if (c.chips) {
        h += `<div class="chips">${c.chips.map((x) => `<span>${x}</span>`).join('')}</div>`;
      }
      if (c.mail || c.scrollTo || c.routeTo) {
        h += '<div class="actions">';
        if (c.scrollTo) {
          h += `<button type="button" class="mail" data-scroll="${c.scrollTo}">${c.cta}</button>`;
        } else if (c.routeTo) {
          h += `<button type="button" class="mail" data-route="${c.routeTo}">${c.cta}</button>`;
        }
        if (c.mail) {
          h += `<a class="ghost-btn" href="mailto:${c.mail}">${c.mail}</a>`;
        }
        h += '</div>';
      }
      return h;
    }

    const proj = new THREE.Vector3();
    function placeCard(b) {
      const g = new THREE.Group();
      g.position.copy(V.target);
      g.quaternion.copy(targetQuat());
      g.scale.setScalar(b.s);
      g.updateMatrixWorld();
      const pts = [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].map(([sx, sy]) => {
        proj
          .set(sx * (b.L / 2 - b.F), sy * (b.H / 2 - b.F), -b.D / 2 + b.T)
          .applyMatrix4(g.matrixWorld)
          .project(camera);
        return [(proj.x * 0.5 + 0.5) * V.vw, (-proj.y * 0.5 + 0.5) * V.vh];
      });
      const xs = pts.map((p) => p[0]);
      const ys = pts.map((p) => p[1]);
      const x0 = Math.min(...xs);
      const x1 = Math.max(...xs);
      const y0 = Math.min(...ys);
      const y1 = Math.max(...ys);
      Object.assign(cardEl.style, {
        left: `${x0}px`,
        top: `${y0}px`,
        width: `${x1 - x0}px`,
        height: `${y1 - y0}px`,
      });
      const cs = Math.min((y1 - y0) / 200, (x1 - x0) / 480);
      cardEl.style.setProperty('--c', `${cs}px`);
      cardEl.classList.toggle('tight', y1 - y0 < 112);
    }

    function poseOf(d, o) {
      const p = d.homeP.clone();
      p.y -= o.dy;
      const q = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(d.rot[0] + (o.drx || 0), d.rot[1], d.rot[2] + (o.drz || 0), 'XYZ')
      );
      return { p, q };
    }

    function settleDependents(b) {
      for (const [id, o] of SUPPORTS[b.id] || []) {
        const d = CONTAINERS.find((c) => c.id === id);
        if (!d || d === state.held) continue;
        const { p, q } = poseOf(d, o);
        const p0 = d.g.position.clone();
        const q0 = d.g.quaternion.clone();
        d.dropped = true;
        const idT = setTimeout(
          () => {
            tween(
              0.38,
              (t) => {
                d.g.position.lerpVectors(p0, p, t);
                d.g.quaternion.slerpQuaternions(q0, q, t);
              },
              E.inQuad
            ).then(() =>
              tween(
                0.18,
                (t) => {
                  d.g.position.y = p.y + Math.sin(t * Math.PI) * (1 - t) * 4;
                },
                (t) => t
              )
            );
          },
          REDUCED ? 0 : 120
        );
        timers.push(idT);
      }
    }

    function restoreDependents(b) {
      for (const [id] of SUPPORTS[b.id] || []) {
        const d = CONTAINERS.find((c) => c.id === id);
        if (!d || !d.dropped) continue;
        d.dropped = false;
        const p0 = d.g.position.clone();
        const q0 = d.g.quaternion.clone();
        tween(
          0.3,
          (t) => {
            d.g.position.lerpVectors(p0, d.homeP, t);
            d.g.quaternion.slerpQuaternions(q0, d.homeQ, t);
          },
          E.outQuad
        );
      }
    }

    function pillAway(b) {
      const was = b.open;
      setDoors(b, 1);
      b.g.updateMatrixWorld(true);
      let L = 1e9;
      let R = -1e9;
      let T = 1e9;
      let B = -1e9;
      const v = new THREE.Vector3();
      b.g.traverse((o) => {
        if (!o.isMesh) return;
        o.geometry.computeBoundingBox();
        const bb = o.geometry.boundingBox;
        for (const x of [bb.min.x, bb.max.x]) {
          for (const y of [bb.min.y, bb.max.y]) {
            for (const z of [bb.min.z, bb.max.z]) {
              v.set(x, y, z);
              o.localToWorld(v).project(camera);
              const sx = (v.x * 0.5 + 0.5) * V.vw;
              const sy = (-v.y * 0.5 + 0.5) * V.vh;
              L = Math.min(L, sx);
              R = Math.max(R, sx);
              T = Math.min(T, sy);
              B = Math.max(B, sy);
            }
          }
        }
      });
      setDoors(b, was);
      const p = pillEl.getBoundingClientRect();
      pillEl.classList.toggle('away', L < p.right && R > p.left && T < p.bottom && B > p.top);
    }

    function castShadows(b, on) {
      b.g.traverse((o) => {
        if (o.isMesh) o.castShadow = on;
      });
    }

    function swingOut() {
      if (REDUCED) return;
      tween(
        0.7,
        (t) => {
          state.swing = 0.03 * Math.sin(t * Math.PI * 3) * (1 - t);
        },
        (t) => t
      ).then(() => {
        state.swing = 0;
      });
    }

    async function pickUp(b) {
      b.g.updateMatrixWorld();
      const a = attachPoint(b);
      const x0 = state.trolleyX;
      const d = Math.abs(a.x - x0);
      if (d > 1) {
        await tween(
          0.22 + d / 2600,
          (t) => {
            state.trolleyX = x0 + (a.x - x0) * t;
          },
          E.inOutCubic
        );
      }
      const topY = V.railY - TROLLEY_DROP;
      const L0 = state.cableLen;
      const L1 = Math.max(10, topY - a.y - SPREADER_H);
      await tween(
        0.36,
        (t) => {
          state.cableLen = L0 + (L1 - L0) * t;
        },
        E.outQuad
      );
      await wait(0.08);
      state.held = b;
      castShadows(b, false);
      settleDependents(b);
      const p0 = b.homeP.clone();
      const q0 = b.homeQ.clone();
      const q1 = targetQuat();
      await tween(
        0.55,
        (t) => {
          b.g.position.lerpVectors(p0, V.target, t);
          b.g.quaternion.slerpQuaternions(q0, q1, t);
          b.g.scale.setScalar(1 + (b.s - 1) * t);
        },
        E.outQuad
      );
      swingOut();
      await wait(0.05);
      if (disposed) return;
      placeCard(b);
      pillAway(b);
      cardEl.innerHTML = cardHTML(b.card);
      const onTimer = setTimeout(() => cardEl.classList.add('on'), REDUCED ? 0 : 150);
      timers.push(onTimer);
      await tween(0.42, (t) => setDoors(b, t), E.outCubic);
    }

    async function closeAndLower(b) {
      cardEl.classList.remove('on');
      pillEl.classList.remove('away');
      await tween(0.17, (t) => setDoors(b, 1 - t), E.inQuad);
      await wait(0.06);
      const p0 = b.g.position.clone();
      const q0 = b.g.quaternion.clone();
      const s0 = b.g.scale.x;
      const restTimer = setTimeout(() => restoreDependents(b), REDUCED ? 0 : 240);
      timers.push(restTimer);
      await tween(
        0.42,
        (t) => {
          b.g.position.lerpVectors(p0, b.homeP, t);
          b.g.quaternion.slerpQuaternions(q0, b.homeQ, t);
          b.g.scale.setScalar(s0 + (1 - s0) * t);
        },
        E.inOutQuad
      );
      await tween(
        0.2,
        (t) => {
          b.g.position.y = b.homeP.y + Math.sin(t * Math.PI) * (1 - t) * 5;
        },
        (t) => t
      );
      b.g.position.copy(b.homeP);
      castShadows(b, true);
      state.held = null;
      const topY = V.railY - TROLLEY_DROP;
      const L0 = topY - attachPoint(b).y - SPREADER_H;
      state.cableLen = L0;
      await tween(
        0.3,
        (t) => {
          state.cableLen = L0 + (118 - L0) * t;
        },
        E.outQuad
      );
    }

    async function handle(b) {
      if (state.open === b) {
        await closeAndLower(b);
        state.open = null;
        return;
      }
      if (state.open) {
        const o = state.open;
        state.open = null;
        await closeAndLower(o);
      }
      await pickUp(b);
      state.open = b;
    }

    async function request(b) {
      if (disposed) return;
      if (state.busy) {
        state.pending = b;
        return;
      }
      state.busy = true;
      try {
        await handle(b);
      } finally {
        state.busy = false;
      }
      if (!disposed && state.pending !== undefined) {
        const p = state.pending;
        state.pending = undefined;
        if (p) request(p);
      }
    }

    /* ---------- picking & card CTA clicks ---------- */
    const ray = new THREE.Raycaster();
    const ptr = new THREE.Vector2();
    function hit(e) {
      const r = canvas.getBoundingClientRect();
      ptr.set(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        -((e.clientY - r.top) / r.height) * 2 + 1
      );
      ray.setFromCamera(ptr, camera);
      const h = ray.intersectObjects(
        CONTAINERS.map((b) => b.g),
        true
      )[0];
      return h ? h.object.userData.box : null;
    }

    const onPointerMove = (e) => {
      canvas.style.cursor = hit(e) ? 'pointer' : 'default';
    };
    const onCanvasClick = (e) => {
      const b = hit(e);
      if (b) request(b);
    };
    const onCardClick = (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const scrollSelector = btn.getAttribute('data-scroll');
      const route = btn.getAttribute('data-route');
      if (scrollSelector) {
        document.querySelector(scrollSelector)?.scrollIntoView({ behavior: 'smooth' });
      } else if (route) {
        navigate(route);
      }
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('click', onCanvasClick);
    cardEl.addEventListener('click', onCardClick);

    /* ---------- boot ---------- */
    const swingQ = new THREE.Quaternion();
    const zAxis = new THREE.Vector3(0, 0, 1);

    function frame(now) {
      if (disposed) return;
      for (let i = tweens.length - 1; i >= 0; i--) {
        const tw = tweens[i];
        const p = Math.min(1, (now - tw.t0) / tw.dur);
        tw.fn(tw.ease(p));
        if (p >= 1) {
          tweens.splice(i, 1);
          tw.res();
        }
      }
      if (state.open && state.held === state.open && !tweens.length && state.swing === 0) {
        state.open.g.quaternion.identity();
      }
      if (state.held && state.swing) {
        swingQ.setFromAxisAngle(zAxis, state.swing);
        state.held.g.quaternion.copy(targetQuat()).multiply(swingQ);
      }
      updateCrane();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(frame);
    }

    const ro = new ResizeObserver(layout);
    ro.observe(stage);
    window.addEventListener('resize', layout);

    Promise.all([
      document.fonts.load('900 40px "Archivo X"').catch(() => {}),
      document.fonts.load('800 20px "Manrope"').catch(() => {}),
      document.fonts.load('italic 20px "Instrument Serif"').catch(() => {}),
    ]).then(() => {
      if (disposed) return;
      CONTAINERS.forEach(makeContainer);
      menuEl.innerHTML = '';
      CONTAINERS.forEach((b) => {
        const bt = document.createElement('button');
        bt.type = 'button';
        bt.textContent = `Open ${b.label.join(' ').toLowerCase()}`;
        bt.addEventListener('click', () => request(b));
        menuEl.appendChild(bt);
      });
      layout();
      rafId = requestAnimationFrame(frame);

      if (!REDUCED && wordEl.animate) {
        [wordEl, pillEl, eyebrowEl].forEach((el, i) => {
          if (!el) return;
          const big = el === wordEl;
          el.animate(
            [
              { opacity: 0, transform: big ? 'translateY(18%)' : 'translateY(12px)' },
              { opacity: 1, transform: 'none' },
            ],
            {
              duration: big ? 1100 : 850,
              delay: 120 + i * 70,
              easing: 'cubic-bezier(.22,1,.36,1)',
              fill: 'backwards',
            }
          );
        });
      }
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      timers.forEach(clearTimeout);
      ro.disconnect();
      window.removeEventListener('resize', layout);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('click', onCanvasClick);
      cardEl.removeEventListener('click', onCardClick);
      menuEl.innerHTML = '';
      renderer.dispose();
    };
  }, [navigate]);

  return (
    <section
      id="home"
      ref={stageRef}
      className="depot-stage relative h-[100svh] min-h-[600px] w-full overflow-hidden"
    >
      <div className="depot-word" aria-hidden="true">
        <span ref={wordRef}>PORTFOLIO</span>
      </div>

      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-[2] block h-full w-full touch-manipulation"
        aria-label="Interactive 3D shipping containers for Dheeraj's portfolio. Click any container to open it."
      />

      <div ref={pillRef} className="depot-pill">
        Pick a container ↓
      </div>
      <div ref={eyebrowRef} className="depot-eyebrow">
        Dheeraj’s Depot · 8 Containers · 2026
      </div>

      <div ref={cardRef} className="depot-card" aria-live="polite" />

      <div ref={menuRef} className="sr-only" />
    </section>
  );
}
