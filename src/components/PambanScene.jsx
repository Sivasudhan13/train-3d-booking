import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { COACHES, perCoach, berthKind, bayOf, isBerthTaken } from '../constants';

export default function PambanScene({
  step,
  cur,
  sel,
  inside,
  seatWin,
  toilet,
  ride,
  film,
  lv,
  opt,
  booked,
  playing,
  liftTrigger,
  resetOrbitTrigger,
  onSelectCoach,
  onToggleBerth,
  onEnterWindowSeat,
  onLiftStatusChange,
  onHorn,
}) {
  const containerRef = useRef(null);
  const [webglError, setWebglError] = useState(false);

  const stateRef = useRef({
    step,
    cur,
    sel,
    inside,
    seatWin,
    toilet,
    ride,
    film,
    lv,
    opt,
    booked,
    playing,
    onSelectCoach,
    onToggleBerth,
    onEnterWindowSeat,
    onLiftStatusChange,
    onHorn,
  });

  stateRef.current = {
    step,
    cur,
    sel,
    inside,
    seatWin,
    toilet,
    ride,
    film,
    lv,
    opt,
    booked,
    playing,
    onSelectCoach,
    onToggleBerth,
    onEnterWindowSeat,
    onLiftStatusChange,
    onHorn,
  };

  const hooksRef = useRef({
    sync: null,
    apply: null,
    liftStart: null,
    resetOrbit: null,
  });

  useEffect(() => {
    const view = containerRef.current;
    if (!view) return;

    let animId = 0;
    let ro = null;
    let renderer = null;

    try {
      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 500);
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      view.appendChild(renderer.domElement);
      scene.fog = new THREE.Fog(0xcfeaf3, 40, 140);
      scene.add(new THREE.HemisphereLight(0xffffff, 0x3a6070, 1));
      const sun = new THREE.DirectionalLight(0xfff0d0, 0.5);
      sun.position.set(5, 10, 8);
      scene.add(sun);

      const box = (w, h, d, col, x, y, z, par = scene) => {
        const m = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, d),
          new THREE.MeshLambertMaterial({ color: col })
        );
        m.position.set(x, y, z);
        par.add(m);
        return m;
      };

      const tex = (n, draw) => {
        const c = document.createElement('canvas');
        c.width = c.height = n;
        draw(c.getContext('2d'), n);
        const t = new THREE.CanvasTexture(c);
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        return t;
      };

      const ripple = tex(256, (g, n) => {
        g.fillStyle = '#b9d4d8';
        g.fillRect(0, 0, n, n);
        for (let i = 0; i < 650; i++) {
          g.strokeStyle = i % 3 ? 'rgba(40,90,110,.3)' : 'rgba(255,255,255,.7)';
          g.lineWidth = 1 + (i % 2);
          const x = Math.random() * n;
          const y = Math.random() * n;
          const w = 6 + Math.random() * 16;
          g.beginPath();
          g.moveTo(x, y);
          g.quadraticCurveTo(x + w / 2, y - 3, x + w, y);
          g.stroke();
        }
      });
      ripple.repeat.set(24, 16);

      const seaGeo = new THREE.PlaneGeometry(400, 280, 110, 80);
      seaGeo.rotateX(-Math.PI / 2);
      const sea = new THREE.Mesh(
        seaGeo,
        new THREE.MeshPhongMaterial({
          color: 0x1b8c9e,
          map: ripple,
          specular: 0xbfefff,
          shininess: 70,
        })
      );
      sea.position.y = -4.6;
      scene.add(sea);

      const foam = [];
      for (let x = -96; x <= 96; x += 6) {
        const f = new THREE.Mesh(
          new THREE.RingGeometry(1.3, 2.1, 20),
          new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4 })
        );
        f.rotation.x = -Math.PI / 2;
        f.position.set(x, -4.2, 0);
        scene.add(f);
        foam.push(f);
      }

      const swell = (t) => {
        const v = seaGeo.attributes.position;
        const k = t / 1000;
        for (let i = 0; i < v.count; i++) {
          const x = v.getX(i);
          const z = v.getZ(i);
          v.setY(
            i,
            Math.sin(x * 0.35 + k * 1.4) * 0.22 +
              Math.sin(z * 0.5 + k * 1.9) * 0.16 +
              Math.sin((x + z) * 0.9 + k * 2.6) * 0.07
          );
        }
        v.needsUpdate = true;
        seaGeo.computeVertexNormals();
        ripple.offset.set(k * 0.012, k * 0.02);
        foam.forEach((f, i) => f.scale.setScalar(1 + Math.sin(k * 2 + i) * 0.12));
      };
      swell(0);

      // Pamban Bridge structure (extended approach track so train reaches lift bridge after ~30s)
      box(181, 0.4, 3.4, 0x9a948a, -69.5, -0.2, 0);
      box(67, 0.4, 3.4, 0x9a948a, 66.5, -0.2, 0);
      for (let x = -156; x <= 96; x += 6) {
        if (x > 21 && x < 33) continue;
        box(1.3, 4.6, 2.6, 0xbdb3a1, x, -2.7, 0);
        box(2, 0.5, 3.8, 0x8d8576, x, -0.6, 0);
      }
      [-0.7, 0.7].forEach((z) => {
        box(181, 0.1, 0.12, 0x3a3330, -69.5, 0.05, z);
        box(67, 0.1, 0.12, 0x3a3330, 66.5, 0.05, z);
      });
      for (let x = -150; x < 60; x += 1.2) {
        if (x < 21 || x > 33) box(0.3, 0.08, 2.2, 0x5c4a3a, x, 0, 0);
      }

      const span = new THREE.Group();
      scene.add(span);
      box(12, 0.4, 3.4, 0x8a9399, 27, -0.2, 0, span);
      [-0.7, 0.7].forEach((z) => box(12, 0.1, 0.12, 0x3a3330, 27, 0.05, z, span));
      for (let x = 21.6; x < 33; x += 1.2) box(0.3, 0.08, 2.2, 0x5c4a3a, x, 0, 0, span);
      [-1.8, 1.8].forEach((z) => {
        box(12, 0.25, 0.2, 0xc9472f, 27, 0.5, z, span);
        for (let x = 21.5; x <= 33; x += 1.83) {
          const d = box(0.14, 1.3, 0.14, 0xc9472f, x, 0.1, z, span);
          d.rotation.z = (Math.round((x - 21.5) / 1.83) % 2 ? 1 : -1) * 0.6;
        }
      });
      [20.4, 33.6].forEach((x) => {
        [-2.2, 2.2].forEach((z) => box(0.6, 19, 0.6, 0xd9d5cc, x, 4.8, z));
        box(1.4, 1.2, 5.2, 0xc9472f, x, 14.5, 0);
      });

      const train = new THREE.Group();
      scene.add(train);
      const spin = [];
      const mat = (c, sh = 40) =>
        new THREE.MeshPhongMaterial({ color: c, shininess: sh, specular: 0x444444 });
      const cyl = (rad, len, col, x, y, z, par, axis = 'z') => {
        const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len, 18), mat(col, 70));
        if (axis === 'z') m.rotation.x = Math.PI / 2;
        if (axis === 'x') m.rotation.z = Math.PI / 2;
        m.position.set(x, y, z);
        par.add(m);
        return m;
      };
      const wheels = (g) => {
        [-2.6, 2.6].forEach((c) => {
          [-0.55, 0.55].forEach((dx) =>
            [-0.75, 0.75].forEach((z) => {
              const w = new THREE.Group();
              w.position.set(c + dx, 0.45, z);
              g.add(w);
              spin.push(w);
              cyl(0.36, 0.14, 0x2b2b2b, 0, 0, 0, w);
              cyl(0.25, 0.17, 0x6d6f72, 0, 0, 0, w);
              box(0.4, 0.06, 0.2, 0x2b2b2b, 0, 0, 0, w);
              box(0.06, 0.4, 0.2, 0x2b2b2b, 0, 0, 0, w);
            })
          );
          [-0.92, 0.92].forEach((z) => {
            box(1.8, 0.14, 0.08, 0x23272a, c, 0.58, z, g);
            [-0.55, 0.55].forEach((dx) => box(0.2, 0.2, 0.12, 0x3b3f42, c + dx, 0.45, z, g));
            [-0.12, 0, 0.12].forEach((o) => cyl(0.1, 0.04, 0x9a9da0, c, 0.45 + o, z, g, 'y'));
          });
        });
      };

      const lab = (text, w, h, px, py, pz, par, bg, fg) => {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = Math.round((256 * h) / w);
        const g = c.getContext('2d');
        g.fillStyle = bg;
        g.fillRect(0, 0, 256, c.height);
        g.fillStyle = fg;
        g.font = `bold ${Math.round(c.height * 0.72)}px sans-serif`;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(text, 128, c.height / 2);
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c) })
        );
        m.position.set(px, py, pz);
        par.add(m);
      };

      const roof = (len, px, y, par) => {
        const m = new THREE.Mesh(
          new THREE.CylinderGeometry(1.22, 1.22, len, 20, 1, false, 0, Math.PI),
          new THREE.MeshLambertMaterial({ color: 0x8d959b })
        );
        m.rotation.z = Math.PI / 2;
        m.scale.x = 0.45;
        m.position.set(px, y, 0);
        par.add(m);
        return m;
      };

      const side = (name) => {
        const c = document.createElement('canvas');
        c.width = 1024;
        c.height = 230;
        const g = c.getContext('2d');
        const f = (col, x, y, w, h) => {
          g.fillStyle = col;
          g.fillRect(x, y, w, h);
        };
        f('#1d4e9e', 0, 0, 1024, 230);
        f('#9ec9e8', 0, 42, 1024, 92);
        f('#f2c230', 0, 172, 1024, 8);
        f('#f2c230', 0, 14, 1024, 4);
        for (let x = 130; x < 880; x += 84) {
          f('#d5dade', x - 4, 52, 70, 66);
          f('#122330', x, 56, 62, 58);
          f('rgba(160,210,235,.35)', x, 56, 62, 20);
          g.fillStyle = '#c5cbd0';
          for (let y = 66; y < 112; y += 11) g.fillRect(x, y, 62, 3);
          f('#d5dade', x + 30, 56, 3, 58);
        }
        [26, 926].forEach((x) => {
          f('#0f2f66', x - 4, 26, 80, 204);
          f('#1a468f', x, 30, 72, 196);
          f('#122330', x + 14, 52, 44, 58);
          f('#e8e8e8', x - 12, 60, 4, 120);
          f('#e8e8e8', x + 80, 60, 4, 120);
        });
        g.textAlign = 'center';
        f('#f2c230', 402, 138, 220, 30);
        g.fillStyle = '#10233f';
        g.font = 'bold 24px sans-serif';
        g.fillText(name, 512, 161);
        g.fillStyle = '#fff';
        g.font = 'bold 20px sans-serif';
        g.fillText(`SR 26${name.length}47`, 190, 160);
        g.fillText('MS - RMM', 830, 160);
        for (let x = 8; x < 1024; x += 21) {
          f('rgba(255,255,255,.3)', x, 30, 3, 3);
          f('rgba(0,0,0,.35)', x, 190, 3, 3);
        }
        for (let x = 120; x < 900; x += 168) f('rgba(0,0,0,.18)', x, 0, 2, 230);
        const d = g.createLinearGradient(0, 180, 0, 230);
        d.addColorStop(0, 'rgba(90,60,35,0)');
        d.addColorStop(1, 'rgba(90,60,35,.55)');
        g.fillStyle = d;
        g.fillRect(0, 180, 1024, 50);
        const t = new THREE.CanvasTexture(c);
        t.anisotropy = 4;
        return t;
      };

      const body = (len, col, par) => {
        const h = new THREE.Shape();
        h.moveTo(-1.2, 0.9);
        h.lineTo(1.2, 0.9);
        h.lineTo(1.2, 2.65);
        h.quadraticCurveTo(1.05, 3.25, 0, 3.3);
        h.quadraticCurveTo(-1.05, 3.25, -1.2, 2.65);
        h.closePath();
        const m = new THREE.Mesh(
          new THREE.ExtrudeGeometry(h, { depth: len, bevelEnabled: false, curveSegments: 14 }),
          [mat(0x1d4e9e), mat(col, 60)]
        );
        m.rotation.y = Math.PI / 2;
        m.position.x = -len / 2;
        par.add(m);
        return m;
      };

      const cars = COACHES.map((c, i) => {
        const g = new THREE.Group();
        const shell = new THREE.Group();
        g.position.x = -i * 8.5;
        train.add(g);
        g.add(shell);
        const hit = [body(7.9, 0x1d4e9e, shell)];
        const map = side(c[0]);
        [1, -1].forEach((d) => {
          const m = new THREE.Mesh(
            new THREE.PlaneGeometry(7.9, 1.77),
            new THREE.MeshPhongMaterial({ map, shininess: 45 })
          );
          m.position.set(0, 1.785, d * 1.212);
          if (d < 0) m.rotation.y = Math.PI;
          shell.add(m);
          hit.push(m);
        });
        box(7.7, 0.12, 1.3, 0x8d959b, 0, 3.28, 0, shell);
        for (let x = -3; x <= 3; x += 1.2) cyl(0.16, 0.1, 0x6f767b, x, 3.36, 0, shell, 'y');
        hit.forEach((m) => (m.userData.coach = i));
        box(8, 0.2, 2.3, 0x252b30, 0, 0.8, 0, g);
        cyl(0.28, 2.2, 0x23272a, 0, 0.58, 0.55, g, 'x');
        box(1.5, 0.45, 0.8, 0x2c3135, 0.2, 0.55, -0.55, g);
        box(0.55, 2, 1.7, 0x151515, 4.22, 1.9, 0, g);
        [-0.7, 0.7].forEach((z) => cyl(0.12, 0.5, 0x55585b, 4.25, 0.9, z, g, 'x'));
        wheels(g);
        return { g, shell, hit };
      });

      // Locomotive WDM 3A
      const eng = new THREE.Group();
      eng.position.x = 8;
      train.add(eng);
      const paint = (w, h, draw) => {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        draw(c.getContext('2d'));
        return new THREE.CanvasTexture(c);
      };
      const panel = (map, w, h, x, y, z, ry = 0) => {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshPhongMaterial({ map, shininess: 50 })
        );
        m.position.set(x, y, z);
        m.rotation.y = ry;
        eng.add(m);
      };
      const hood = paint(1024, 300, (g) => {
        g.fillStyle = '#7a1f24';
        g.fillRect(0, 0, 1024, 300);
        g.fillStyle = '#f2c230';
        g.fillRect(0, 190, 1024, 42);
        for (let x = 8; x < 1024; x += 102) {
          g.strokeStyle = '#3b0d10';
          g.lineWidth = 4;
          g.strokeRect(x, 20, 92, 260);
          g.fillStyle = '#2a080b';
          for (let y = 36; y < 150; y += 12) g.fillRect(x + 10, y, 72, 5);
          g.fillStyle = '#c9cdd0';
          g.fillRect(x + 76, 165, 6, 18);
        }
        const d = g.createLinearGradient(0, 220, 0, 300);
        d.addColorStop(0, 'rgba(20,10,5,0)');
        d.addColorStop(1, 'rgba(20,10,5,.65)');
        g.fillStyle = d;
        g.fillRect(0, 220, 1024, 80);
      });
      const cab = paint(256, 340, (g) => {
        g.fillStyle = '#7a1f24';
        g.fillRect(0, 0, 256, 340);
        g.fillStyle = '#f2c230';
        g.fillRect(0, 230, 256, 45);
        [20, 136].forEach((x) => {
          g.fillStyle = '#ddd';
          g.fillRect(x - 5, 45, 110, 110);
          g.fillStyle = '#14303f';
          g.fillRect(x, 50, 100, 100);
          g.fillStyle = 'rgba(180,220,240,.4)';
          g.fillRect(x, 50, 100, 28);
        });
        g.fillStyle = '#fff';
        g.font = 'bold 30px sans-serif';
        g.textAlign = 'center';
        g.fillText('WDM 3A 14127', 128, 215);
      });
      const nose = paint(256, 180, (g) => {
        g.fillStyle = '#f2c230';
        g.fillRect(0, 0, 256, 180);
        g.fillStyle = '#7a1f24';
        for (let x = -200; x < 300; x += 56) {
          g.beginPath();
          g.moveTo(x, 180);
          g.lineTo(x + 28, 180);
          g.lineTo(x + 128, 80);
          g.lineTo(x + 100, 80);
          g.fill();
        }
        g.fillStyle = '#111';
        g.font = 'bold 40px sans-serif';
        g.textAlign = 'center';
        g.fillText('14127', 128, 55);
      });

      box(7.8, 0.22, 2.4, 0x1d1f21, 0, 0.92, 0, eng);
      box(4.3, 1.35, 1.5, 0x7a1f24, -1.2, 1.7, 0, eng);
      roof(4.3, -1.2, 2.37, eng).scale.set(0.3, 1, 0.63);
      [1, -1].forEach((d) => panel(hood, 4.3, 1.3, -1.2, 1.69, d * 0.756, d < 0 ? Math.PI : 0));
      box(1.6, 2.1, 2.3, 0x7a1f24, 1.75, 2.08, 0, eng);
      roof(1.75, 1.75, 3.12, eng).scale.z = 0.95;
      [1, -1].forEach((d) => panel(cab, 1.6, 2.1, 1.75, 2.08, d * 1.156, d < 0 ? Math.PI : 0));
      [-0.55, 0.55].forEach((z) => box(0.04, 0.5, 0.8, 0x14303f, 2.56, 2.75, z, eng));
      box(1.2, 1.25, 1.7, 0x7a1f24, 3.15, 1.66, 0, eng);
      panel(nose, 1.7, 1.2, 3.756, 1.64, 0, Math.PI / 2);
      cyl(0.17, 0.12, 0xfff6c0, 3.8, 2.42, 0, eng, 'x');
      [-0.6, 0.6].forEach((z) => {
        cyl(0.09, 0.08, 0xfff6c0, 3.8, 2.1, z, eng, 'x');
        cyl(0.07, 0.35, 0x8b8f93, 4, 0.92, z, eng, 'x');
        cyl(0.2, 0.08, 0x555a5e, 4.2, 0.92, z, eng, 'x');
      });
      for (let i = 0; i < 4; i++) {
        box(0.06, 0.08, 2.2 - i * 0.1, 0xf2c230, 3.95 + i * 0.04, 0.66 - i * 0.14, 0, eng);
      }
      [-1.15, 1.15].forEach((z) => {
        box(4.8, 0.04, 0.04, 0xf5f5f5, -1.35, 1.82, z, eng);
        for (let x = -3.7; x <= 1; x += 0.78) box(0.035, 0.8, 0.035, 0xf5f5f5, x, 1.43, z, eng);
        [0.55, 0.3].forEach((y) => box(0.6, 0.04, 0.28, 0x777777, 2.9, y, z, eng));
        [2.5, 3.7].forEach((x) => box(0.035, 1.1, 0.035, 0xf5f5f5, x, 1.6, z, eng));
      });
      [-2.6, -1.2, 0.1].forEach((x) => {
        cyl(0.45, 0.1, 0x2c2f32, x, 2.67, 0, eng, 'y');
        for (let j = 0; j < 3; j++) {
          const f = box(0.8, 0.02, 0.07, 0x777b7e, x, 2.73, 0, eng);
          f.rotation.y = j * 1.05;
        }
      });
      cyl(0.18, 0.35, 0x222222, 0.65, 2.8, 0, eng, 'y');
      [-0.2, 0.2].forEach((z) => cyl(0.07, 0.4, 0xc9ccce, 2.1, 3.45, z, eng, 'x'));
      cyl(0.45, 2.3, 0x23272a, 0, 0.55, 0, eng, 'x');
      wheels(eng);
      [-2.6, 2.6].forEach((c) =>
        [-0.75, 0.75].forEach((z) => {
          const w = new THREE.Group();
          w.position.set(c, 0.45, z);
          eng.add(w);
          spin.push(w);
          cyl(0.25, 0.17, 0x6d6f72, 0, 0, 0, w);
          box(0.4, 0.06, 0.2, 0x2b2b2b, 0, 0, 0, w);
        })
      );

      const puffs = Array.from({ length: 14 }, () => {
        const m = new THREE.Mesh(
          new THREE.SphereGeometry(0.35, 10, 8),
          new THREE.MeshLambertMaterial({ color: 0x777d82, transparent: true })
        );
        scene.add(m);
        return m;
      });

      const room = new THREE.Group();
      const lid = new THREE.Group();
      const lidEnds = new THREE.Group();
      let berths = [];
      const fans = [];
      const breathers = [];
      let built = -1;

      const person = (n, s, t) => {
        const g = new THREE.Group();
        const skin = [0xb97a55, 0x9c6644, 0xcf9a70][n % 3];
        const shirt = [0x9e2a2b, 0x2d6a4f, 0xc77d0e, 0x6a3d8f, 0x1d6f87][n % 5];
        const pant = [0x2b3448, 0x4d3d30][n % 2];
        const hair = 0x120c09;
        const woman = n % 2 === 1;
        const soft = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75 });
        const ball = (rad, col, x, y, z, par = g, sc) => {
          const m = new THREE.Mesh(new THREE.SphereGeometry(rad, 20, 16), soft(col));
          m.position.set(x, y, z);
          if (sc) m.scale.set(...sc);
          par.add(m);
          return m;
        };
        const limb = (a, b, r1, r2, col, par = g) => {
          const u = new THREE.Vector3(...a);
          const v = new THREE.Vector3(...b);
          const d = v.clone().sub(u);
          const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, d.length(), 14), soft(col));
          m.position.copy(u).addScaledVector(d, 0.5);
          m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
          par.add(m);
          ball(r1, col, ...a, par);
          ball(r2, col, ...b, par);
        };
        const torso = () => {
          const m = new THREE.Mesh(
            new THREE.LatheGeometry(
              [
                [0, 0],
                [0.1, 0],
                [0.085, 0.12],
                [0.12, 0.26],
                [0.105, 0.33],
                [0.035, 0.37],
                [0, 0.37],
              ].map((q) => new THREE.Vector2(...q)),
              20
            ),
            soft(shirt)
          );
          m.scale.z = 0.68;
          g.add(m);
          return m;
        };
        const head = () => {
          const h = new THREE.Group();
          g.add(h);
          ball(0.085, skin, 0, 0, 0, h, [0.95, 1.15, 1]);
          ball(0.092, hair, 0, 0.022, -0.018, h, [1, 1.08, 1]);
          [-0.03, 0.03].forEach((x) => {
            ball(0.009, 0x1a120e, x, 0.008, 0.082, h);
            box(0.028, 0.006, 0.008, hair, x, 0.032, 0.083, h);
          });
          ball(0.014, skin, 0, -0.018, 0.087, h);
          box(0.035, 0.007, 0.008, 0x7a3b34, 0, -0.05, 0.079, h);
          [-0.083, 0.083].forEach((x) => ball(0.018, skin, x, 0, 0, h, [0.5, 1, 0.7]));
          if (woman) {
            ball(0.055, hair, 0, -0.04, -0.09, h);
            ball(0.006, 0xc0262c, 0, 0.048, 0.084, h);
          } else {
            box(0.04, 0.009, 0.008, hair, 0, -0.035, 0.085, h);
          }
          return h;
        };
        const sit = t === 'SIT' || (t === 'SL' && n % 2 === 1);
        if (sit) {
          const chest = torso();
          chest.position.y = 0.1;
          breathers.push(chest);
          limb([0, 0.45, 0], [0, 0.52, 0], 0.033, 0.032, skin);
          head().position.set(0, 0.6, 0.005);
          [-0.065, 0.065].forEach((x) => {
            limb([x, 0.11, 0], [x, 0.12, 0.31], 0.065, 0.048, pant);
            limb([x, 0.12, 0.31], [x, -0.25, 0.34], 0.046, 0.033, pant);
            ball(0.045, 0x1d1d1d, x, -0.29, 0.38, g, [1, 0.6, 1.7]);
          });
          [-0.13, 0.13].forEach((x) => {
            limb([x, 0.4, 0], [x * 1.15, 0.25, 0.05], 0.038, 0.03, shirt);
            limb([x * 1.15, 0.25, 0.05], [x * 0.4, 0.17, 0.22], 0.028, 0.02, skin);
            ball(0.026, skin, x * 0.35, 0.165, 0.24, g, [1, 0.7, 1.2]);
          });
          if (woman) {
            limb([-0.1, 0.42, 0.07], [0.09, 0.14, 0.09], 0.025, 0.05, 0xd9a441);
            limb([0, 0.13, 0.04], [0, 0.1, 0.25], 0.12, 0.1, shirt);
          }
        } else {
          const h = head();
          h.position.set(0, 0.11, -0.5);
          h.rotation.x = -Math.PI / 2;
          box(0.3, 0.07, 0.2, 0xf2efe6, 0, 0.03, -0.52, g);
          const chest = torso();
          chest.rotation.x = -Math.PI / 2;
          chest.position.set(0, 0.09, -0.01);
          breathers.push(chest);
          [-0.06, 0.06].forEach((x) => {
            limb([x, 0.07, -0.02], [x, 0.07, 0.55], 0.055, 0.035, pant);
            ball(0.026, skin, x, 0.06, 0.59, g, [1, 1, 1.5]);
          });
          const cloth = [0xded6bf, 0x7e2b36, 0x355f7d][n % 3];
          const q = new THREE.Mesh(
            new THREE.CylinderGeometry(0.15, 0.15, 0.68, 24, 1, false, Math.PI / 2, Math.PI),
            soft(cloth)
          );
          q.rotation.x = Math.PI / 2;
          q.scale.z = 0.62;
          q.position.set(0, 0.07, 0.2);
          g.add(q);
          q.rotation.set(Math.PI / 2, 0, 0);
          breathers.push(q);
          limb([0.12, 0.13, -0.3], [0.05, 0.21, -0.1], 0.03, 0.022, skin);
          if (s) {
            g.rotation.y = Math.PI / 2;
            g.scale.z = 0.9;
          }
        }
        g.userData.sit = sit;
        return g;
      };

      const openWall = (c) => {
        box(8, 0.63, 0.06, c, 0, 1.205, -1.2, room);
        box(8, 0.48, 0.06, c, 0, 2.32, -1.2, room);
        for (let k = 0; k <= 6; k++) {
          const x = -3.9 + k * 1.3;
          box(k % 6 ? 0.3 : 0.45, 0.56, 0.06, c, x, 1.8, -1.2, room);
        }
        for (let k = 0; k < 6; k++) {
          const x = -3.25 + k * 1.3;
          [1.52, 2.08].forEach((y) => box(1.08, 0.05, 0.1, 0x8f989d, x, y, -1.18, room));
          [-0.52, 0, 0.52].forEach((o) => box(0.035, 0.56, 0.08, 0x8f989d, x + o, 1.8, -1.18, room));
        }
        [-2.6, 0, 2.6].forEach((x) => {
          const l = new THREE.PointLight(0xffdfae, 0.28, 4.5);
          l.position.set(x, 2.35, 0.2);
          room.add(l);
        });
      };

      const finish = () => {
        [...room.children, ...lid.children].forEach((o) => {
          if (!o.isMesh || !o.material.color) return;
          const hex = o.material.color.getHex();
          if (hex === 0xa9dcf2) {
            o.material.transparent = true;
            o.material.opacity = 0.1;
            o.material.depthWrite = false;
            o.castShadow = false;
          }
          if (hex === 0xdfe3e0) o.material = new THREE.MeshBasicMaterial({ color: 0xe6e2d4 });
        });
      };

      const chair = () => {
        const wall = 0xe9e4d2;
        openWall(wall);
        box(8, 0.05, 2.4, 0x6d7a70, 0, 0.93, 0, room);
        box(8, 0.3, 0.06, wall, 0, 1.05, 1.2, room);
        box(8, 1.35, 0.06, wall, 0, 1.88, 1.22, lid);
        box(8, 0.06, 2.45, 0xdfe3e0, 0, 2.58, 0, lid);
        [-1.16, 1.185].forEach((z, w) => {
          for (let k = 0; k < 6; k++) {
            const x = -3.25 + k * 1.3;
            const par = w ? lid : room;
            box(1.05, 0.55, 0.03, 0xa9dcf2, x, 1.8, z, par);
            [1.64, 1.8, 1.96].forEach((y) =>
              box(1.05, 0.022, 0.03, 0xaeb6bb, x, y, z + (w ? -0.02 : 0.02), par)
            );
          }
        });
        [-0.95, 0.95].forEach((z) => {
          box(7.8, 0.03, 0.34, 0xaeb6bb, 0, 2.3, z, room);
          for (let k = 0; k < 7; k++)
            box(0.36, 0.16, 0.28, [0x6b2330, 0x1f3a5f, 0x333333][k % 3], -3.4 + k * 1.1, 2.4, z, room);
        });
        for (let k = 0; k < 6; k++) box(0.5, 0.03, 0.1, 0xffffe8, -3.25 + k * 1.3, 2.54, 0, lid);
        for (let n = 1; n <= 48; n++) {
          const j = (n - 1) % 8;
          const x = -3.25 + bayOf(3, n) * 1.3 + (j < 4 ? -0.32 : 0.33);
          const z = [-0.93, -0.48, -0.03, 0.95][j % 4];
          const m = box(0.42, 0.12, 0.4, 0x1f4f86, x, 1.3, z, room);
          m.userData = { n, x, y: 1.3, side: z > 0 };
          berths.push(m);
          const part = (w, h, d, dx, dy, c) => {
            const q = box(w, h, d, c || 0x1f4f86, dx, dy, 0, m);
            if (!c) q.material = m.material;
          };
          part(0.1, 0.66, 0.4, -0.23, 0.36);
          part(0.11, 0.16, 0.26, -0.21, 0.72, 0xf4f4f0);
          part(0.34, 0.05, 0.04, 0, 0.2, 0x333333);
          part(0.05, 0.34, 0.3, 0, -0.22, 0x555a5e);
          if (isBerthTaken(stateRef.current.booked, 3, n)) {
            const w = person(n, false, 'SIT');
            w.position.set(x - 0.08, 1.32, z);
            w.rotation.y = w.userData.base = Math.PI / 2;
            w.scale.setScalar(0.92);
            room.add(w);
          }
        }
      };

      let linen;
      let wool;
      const bedding = (m, s) => {
        if (!linen) {
          linen = tex(128, (g, n) => {
            g.fillStyle = '#f6f5ef';
            g.fillRect(0, 0, n, n);
            for (let i = 0; i < 70; i++) {
              g.strokeStyle = i % 2 ? 'rgba(120,120,110,.13)' : 'rgba(255,255,255,.8)';
              g.lineWidth = 1 + (i % 3);
              const x = Math.random() * n;
              const y = Math.random() * n;
              g.beginPath();
              g.moveTo(x, y);
              g.quadraticCurveTo(x + 14, y + 6, x + 30, y + (i % 5) - 2);
              g.stroke();
            }
            g.fillStyle = '#7d9bc4';
            g.fillRect(0, 8, n, 3);
            g.fillRect(0, n - 11, n, 3);
          });
          wool = tex(128, (g, n) => {
            g.fillStyle = '#6e3b32';
            g.fillRect(0, 0, n, n);
            for (let i = 0; i < 1800; i++) {
              g.fillStyle = i % 2 ? 'rgba(0,0,0,.18)' : 'rgba(255,220,190,.14)';
              g.fillRect(Math.random() * n, Math.random() * n, 2, 2);
            }
            g.fillStyle = '#d9b48a';
            g.fillRect(0, 20, n, 6);
            g.fillRect(0, 34, n, 3);
          });
        }
        const set = new THREE.Group();
        set.name = 'bed';
        m.add(set);
        const cloth = (map) => new THREE.MeshStandardMaterial({ map, roughness: 0.95 });
        const slab = (w, h, d, map, x, y, z) => {
          const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), cloth(map));
          o.position.set(x, y, z);
          o.receiveShadow = true;
          set.add(o);
        };
        const pillow = (x, z) => {
          const o = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 16), cloth(linen));
          o.scale.set(s ? 0.22 : 0.34, 0.1, s ? 0.34 : 0.22);
          o.position.set(x, 0.11, z);
          set.add(o);
        };
        if (s) {
          slab(0.94, 0.014, 0.36, linen, 0, 0.062, 0);
          pillow(-0.47, 0);
          slab(0.2, 0.04, 0.34, wool, 0.45, 0.09, 0);
          slab(0.19, 0.035, 0.33, wool, 0.45, 0.128, 0);
        } else {
          slab(0.33, 0.014, 1.16, linen, 0, 0.062, 0);
          slab(0.012, 0.09, 1.16, linen, 0.205, 0.015, 0);
          pillow(0, -0.55);
          slab(0.32, 0.04, 0.24, wool, 0, 0.09, 0.55);
          slab(0.31, 0.035, 0.23, wool, 0, 0.128, 0.55);
        }
      };

      const buildCoach = () => {
        const { cur: cIdx, booked: bMap } = stateRef.current;
        if (built === cIdx) return;
        built = cIdx;
        room.clear();
        breathers.length = 0;
        lid.clear();
        berths = [];
        room.add(lid);
        lid.add(lidEnds);
        fans.length = 0;
        if (cIdx === 3) {
          chair();
          finish();
          return;
        }
        const pCount = perCoach(cIdx);
        for (let k = 0; k < 6; k++) {
          const x = -3.25 + k * 1.3;
          box(0.2, 0.14, 0.02, 0xd9d5c4, x + 0.3, 1.5, -1.16, room);
          [-0.05, 0.05].forEach((o) => box(0.04, 0.05, 0.02, 0x2a2a2a, x + 0.3 + o, 1.5, -1.15, room));
          box(0.34, 0.24, 0.5, [0x6b2330, 0x1f3a5f, 0x333333][k % 3], x - 0.38, 1.07, -0.3, room);
          box(0.14, 0.03, 0.1, 0x111111, x - 0.38, 1.21, -0.3, room);
          box(0.42, 0.18, 0.4, 0x8a6a3b, x + 0.4, 1.04, -0.6, room);
          const bottle = new THREE.Mesh(
            new THREE.CylinderGeometry(0.035, 0.035, 0.18, 12),
            new THREE.MeshPhongMaterial({ color: 0x9fd8ef, transparent: true, opacity: 0.75 })
          );
          bottle.position.set(x + 0.05, 1.53, -0.92);
          room.add(bottle);
          box(0.04, 0.03, 0.04, 0x1d5fb4, x + 0.05, 1.64, -0.92, room);
          [-0.09, 0.09].forEach((o) =>
            box(0.022, 1.2, 0.022, 0xc3c9cc, x + 0.65 + o * 0.2, 1.65, 0.3 + o, room)
          );
          for (let q = 0; q < 4; q++) box(0.02, 0.02, 0.2, 0xc3c9cc, x + 0.65, 1.25 + q * 0.28, 0.3, room);
          const plate = (text, w, px, py, pz, ry) => {
            lab(text, w, 0.11, px, py, pz, room, '#1d3f72', '#ffffff');
            room.children[room.children.length - 1].rotation.y = ry;
          };
          const f = k * pCount + 1;
          const half = pCount / 2;
          plate(`${f}-${f + half - 1}`, 0.34, x - 0.6, 2.42, 0.305, 0);
          plate(`${f + half}-${f + 2 * half - 1}`, 0.34, x + 0.6, 2.42, 0.305, 0);
          if (cIdx === 2) {
            [-0.62, 0.62].forEach((o) => {
              for (let q = 0; q < 5; q++) {
                const c = new THREE.Mesh(
                  new THREE.CylinderGeometry(0.03, 0.035, 1.45, 8),
                  mat(q % 2 ? 0x7d2e3a : 0x8f3a47, 5)
                );
                c.position.set(x + o * 0.92 + q * 0.035 * (o < 0 ? 1 : -1), 1.75, 0.34);
                room.add(c);
              }
            });
          }
        }
        box(0.3, 0.1, 0.02, 0xc0262c, 0, 2.3, -1.16, room);
        lab('CHAIN PULL', 0.5, 0.09, 0, 2.18, -1.155, room, '#f4f1e6', '#a01c1c');
        const floorMap = tex(128, (g, n) => {
          g.fillStyle = '#6d7a70';
          g.fillRect(0, 0, n, n);
          for (let i = 0; i < 900; i++) {
            g.fillStyle = ['#8d998f', '#55605a', '#b7b9a8'][i % 3];
            g.fillRect(Math.random() * n, Math.random() * n, 2, 2);
          }
        });
        floorMap.repeat.set(12, 4);
        const floorMesh = box(7.98, 0.012, 2.38, 0xffffff, 0, 0.962, 0, room);
        floorMesh.material.map = floorMap;
        const lam = tex(128, (g, n) => {
          g.fillStyle = '#e8e6da';
          g.fillRect(0, 0, n, n);
          for (let i = 0; i < 500; i++) {
            g.fillStyle = 'rgba(90,120,110,.14)';
            g.fillRect(Math.random() * n, Math.random() * n, 3, 1);
          }
        });

        const wall = 0xe9e4d2;
        const steel = 0xaeb6bb;
        const blue = 0x1f4f86;
        const grain = tex(128, (g, n) => {
          g.fillStyle = '#eee';
          g.fillRect(0, 0, n, n);
          for (let i = 0; i < 1400; i++) {
            g.fillStyle = i % 2 ? 'rgba(0,0,0,.08)' : 'rgba(255,255,255,.5)';
            g.fillRect(Math.random() * n, Math.random() * n, 1.5, 1.5);
          }
          g.strokeStyle = 'rgba(0,0,0,.35)';
          g.setLineDash([5, 4]);
          g.strokeRect(9, 9, n - 18, n - 18);
          g.beginPath();
          g.moveTo(0, n / 3);
          g.lineTo(n, n / 3);
          g.moveTo(0, (n * 2) / 3);
          g.lineTo(n, (n * 2) / 3);
          g.stroke();
        });
        const windowAt = (x, w, z, d, par) => {
          box(w, 0.55, 0.03, 0xa9dcf2, x, 1.8, z, par);
          [1.62, 1.74, 1.86, 1.98].forEach((y) => box(w, 0.022, 0.03, steel, x, y, z + d, par));
        };
        openWall(wall);
        box(8, 0.05, 2.4, 0x6f7d82, 0, 0.93, 0, room);
        box(8, 0.3, 0.06, wall, 0, 1.05, 1.2, room);
        box(8, 1.35, 0.06, wall, 0, 1.88, 1.22, lid);
        box(8, 0.06, 2.45, 0xdfe3e0, 0, 2.58, 0, lid);
        for (let k = 0; k <= 6; k++) box(0.05, 1.65, 1.48, 0xc9d6d2, -3.9 + k * 1.3, 1.73, -0.44, room);
        for (let k = 0; k < 6; k++) {
          const x = -3.25 + k * 1.3;
          windowAt(x, 1, -1.17, 0.02, room);
          box(0.3, 0.04, 0.4, steel, x, 1.42, -0.95, room);
          windowAt(x, 0.8, 1.185, -0.02, lid);
          [-0.32, 0.32].forEach((fx) => {
            const ring = (rad, y) => {
              const o = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.008, 6, 24), mat(0x8b9296, 60));
              o.rotation.x = Math.PI / 2;
              o.position.set(x + fx, y, -0.3);
              lid.add(o);
            };
            ring(0.19, 2.42);
            ring(0.11, 2.4);
            ring(0.19, 2.5);
            for (let q = 0; q < 4; q++) {
              const w = box(0.38, 0.008, 0.008, 0x8b9296, x + fx, 2.41, -0.3, lid);
              w.rotation.y = q * 0.785;
            }
            const blades = new THREE.Group();
            blades.position.set(x + fx, 2.46, -0.3);
            lid.add(blades);
            for (let q = 0; q < 3; q++) {
              const h = new THREE.Group();
              h.rotation.y = q * 2.09;
              blades.add(h);
              box(0.14, 0.008, 0.06, 0x4a5054, 0.08, 0, 0, h);
            }
            fans.push(blades);
          });
          box(0.5, 0.03, 0.1, 0xffffe8, x, 2.54, 0.5, lid);
          [-0.42, 0.42].forEach((dx) => box(0.02, 1.1, 0.02, steel, x + dx * 0.55, 1.95, 0.24, room));
          room.children.forEach((o) => {
            if (o.geometry && o.geometry.parameters && o.geometry.parameters.width === 0.05 && o.geometry.parameters.height === 1.65) {
              o.material.map = lam;
            }
          });
          for (let j = 0; j < pCount; j++) {
            const n = k * pCount + j + 1;
            const t = berthKind(cIdx, n);
            const s = t[0] === 'S';
            const y = { L: 1.25, M: 1.72, U: 2.17 }[t.slice(-1)];
            const dx = j < pCount / 2 ? -0.42 : 0.42;
            const bx = s ? x : x + dx;
            const z = s ? 0.95 : -0.45;
            const m = box(s ? 1.2 : 0.4, 0.11, s ? 0.44 : 1.45, blue, bx, y, z, room);
            m.userData = { n, x: bx, y, side: s };
            berths.push(m);
            m.material.map = grain;
            bedding(m, s);
            if (isBerthTaken(bMap, cIdx, n)) {
              m.getObjectByName('bed').children.slice(-2).forEach((o) => (o.visible = false));
              const who3 = person(n, s, t);
              if (who3.userData.sit) m.getObjectByName('bed').children.forEach((o) => (o.visible = false));
              if (who3.userData.sit) {
                who3.position.set(bx, y + 0.01, 0.86);
                who3.rotation.y = who3.userData.base = Math.PI;
              } else {
                who3.position.set(bx, y + 0.065, z);
              }
              room.add(who3);
            }
            const roll = (len, ax, px, pz) => {
              const r = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, len, 14), m.material);
              r.rotation[ax] = Math.PI / 2;
              r.position.set(px, 0, pz);
              m.add(r);
            };
            if (s) {
              roll(1.2, 'z', 0, -0.22);
              roll(1.2, 'z', 0, 0.22);
            } else {
              roll(1.45, 'x', -0.2, 0);
              roll(1.45, 'x', 0.2, 0);
            }
            if (!s && t !== 'L') {
              [-0.6, 0.2].forEach((cz) =>
                box(0.018, 2.55 - y, 0.018, 0x777f85, bx + (dx < 0 ? 0.21 : -0.21), (2.55 + y) / 2, cz, room)
              );
            }
            if (!s && t === 'L') box(0.07, 0.55, 1.45, 0x1a426f, x + dx * 1.45, y + 0.3, z, room);
          }
        }
      };

      const build = () => {
        const made = built !== stateRef.current.cur;
        buildCoach();
        if (made && stateRef.current.cur !== 3) finish();
      };

      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      sun.color.set(0xffd9a0);
      sun.intensity = 0.9;
      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 1024);
      sun.shadow.bias = -0.001;
      Object.assign(sun.shadow.camera, { left: -35, right: 35, top: 20, bottom: -20, near: 1, far: 80 });
      scene.add(sun.target);
      train.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = true;
          o.receiveShadow = true;
        }
      });
      scene.children.forEach((o) => {
        if (o.isMesh && o !== sea) o.receiveShadow = true;
      });

      const skyMap = tex(1024, (g, n) => {
        const d = g.createLinearGradient(0, 0, 0, n / 2);
        d.addColorStop(0, '#2f7fc4');
        d.addColorStop(0.65, '#9fd0ee');
        d.addColorStop(1, '#ffdcae');
        g.fillStyle = d;
        g.fillRect(0, 0, n, n);
        for (let i = 0; i < 500; i++) {
          const k = i % 25;
          const x = ((k * 173) % n) + Math.random() * 90;
          const y = 170 + ((k * 59) % 230) + Math.random() * 18;
          const R = 8 + Math.random() * 22;
          const c = g.createRadialGradient(x, y, 0, x, y, R);
          c.addColorStop(0, 'rgba(255,255,255,.35)');
          c.addColorStop(1, 'rgba(255,255,255,0)');
          g.fillStyle = c;
          g.fillRect(x - R, y - R, R * 2, R * 2);
        }
      });
      const sky = new THREE.Mesh(
        new THREE.SphereGeometry(300, 32, 20),
        new THREE.MeshBasicMaterial({ map: skyMap, side: THREE.BackSide, fog: false })
      );
      scene.add(sky);

      const island = (x, z, rad) => {
        const m = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.8, rad, 1.4, 24), mat(0xd9bd83, 5));
        m.position.set(x, -4.3, z);
        scene.add(m);
        for (let i = 0; i < 9; i++) {
          const a = i * 2.4;
          const px = x + ((Math.cos(a) * rad * 0.6 * ((i % 3) + 1)) / 3);
          const pz = z + ((Math.sin(a) * rad * 0.6 * ((i % 3) + 1)) / 3);
          cyl(0.18, 3.4, 0x7a5a34, px, -2, pz, scene, 'y');
          for (let j = 0; j < 6; j++) {
            const leaf = box(1.9, 0.06, 0.4, 0x2e7d3a, 0, 0, 0);
            leaf.position.set(px + Math.cos(j) * 0.8, -0.4, pz - Math.sin(j) * 0.8);
            leaf.rotation.set(0, j, -0.35, 'YZX');
          }
        }
      };
      island(56, -34, 11);
      island(-55, -42, 14);
      island(70, 30, 9);
      [
        [0xf6c667, 2.6],
        [0xc75b39, 2.1],
        [0xf6e3b0, 1.6],
        [0xd98b12, 1.1],
      ].forEach((t, i) => box(t[1] * 1.6, 1.3, t[1], t[0], 56, -3 + i * 1.25, -34));

      const boats = [
        [14, -18],
        [-22, -26],
        [-8, 22],
        [30, 26],
      ].map((q, i) => {
        const b = new THREE.Group();
        b.position.set(q[0], -4.3, q[1]);
        scene.add(b);
        box(3, 0.5, 1, [0x1f6fb2, 0xb8322c][i % 2], 0, 0, 0, b);
        box(0.08, 2, 0.08, 0x5c4a3a, 0, 1.1, 0, b);
        box(1, 1.1, 0.04, 0xf4f1e6, 0.55, 1.4, 0, b);
        const bow = new THREE.Mesh(
          new THREE.ConeGeometry(0.5, 1, 4),
          mat([0x1f6fb2, 0xb8322c][i % 2])
        );
        bow.rotation.z = -Math.PI / 2;
        bow.scale.x = 0.5;
        bow.position.x = 2;
        b.add(bow);
        const wake = new THREE.Mesh(
          new THREE.ShapeGeometry(
            new THREE.Shape(
              [
                [0, 0],
                [-7, 1.6],
                [-6, 0],
                [-7, -1.6],
              ].map((v) => new THREE.Vector2(...v))
            )
          ),
          new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, depthWrite: false })
        );
        wake.rotation.x = -Math.PI / 2;
        wake.position.set(-1.4, 0.14, 0);
        b.add(wake);
        b.userData = { x: q[0], v: (i % 2 ? -1 : 1) * (1.6 + i * 0.4) };
        b.rotation.y = i % 2 ? Math.PI : 0;
        return b;
      });

      const birds = Array.from({ length: 14 }, (_, i) => {
        const b = new THREE.Group();
        scene.add(b);
        const white = new THREE.MeshLambertMaterial({ color: 0xf7f7f4, side: THREE.DoubleSide });
        const grey = new THREE.MeshLambertMaterial({ color: 0x8d969e, side: THREE.DoubleSide });
        const oval = (r_, sx, sy, sz, x, y, m) => {
          const o = new THREE.Mesh(new THREE.SphereGeometry(r_, 12, 10), m);
          o.scale.set(sx, sy, sz);
          o.position.set(x, y, 0);
          b.add(o);
        };
        const tri = (pts, m, par) => {
          const o = new THREE.Mesh(
            new THREE.ShapeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q)))),
            m
          );
          o.rotation.x = Math.PI / 2;
          par.add(o);
        };
        oval(0.14, 2.4, 0.9, 0.9, 0, 0, white);
        oval(0.09, 1.1, 1, 1, 0.36, 0.06, white);
        oval(0.035, 2.6, 0.7, 0.7, 0.5, 0.05, new THREE.MeshLambertMaterial({ color: 0xe8a020 }));
        tri(
          [
            [-0.26, 0.05],
            [-0.6, 0.18],
            [-0.52, 0],
            [-0.6, -0.18],
            [-0.26, -0.05],
          ],
          white,
          b
        );
        b.userData.w = [1, -1].map((d) => {
          const inner = new THREE.Group();
          const outer = new THREE.Group();
          inner.position.z = d * 0.08;
          b.add(inner);
          outer.position.z = d * 0.5;
          inner.add(outer);
          tri(
            [
              [0.18, 0],
              [0.12, d * 0.5],
              [-0.14, d * 0.5],
              [-0.2, 0],
            ],
            white,
            inner
          );
          tri(
            [
              [0.12, 0],
              [-0.02, d * 0.45],
              [-0.2, d * 0.75],
              [-0.14, 0],
            ],
            grey,
            outer
          );
          return [inner, outer, d];
        });
        b.scale.setScalar(0.85 + (i % 4) * 0.12);
        return b;
      });

      // Marina Beach backdrop
      {
        const Z = -80;
        box(150, 0.8, 10, 0xdfc089, 0, -4.4, Z);
        box(150, 1.1, 3, 0xcdb183, 0, -4, Z - 6);
        box(150, 0.3, 1.2, 0xffffff, 0, -4.25, Z + 5.3);
        box(150, 0.4, 2, 0x55585c, 0, -3.3, Z - 6);
        for (let x = -70; x <= 70; x += 4.6) {
          const h = 3 + Math.abs(Math.sin(x * 3.7)) * 5;
          box(
            3.4,
            h,
            2.5,
            [0xe9dcc4, 0xc98d6b, 0xd8d8d0, 0xb4573f, 0xf0e6d2][Math.abs(Math.round(x)) % 5],
            x,
            -3.4 + h / 2,
            Z - 10
          );
          for (let y = -2.4; y < h - 3.8; y += 1) box(2.8, 0.3, 0.05, 0x40505c, x, y, Z - 8.7);
        }
        for (let i = 0; i < 10; i++) box(2.3, 1.1, 2.3, i % 2 ? 0xf4f1e8 : 0xc0362c, 18, -3.4 + i * 1.1, Z - 4);
        box(1.6, 1, 1.6, 0x23333d, 18, 8, Z - 4);
        box(2, 0.3, 2, 0xc0362c, 18, 8.7, Z - 4);
        for (let i = 0; i < 24; i++) {
          const x = -69 + i * 6;
          const um = new THREE.Mesh(
            new THREE.ConeGeometry(1, 0.6, 10),
            mat([0xd1342f, 0x1f6fb2, 0xf2c230, 0x2e7d4f][i % 4])
          );
          um.position.set(x, -2.7, Z + 1 + (i % 3));
          scene.add(um);
          box(0.1, 1.2, 0.1, 0x555555, x, -3.4, Z + 1 + (i % 3));
          box(0.3, 0.9, 0.3, [0xb8322c, 0x1f4f86, 0xd98b12][i % 3], x + 1.7, -3.55, Z + 2);
          box(0.3, 0.3, 0.3, 0xa86f4b, x + 1.7, -2.95, Z + 2);
          cyl(0.14, 3, 0x7a5a34, x + 3, -2.5, Z - 3, scene, 'y');
          for (let j = 0; j < 5; j++) {
            const l = box(1.7, 0.08, 0.4, 0x2e6f38, 0, 0, 0);
            l.position.set(x + 3 + Math.cos(j * 1.26) * 0.7, -1, Z - 3 - Math.sin(j * 1.26) * 0.7);
            l.rotation.set(0, j * 1.26, -0.35, 'YZX');
          }
        }
        lab('MARINA BEACH', 11, 1.4, 0, -1.7, Z + 4, scene, '#10406a', '#ffffff');
      }

      // Cargo Ship
      const ship = new THREE.Group();
      ship.visible = false;
      ship.position.set(27, -4.4, -50);
      scene.add(ship);
      const hull = (w, h, top, col, k = 1) => {
        const H = new THREE.Shape();
        H.moveTo(-w * 0.85, -9 * k);
        H.lineTo(w * 0.85, -9 * k);
        H.lineTo(w, -6);
        H.lineTo(w, 6);
        H.quadraticCurveTo(w * 0.8, 11 * k, 0, 13.5 * k);
        H.quadraticCurveTo(-w * 0.8, 11 * k, -w, 6);
        H.lineTo(-w, -6);
        H.closePath();
        const m = new THREE.Mesh(
          new THREE.ExtrudeGeometry(H, {
            depth: h,
            bevelEnabled: true,
            bevelSize: 0.15,
            bevelThickness: 0.15,
            curveSegments: 20,
          }),
          mat(col, 50)
        );
        m.rotation.x = Math.PI / 2;
        m.position.y = top;
        ship.add(m);
      };
      hull(2.8, 0.7, 0.6, 0x8e1f1a, 0.97);
      hull(3, 1.45, 2.05, 0x18243a);
      hull(3.05, 0.1, 2.22, 0xf2f2ee);
      hull(2.85, 0.06, 2.3, 0x6b3f35, 0.98);
      for (let z = -8.5; z <= 7; z += 0.9) {
        [-2.95, 2.95].forEach((x) => box(0.05, 0.55, 0.05, 0xf2f2ee, x, 2.6, z, ship));
      }
      [-2.95, 2.95].forEach((x) => {
        box(0.05, 0.05, 15.5, 0xf2f2ee, x, 2.87, -0.75, ship);
        box(0.12, 0.6, 0.5, 0x0c0f14, x * 1.02, 1.4, 8, ship);
      });
      const crate = (c) =>
        tex(128, (g, n) => {
          g.fillStyle = c;
          g.fillRect(0, 0, n, n);
          for (let i = 0; i < n; i += 11) {
            g.fillStyle = 'rgba(0,0,0,.28)';
            g.fillRect(i, 6, 4, n - 12);
            g.fillStyle = 'rgba(255,255,255,.18)';
            g.fillRect(i + 4, 6, 2, n - 12);
          }
          g.strokeStyle = 'rgba(0,0,0,.5)';
          g.lineWidth = 7;
          g.strokeRect(3, 3, n - 6, n - 6);
        });
      const crates = ['#b4512f', '#1f5f99', '#2e6d48', '#c27f14', '#7d858b'].map(
        (c) => new THREE.MeshPhongMaterial({ map: crate(c) })
      );
      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 3; j++) {
          for (let k = 0; k < 1 + ((i * 3 + j) % 3); k++) {
            const m = box(1.65, 0.82, 2, 0xffffff, (j - 1) * 1.72, 2.75 + k * 0.84, -3 + i * 2.1, ship);
            m.material = crates[(i + j * 2 + k * 3) % 5];
          }
        }
      }
      const shipPanes = tex(256, (g, n) => {
        g.fillStyle = '#eeeee8';
        g.fillRect(0, 0, n, n);
        for (let y = 30; y < n; y += 62) {
          for (let x = 14; x < n - 20; x += 34) {
            g.fillStyle = '#ffd98a';
            g.fillRect(x, y, 20, 24);
            g.fillStyle = '#1b3242';
            g.fillRect(x + 2, y + 2, 16, 20);
          }
        }
      });
      const house = box(4.4, 3, 2.4, 0xffffff, 0, 3.8, -6.4, ship);
      house.material = new THREE.MeshPhongMaterial({
        map: shipPanes,
        emissiveMap: shipPanes,
        emissive: 0x333322,
      });
      box(6, 0.25, 1.8, 0xf2f2ee, 0, 5.45, -6.2, ship);
      box(4.6, 0.7, 1.6, 0x14303f, 0, 5.9, -6.2, ship);
      box(4.9, 0.15, 1.9, 0xf2f2ee, 0, 6.35, -6.2, ship);
      cyl(0.55, 1.8, 0xc9472f, 0, 6.2, -8, ship, 'y');
      cyl(0.58, 0.35, 0x111111, 0, 7.2, -8, ship, 'y');
      [
        [0, 4.8, 8.6],
        [0, 8, -6.2],
      ].forEach((q) => {
        cyl(0.07, 3.2, 0xdddddd, ...q, ship, 'y');
        box(1.6, 0.06, 0.06, 0xdddddd, q[0], q[1] + 1, q[2], ship);
      });
      const foamS = new THREE.Mesh(
        new THREE.PlaneGeometry(9, 14),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, depthWrite: false })
      );
      foamS.rotation.x = -Math.PI / 2;
      foamS.position.set(0, 0.3, -13);
      ship.add(foamS);
      ship.traverse((o) => {
        if (o.isMesh && o !== foamS) o.castShadow = true;
      });

      let began = 0;
      let phase = -1;
      const ease = (v) => {
        v = Math.max(0, Math.min(1, v));
        return v * v * (3 - 2 * v);
      };
      hooksRef.current.liftStart = () => {
        began = performance.now();
        phase = -1;
      };

      // Indian Toilet
      const loo = new THREE.Group();
      loo.position.y = 40;
      loo.visible = false;
      scene.add(loo);
      {
        const steel = new THREE.MeshStandardMaterial({ color: 0xc9d0d4, metalness: 0.55, roughness: 0.35 });
        const china = new THREE.MeshStandardMaterial({ color: 0xf4f3ec, roughness: 0.12, side: THREE.DoubleSide });
        const tiles = (base, line, cell, rx, ry) => {
          const t = tex(256, (g, n) => {
            g.fillStyle = base;
            g.fillRect(0, 0, n, n);
            for (let i = 0; i < 2500; i++) {
              g.fillStyle = i % 2 ? 'rgba(90,80,60,.07)' : 'rgba(255,255,255,.14)';
              g.fillRect(Math.random() * n, Math.random() * n, 2, 2);
            }
            g.strokeStyle = line;
            g.lineWidth = 4;
            for (let k = 0; k <= n; k += cell) {
              g.beginPath();
              g.moveTo(k, 0);
              g.lineTo(k, n);
              g.moveTo(0, k);
              g.lineTo(n, k);
              g.stroke();
            }
          });
          t.repeat.set(rx, ry);
          return new THREE.MeshStandardMaterial({ map: t, roughness: 0.3 });
        };
        const slab = (w, h, d, m, x, y, z) => {
          const o = box(w, h, d, 0xffffff, x, y, z, loo);
          o.material = m;
          return o;
        };
        const wall = tiles('#dfe4da', '#a9b2aa', 64, 2, 3);
        const floor = tiles('#7f8a8d', '#565f62', 42, 2, 2);
        slab(2, 0.1, 2.4, floor, 0, -0.05, 0);
        slab(2, 2.6, 0.08, wall, 0, 1.3, -1.2);
        slab(2, 2.6, 0.08, wall, 0, 1.3, 1.2);
        slab(0.08, 2.6, 2.4, wall, -1, 1.3, 0);
        slab(0.08, 2.6, 2.4, wall, 1, 1.3, 0);
        slab(2, 0.08, 2.4, china, 0, 2.6, 0);
        [-1, 1].forEach((x) => slab(0.04, 0.9, 2.3, steel, x * 0.95, 0.45, 0));
        slab(1.9, 0.9, 0.04, steel, 0, 0.45, -1.15);
        const bowl = new THREE.Mesh(
          new THREE.LatheGeometry(
            [
              [0.07, 0.012],
              [0.18, 0.03],
              [0.27, 0.07],
              [0.32, 0.13],
              [0.38, 0.135],
              [0.4, 0.1],
            ].map((q) => new THREE.Vector2(...q)),
            48
          ),
          china
        );
        bowl.scale.set(0.8, 1, 1.3);
        bowl.position.z = -0.25;
        loo.add(bowl);
        const hole = cyl(0.09, 0.02, 0x0c0f10, 0, 0.02, -0.52, loo, 'y');
        hole.scale.z = 1.2;
        const water = cyl(0.14, 0.005, 0x9fc4cc, 0, 0.035, -0.25, loo, 'y');
        water.scale.set(0.8, 1, 1.3);
        water.material.transparent = true;
        water.material.opacity = 0.5;
        [-0.46, 0.46].forEach((x) => {
          slab(0.23, 0.07, 0.56, china, x, 0.11, -0.15);
          for (let i = 0; i < 7; i++) box(0.19, 0.018, 0.028, 0x99a3a7, x, 0.152, -0.38 + i * 0.078, loo);
        });
        box(0.58, 0.55, 0.02, 0x8b9499, 0, 1.9, -1.15, loo);
        box(0.5, 0.47, 0.02, 0xe6f6ff, 0, 1.9, -1.135, loo);
        [1.75, 1.85, 1.95, 2.05].forEach((y) => cyl(0.008, 0.52, 0x6f777b, 0, y, -1.11, loo, 'x'));
        const pipe = (rad, len, x, y, z, ax) => {
          const o = cyl(rad, len, 0xffffff, x, y, z, loo, ax);
          o.material = steel;
          return o;
        };
        pipe(0.025, 1.1, 0.8, 0.85, -1.08, 'y');
        pipe(0.03, 0.22, 0.7, 0.55, -1.06, 'x');
        pipe(0.045, 0.07, 0.62, 0.62, -1.06, 'y');
        box(0.14, 0.02, 0.03, 0xc0392b, 0.62, 0.67, -1.06, loo);
        const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.22, 24, 1, true), steel);
        mug.material.side = THREE.DoubleSide;
        mug.position.set(0.62, 0.26, -0.9);
        loo.add(mug);
        pipe(0.012, 0.12, 0.48, 0.3, -0.9, 'x');
        for (let i = 0; i < 16; i++) {
          const k = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.004, 6, 10), steel);
          k.position.set(0.66, 0.38 + i * 0.022, -0.93 - i * 0.009);
          k.rotation.y = (i % 2) * 1.57;
          loo.add(k);
        }
        pipe(0.028, 0.9, -0.91, 1.05, -0.35, 'z');
        const basin = new THREE.Mesh(
          new THREE.SphereGeometry(0.24, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
          steel
        );
        basin.scale.y = 0.6;
        basin.position.set(0.72, 1.05, -0.25);
        loo.add(basin);
        pipe(0.02, 0.16, 0.9, 1.14, -0.25, 'x');
        box(0.02, 0.5, 0.4, 0x9fb8c4, 0.94, 1.6, -0.25, loo);
        const lamp = new THREE.PointLight(0xffe6bd, 0.55, 5);
        lamp.position.set(-0.3, 2.3, 0.3);
        loo.add(lamp);
        box(0.5, 0.04, 0.18, 0xfff6da, -0.3, 2.54, 0.3, loo);
      }

      [-3.98, 3.98].forEach((x) => {
        box(0.06, 1.65, 0.95, 0xd8d2bd, x, 1.75, 0.75, lidEnds);
        box(0.08, 1.3, 0.55, 0x6d7f86, x, 1.6, 0.75, lidEnds);
      });

      const vendor = new THREE.Group();
      scene.add(vendor);
      const legs = [];
      {
        const part = (w, h, d, c, x, y, z, par = vendor) => box(w, h, d, c, x, y, z, par);
        const round = (r1, r2, h, c, x, y, z, par = vendor) => {
          const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 16), mat(c, 10));
          m.position.set(x, y, z);
          par.add(m);
          return m;
        };
        const ball = (rad, c, x, y, z) => {
          const m = new THREE.Mesh(new THREE.SphereGeometry(rad, 18, 14), mat(c, 10));
          m.position.set(x, y, z);
          vendor.add(m);
        };
        [-0.07, 0.07].forEach((z) => {
          const leg = new THREE.Group();
          leg.position.set(0, 0.5, z);
          vendor.add(leg);
          round(0.055, 0.04, 0.5, 0x333a4a, 0, -0.25, 0, leg);
          part(0.16, 0.05, 0.09, 0x222222, 0.04, -0.5, 0, leg);
          legs.push(leg);
        });
        round(0.13, 0.1, 0.42, 0xf0ead8, 0, 0.73, 0);
        round(0.035, 0.035, 0.07, 0xa86f4b, 0, 0.97, 0);
        ball(0.09, 0xa86f4b, 0, 1.08, 0);
        ball(0.093, 0x15100c, -0.015, 1.105, 0);
        [-0.03, 0.03].forEach((z) => ball(0.01, 0x15100c, 0.085, 1.09, z));
        part(0.015, 0.012, 0.07, 0x15100c, 0.087, 1.045, 0);
        [-0.16, 0.16].forEach((z) => {
          round(0.03, 0.03, 0.28, 0xf0ead8, 0.06, 0.8, z).rotation.z = 0.9;
          ball(0.03, 0xa86f4b, 0.18, 0.72, z);
        });
        part(0.28, 0.04, 0.42, 0x9a9da0, 0.24, 0.69, 0);
        for (let i = 0; i < 6; i++)
          round(0.035, 0.028, 0.07, [0xf4f1e6, 0xd98b12][i % 2], 0.18 + (i % 2) * 0.11, 0.75, -0.14 + Math.floor(i / 2) * 0.14);
        round(0.09, 0.09, 0.26, 0xc9ced1, -0.02, 0.7, 0.24);
        part(0.03, 0.5, 0.02, 0x7a3b20, 0, 0.82, 0.14);
      }

      // Sky variants
      const duskMap = tex(1024, (g, n) => {
        const d = g.createLinearGradient(0, 0, 0, n / 2);
        [
          [0, '#1d2b5c'],
          [0.45, '#6b4a8a'],
          [0.72, '#e0675a'],
          [0.88, '#ff9a45'],
          [1, '#ffd27a'],
        ].forEach((c) => d.addColorStop(...c));
        g.fillStyle = d;
        g.fillRect(0, 0, n, n);
        for (let i = 0; i < 260; i++) {
          const x = Math.random() * n;
          const y = 250 + Math.random() * 220;
          g.fillStyle = i % 3 ? 'rgba(120,50,90,.14)' : 'rgba(255,170,110,.22)';
          g.beginPath();
          g.ellipse(x, y, 25 + Math.random() * 60, 3 + Math.random() * 6, 0, 0, 7);
          g.fill();
        }
      });
      const glow = tex(256, (g, n) => {
        const c = g.createRadialGradient(128, 128, 0, 128, 128, 128);
        c.addColorStop(0, '#fffbe0');
        c.addColorStop(0.18, '#ffd060');
        c.addColorStop(0.22, 'rgba(255,140,50,.55)');
        c.addColorStop(1, 'rgba(255,90,40,0)');
        g.fillStyle = c;
        g.fillRect(0, 0, n, n);
      });
      const disc = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, fog: false, depthWrite: false }));
      disc.scale.set(85, 85, 1);
      disc.position.set(65, 12, -225);
      scene.add(disc);
      const streak = tex(256, (g, n) => {
        for (let i = 0; i < 420; i++) {
          const y = Math.random() * n;
          const half = 8 + (y / n) * 70;
          const x = 128 + (Math.random() - 0.5) * half * 2;
          g.fillStyle = `rgba(255,${(150 + Math.random() * 90) | 0},70,${0.25 + Math.random() * 0.6})`;
          g.fillRect(x, y, 4 + Math.random() * 16, 1.6);
        }
      });
      const path = new THREE.Mesh(
        new THREE.PlaneGeometry(45, 190),
        new THREE.MeshBasicMaterial({
          map: streak,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      path.rotation.order = 'YXZ';
      path.rotation.set(-Math.PI / 2, -0.28, 0);
      path.position.set(45, -4.1, -92);
      scene.add(path);

      const cabin = new THREE.Group();
      cabin.visible = false;
      {
        const wall = 0xe4dfcc;
        const blue = 0x1f4f86;
        const b = (w, h, d, c, x, y, z) => box(w, h, d, c, x, y, z, cabin);
        b(0.75, 1.7, 0.08, wall, -1.02, 1.75, -1.2);
        b(0.75, 1.7, 0.08, wall, 1.02, 1.75, -1.2);
        b(1.3, 0.55, 0.08, wall, 0, 1.175, -1.2);
        b(1.3, 0.35, 0.08, wall, 0, 2.425, -1.2);
        [-0.68, 0.68].forEach((x) => b(0.08, 0.92, 0.12, 0x9aa3a8, x, 1.85, -1.18));
        [1.43, 2.27].forEach((y) => b(1.44, 0.08, 0.12, 0x9aa3a8, 0, y, -1.18));
        [1.62, 1.8, 1.98, 2.16].forEach((y) => cyl(0.012, 1.3, 0x8b9296, 0, y, -1.2, cabin, 'x'));
        b(0.5, 0.035, 0.34, 0xb9bfc2, 0, 1.38, -0.99);
        const bottle = cyl(0.04, 0.2, 0x9fd8ef, 0.15, 1.5, -1, cabin, 'y');
        bottle.material.transparent = true;
        bottle.material.opacity = 0.7;
        b(2.8, 0.08, 2.5, 0x6d7a70, 0, 0.92, 0);
        b(2.8, 0.08, 2.5, 0xdfe3e0, 0, 2.62, 0);
        b(2.8, 1.7, 0.08, wall, 0, 1.75, 1.22);
        [-1, 1].forEach((d) => {
          b(0.06, 1.7, 1.7, 0xc9d6d2, d * 1.38, 1.75, -0.35);
          b(0.55, 0.14, 1.6, blue, d * 1.05, 1.3, -0.38);
          b(0.12, 0.55, 1.6, 0x1a426f, d * 1.31, 1.65, -0.38);
          b(0.55, 0.1, 1.6, blue, d * 1.05, 2.3, -0.38);
        });
        const mate = person(1, false, 'SIT');
        mate.position.set(1.05, 1.33, -0.4);
        mate.rotation.y = -Math.PI / 2;
        cabin.add(mate);
        breathers.pop();
      }

      const dawnMap = tex(1024, (g, n) => {
        const d = g.createLinearGradient(0, 0, 0, n / 2);
        [
          [0, '#4f78b8'],
          [0.55, '#a9b8e0'],
          [0.8, '#f7b9b0'],
          [1, '#ffe9b0'],
        ].forEach((c) => d.addColorStop(...c));
        g.fillStyle = d;
        g.fillRect(0, 0, n, n);
        for (let i = 0; i < 200; i++) {
          g.fillStyle = i % 2 ? 'rgba(255,255,255,.2)' : 'rgba(255,170,170,.18)';
          g.beginPath();
          g.ellipse(Math.random() * n, 270 + Math.random() * 190, 20 + Math.random() * 55, 3 + Math.random() * 6, 0, 0, 7);
          g.fill();
        }
      });

      const nightMap = tex(1024, (g, n) => {
        const d = g.createLinearGradient(0, 0, 0, n / 2);
        d.addColorStop(0, '#030718');
        d.addColorStop(1, '#1d2d55');
        g.fillStyle = d;
        g.fillRect(0, 0, n, n);
        for (let i = 0; i < 900; i++) {
          g.fillStyle = `rgba(255,255,255,${0.25 + Math.random() * 0.75})`;
          const z = Math.random() < 0.08 ? 2.5 : 1.2;
          g.fillRect(Math.random() * n, Math.random() * n * 0.48, z, z);
        }
      });

      const moon = new THREE.Mesh(
        new THREE.SphereGeometry(7, 24, 18),
        new THREE.MeshBasicMaterial({ color: 0xf4f1dc, fog: false })
      );
      moon.position.set(-60, 55, -210);
      scene.add(moon);

      // Camera & Pointer Controls
      let oy = 0;
      let op = 0;
      let zm = 1;
      let pinch = 0;
      let yaw = 0;
      let pitch = -0.2;
      let drag = null;
      let dragged = false;
      let lastBerth = 0;
      let lastCall = 0;

      const cv = renderer.domElement;
      const touches = new Map();
      const spread = () => {
        const [a, b] = [...touches.values()];
        return Math.hypot(a[0] - b[0], a[1] - b[1]);
      };
      const zoomBy = (f) => (zm = Math.max(0.35, Math.min(2.2, zm * f)));
      const indoors = () => {
        const s = stateRef.current;
        return s.toilet || s.seatWin || (s.inside && (s.step === 'berth' || s.step === 'pass'));
      };
      hooksRef.current.resetOrbit = () => {
        oy = op = 0;
        zm = 1;
      };

      const onWheel = (e) => {
        e.preventDefault();
        zoomBy(e.deltaY > 0 ? 1.08 : 0.92);
      };
      const onPointerUpCancel = (e) => {
        touches.delete(e.pointerId);
        pinch = 0;
        drag = null;
      };
      const onPointerDown = (e) => {
        touches.set(e.pointerId, [e.clientX, e.clientY]);
        drag = [e.clientX, e.clientY];
        dragged = false;
        cv.setPointerCapture(e.pointerId);
      };
      const onPointerMove = (e) => {
        if (touches.has(e.pointerId)) {
          touches.set(e.pointerId, [e.clientX, e.clientY]);
          if (touches.size === 2) {
            const d = spread();
            if (pinch) zoomBy(pinch / d);
            pinch = d;
            dragged = true;
          }
        }
        if (!drag) return;
        const dx = e.clientX - drag[0];
        const dy = e.clientY - drag[1];
        if (Math.abs(dx) + Math.abs(dy) > 12) dragged = true;
        if (!dragged || touches.size > 1) return;
        if (indoors()) {
          yaw -= dx * 0.007;
          pitch = Math.max(-1, Math.min(0.8, pitch + dy * 0.005));
        } else {
          oy -= dx * 0.008;
          op = Math.max(-0.7, Math.min(1, op + dy * 0.005));
        }
        drag = [e.clientX, e.clientY];
      };

      cv.addEventListener('wheel', onWheel, { passive: false });
      cv.addEventListener('pointerup', onPointerUpCancel);
      cv.addEventListener('pointercancel', onPointerUpCancel);
      cv.addEventListener('pointerdown', onPointerDown);
      cv.addEventListener('pointermove', onPointerMove);

      const apply = () => {
        const { opt: o } = stateRef.current;
        const t = o.time;
        const night = t === 'night';
        const dusk = t === 'sunset';
        const dawn = t === 'sunrise';
        moon.visible = night;
        disc.visible = path.visible = dusk || dawn;
        disc.position.x = path.position.x = 65;
        if (dawn) {
          disc.position.x = -70;
          path.position.x = -48;
        }
        path.rotation.y = dawn ? 0.28 : -0.28;
        const map = dusk ? duskMap : dawn ? dawnMap : night ? nightMap : skyMap;
        if (sky.material.map !== map) {
          sky.material.map = map;
          sky.material.needsUpdate = true;
        }
        scene.fog.color.set(dawn ? 0xf3c9bd : dusk ? 0xe98c62 : night ? 0x16213f : 0xcfeaf3);
        sea.material.color.set(dawn ? 0x4a8098 : dusk ? 0x3d5a78 : night ? 0x10405a : 0x1b8c9e);
        sea.material.specular.set(dusk ? 0xffa860 : 0xbfefff);
        view.style.background = night ? '#101c3c' : dawn ? '#f3c9bd' : dusk ? '#e98c62' : '';
        renderer.toneMappingExposure = night ? 0.75 : 1.15;
        sun.color.set(dawn ? 0xffc48a : dusk ? 0xff7a30 : t === 'eve' ? 0xffd9a0 : night ? 0x8fa8ff : 0xffffff);
        sun.intensity = night ? 0.25 : 0.9;
        sun.castShadow = o.shadow;
        scene.children.forEach((obj) => {
          if (obj.isHemisphereLight) {
            obj.intensity = night ? 0.55 : dusk ? 0.65 : 1;
            obj.color.set(dusk ? 0xffb48a : 0xffffff);
          }
        });
        sky.material.color.set(t === 'day' ? 0xdcefff : 0xffffff);
        room.children.forEach((obj) => {
          if (obj.userData.sit !== undefined) obj.visible = o.people;
        });
      };
      hooksRef.current.apply = apply;

      const sync = () => {
        const s = stateRef.current;
        cabin.visible = s.seatWin;
        if (s.seatWin) cars[s.cur].g.add(cabin);
        berths.forEach((b) => {
          const q = b.getObjectByName('bed');
          if (q) q.visible = !s.sel.has(b.userData.n);
        });
        loo.visible = s.toilet;
        build();
        apply();
        room.visible = !s.seatWin;
        berths.forEach((b) => {
          const q = b.getObjectByName('bed');
          if (q) q.visible = !s.sel.has(b.userData.n);
        });
        lid.visible = !!s.inside;
        const open = s.step === 'berth' || s.step === 'pass';
        cars.forEach((c, i) => (c.shell.visible = !(open && i === s.cur)));
        if (open) cars[s.cur].g.add(room);
        else if (room.parent) room.parent.remove(room);
        berths.forEach((b) =>
          b.material.color.set(
            isBerthTaken(s.booked, s.cur, b.userData.n)
              ? 0x777777
              : s.sel.has(b.userData.n)
              ? 0xff6b35
              : 0x1f4f86
          )
        );
      };
      hooksRef.current.sync = sync;

      const ray = new THREE.Raycaster();
      const pt = new THREE.Vector2();
      cv.onclick = (e) => {
        const s = stateRef.current;
        const q = cv.getBoundingClientRect();
        pt.set(((e.clientX - q.left) / q.width) * 2 - 1, 1 - ((e.clientY - q.top) / q.height) * 2);
        ray.setFromCamera(pt, cam);
        if (dragged || s.seatWin) return;
        if (s.inside && s.step === 'berth' && !s.toilet) {
          const panes = [...room.children, ...lid.children].filter(
            (o) => o.isMesh && o.material.color && o.material.color.getHex() === 0xa9dcf2
          );
          const w = ray.intersectObjects([...panes, ...berths])[0];
          if (w && panes.includes(w.object)) {
            yaw = 0;
            pitch = -0.05;
            s.onEnterWindowSeat();
            return;
          }
        }
        if (s.step === 'berth' && !s.toilet) {
          const h = ray.intersectObjects(berths, true)[0];
          if (h) {
            let obj = h.object;
            while (obj && obj.userData.n === undefined) obj = obj.parent;
            if (obj && obj.userData.n !== undefined) {
              s.onToggleBerth(obj.userData.n);
            }
          }
        } else if (s.step === 'trip' || s.step === 'coach') {
          const h = ray.intersectObjects(cars.flatMap((c) => c.hit))[0];
          if (h) s.onSelectCoach(h.object.userData.coach);
        }
      };

      const size = () => {
        if (!view) return;
        renderer.setSize(view.clientWidth, view.clientHeight);
        cam.aspect = view.clientWidth / Math.max(1, view.clientHeight);
        cam.updateProjectionMatrix();
      };
      ro = new ResizeObserver(size);
      ro.observe(view);
      size();

      const goal = new THREE.Vector3();
      const look = new THREE.Vector3();
      const at = new THREE.Vector3();
      let x = -112;
      let last = 0;
      const still = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

      const loop = (t) => {
        const s = stateRef.current;
        const dt = Math.min(t - last, 50);
        last = t;
        const d = Math.max(1, 1.1 / cam.aspect);
        const cx = x - s.cur * 8.5;

        if (!still) {
          swell(t);
          if (s.step === 'trip' || s.step === 'exp') {
            x += dt * (s.step === 'exp' ? 0.006 : 0.004);
            if (x > 55) x = -112;
          }
        }
        if (s.seatWin) {
          x += dt * 0.006;
          if (x > 35) x = -20;
        } else if (s.step !== 'trip' && s.step !== 'exp' && s.step !== 'lift') {
          x += (0 - x) * 0.08;
        }

        const moved = x - train.position.x;
        if (Math.abs(moved) < 2) spin.forEach((w) => (w.rotation.z -= moved / 0.36));
        train.position.x = x;

        puffs.forEach((m, i) => {
          const k = (t / 1600 + i / 14) % 1;
          m.visible =
            !still &&
            (s.step === 'trip' || s.step === 'coach' || s.step === 'lift' || (s.step === 'exp' && s.ride !== 1));
          m.position.set(x + 8 - 0.4 - k * 6, 3 + k * 2.6, Math.sin(i * 5 + k * 4) * 0.4);
          m.scale.setScalar(0.5 + k * 2);
          m.material.opacity = 0.55 * (1 - k);
        });

        if (s.seatWin) {
          const wx = x - s.cur * 8.5 - 0.12;
          const shake = still || !s.opt.shake ? 0 : Math.sin(t / 90) * 0.008;
          goal.set(wx, 1.92 + shake, -0.55);
          cam.position.copy(goal);
          look.set(
            wx + Math.sin(yaw) * Math.cos(pitch),
            goal.y + Math.sin(pitch),
            goal.z - Math.cos(yaw) * Math.cos(pitch)
          );
          at.copy(look);
        } else if (s.toilet) {
          goal.set(0, 42, 1.05);
          look.set(0, 40.15, -0.45);
          cam.position.copy(goal);
          at.copy(look);
        } else if (s.step === 'lift') {
          const q = ((t - began) / 1000) % 38;
          x = q < 7 ? -32 + 39 * (1 - Math.pow(1 - Math.max(0, q) / 7, 2)) : q < 29 ? 7 : 7 + (q - 29) ** 2 * 0.8;
          span.position.y = 12 * (ease((q - 7) / 5) - ease((q - 23) / 5));
          ship.position.z = -48 + 96 * Math.max(0, Math.min(1, (q - 9) / 16));
          const ph = q < 7 ? 0 : q < 12 ? 1 : q < 23 ? 2 : q < 29 ? 3 : 4;
          if (ph !== phase) {
            phase = ph;
            s.onLiftStatusChange(ph);
            if (s.playing && (ph === 1 || ph === 4)) s.onHorn();
          }
          if (s.lv === 0) {
            goal.set(2, 11 * d, 34 * d);
            look.set(24, 3, 0);
          } else if (s.lv === 1) {
            goal.set(31, 3, ship.position.z - 22);
            look.set(27, 3, ship.position.z + 6);
          } else {
            goal.set(x + 13, 4, 7);
            look.set(27, 4 + span.position.y * 0.3, 0);
          }
        } else if (s.step === 'exp') {
          if (s.ride === 0) {
            goal.set(x - 4, 3, 13 * d);
            look.set(x - 4, 1.6, 0);
          } else if (s.ride === 1) {
            goal.set(x + 12.4, 3.4, 0);
            look.set(x + 30, 1, 0);
          } else if (s.ride === 2) {
            goal.set(x - 8.5, 2.4, -1.5);
            look.set(x - 3, -1, -16);
          } else {
            goal.set(x + Math.cos(t / 5000) * 20 * d, 10 * d, Math.sin(t / 5000) * 20 * d);
            look.set(x - 4, 0, 0);
          }
          if (s.film) {
            const shot = Math.floor(t / 6000) % 4;
            const k = (t % 6000) / 6000;
            if (shot === 0) {
              goal.set(x + 20 - k * 5, 0.9, 7);
              look.set(x + 6, 2, 0);
            } else if (shot === 1) {
              goal.set(x - 22 + k * 12, 4 + k, 9 * d);
              look.set(x - 6, 1.5, 0);
            } else if (shot === 2) {
              goal.set(x + 10 + k * 2, 1.3, 3.2);
              look.set(x + 6, 1.2, 0);
            } else {
              goal.set(x - 4, 8 + k * 14, (16 + k * 10) * d);
              look.set(x - 4, 0, 0);
            }
          }
          cam.position.copy(goal);
          at.copy(look);
        } else if (s.step === 'trip') {
          goal.set(x + 17 * d, 5.8 * d, 15 * d);
          look.set(x + 5, 1.4, 0);
        } else if (s.step === 'coach' || s.step === 'ticket') {
          goal.set(cx + 5 * d, 6 * d, 11 * d);
          look.set(cx, 1, 0);
        } else if (s.inside && berths[s.inside - 1]) {
          const u = berths[s.inside - 1].userData;
          const bx = cx - 3.25 + bayOf(s.cur, s.inside) * 1.3;
          if (lastBerth !== s.inside) {
            lastBerth = s.inside;
            yaw = u.side ? Math.PI : 0;
            pitch = -0.2;
          }
          const cz = u.side ? -0.25 : 0.7;
          goal.set(bx, 1.92, cz);
          look.set(
            bx + Math.sin(yaw) * Math.cos(pitch),
            1.92 + Math.sin(pitch),
            cz - Math.cos(yaw) * Math.cos(pitch)
          );
          at.copy(look);
        } else {
          goal.set(cx, 8 * d, 5.5 * d);
          look.set(cx, 1, 0);
        }

        if (!indoors()) {
          const seat = s.step === 'exp' && (s.ride === 1 || s.ride === 2);
          const from = seat ? goal : look;
          const to = seat ? look : goal;
          const v = to.clone().sub(from);
          const len = v.length() || 1;
          const h = Math.atan2(v.x, v.z) + oy;
          const el_ = Math.max(seat ? -1 : 0.03, Math.min(1.4, Math.asin(v.y / len) + (seat ? -op : op)));
          const R = seat ? len : len * zm;
          to.set(
            from.x + Math.sin(h) * Math.cos(el_) * R,
            from.y + Math.sin(el_) * R,
            from.z + Math.cos(h) * Math.cos(el_) * R
          );
          if (s.step === 'exp') {
            cam.position.copy(goal);
            at.copy(look);
          }
        }

        const wide = s.toilet || s.seatWin ? 80 : s.inside && s.step !== 'coach' ? 88 : 50;
        if (cam.fov !== wide) {
          cam.fov = wide;
          cam.updateProjectionMatrix();
        }
        cam.position.lerp(goal, 0.07);
        at.lerp(look, 0.07);

        breathers.forEach((m, i) => (m.scale.x = still ? 1 : 1 + Math.sin(t / 650 + i) * 0.025));
        if (!still) {
          cars.forEach(
            (c, i) =>
              (c.g.rotation.x = s.step === 'trip' || s.step === 'exp' ? Math.sin(t / 230 + i * 1.7) * 0.006 : 0)
          );
          if (s.step === 'exp' && (s.ride === 1 || s.ride === 2) && s.opt.shake) {
            cam.position.y += Math.sin(t / 85) * 0.018 + Math.sin(t / 37) * 0.008;
            cam.position.z += Math.sin(t / 190) * 0.015;
          }
          boats.forEach((b, i) => {
            const u = b.userData;
            b.position.x = (((u.x + (u.v * t) / 1000 + 60) % 120) + 120) % 120 - 60;
            b.position.y = -4.15 + Math.sin(t / 600 + i) * 0.15;
            b.rotation.z = Math.sin(t / 800 + i) * 0.07;
          });
          birds.forEach((b, i) => {
            b.position.set(
              ((t / 300 + i * 5.7) % 80) - 40,
              5 + (i % 5) + Math.sin(t / 900 + i * 2) * 0.8,
              -9 - ((i * 3.7) % 30)
            );
            b.rotation.z = Math.sin(t / 900 + i * 2) * 0.12;
            const flap = Math.sin(t / 120 + i * 1.9) * Math.max(0, Math.sin(t / 1400 + i) + 0.55);
            b.userData.w.forEach(([u, o, dir]) => {
              u.rotation.x = -dir * (flap * 0.55 + 0.08);
              o.rotation.x = -dir * (Math.sin(t / 120 + i * 1.9 - 0.7) * 0.35 - 0.12);
            });
          });
        }

        sun.target.position.set(x - 8, 0, 0);
        if (s.opt.time === 'sunset') sun.position.set(x + 14, 8, -24);
        else if (s.opt.time === 'sunrise') sun.position.set(x - 18, 8, -22);
        else sun.position.set(x + 4, 18, 12);

        cam.lookAt(at);
        ship.visible = s.step === 'lift';
        if (s.step !== 'lift') span.position.y = 0;
        boats.forEach((b) => (b.visible = s.step !== 'lift'));
        if (!still) fans.forEach((f, i) => (f.rotation.y = t / 45 + i));

        const aboard = !s.seatWin && !!s.inside && (s.step === 'berth' || s.step === 'pass') && !s.toilet;
        vendor.visible = aboard && s.opt.vendor;
        if (vendor.visible) {
          const k = (t / 9000) % 2;
          const fwd = k < 1;
          vendor.position.set(
            cx - 3.5 + (fwd ? k : 2 - k) * 7,
            0.96 + Math.abs(Math.sin(t / 190)) * 0.02,
            0.47
          );
          vendor.rotation.y = fwd ? 0 : Math.PI;
          legs.forEach((l, i) => (l.rotation.z = Math.sin(t / 190 + i * Math.PI) * 0.45));
          vendor.visible = Math.abs(vendor.position.x - cam.position.x) > 0.75;
          if (s.playing && t - lastCall > 7000 && window.speechSynthesis) {
            lastCall = t;
            const u = new SpeechSynthesisUtterance('Chai, chai! Samosa, vada!');
            u.volume = +s.opt.vol;
            u.lang = 'en-IN';
            window.speechSynthesis.speak(u);
          }
        }
        if (aboard && !still) {
          room.children.forEach((g, i) => {
            if (g.userData.sit) g.rotation.y = (g.userData.base || 0) + Math.sin(t / 1700 + i) * 0.12;
          });
        }

        renderer.render(scene, cam);
        animId = requestAnimationFrame(loop);
      };

      cam.position.set(-112 + 18, 6.5, 16);
      sync();
      animId = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(animId);
        if (ro) ro.disconnect();
        cv.removeEventListener('wheel', onWheel);
        cv.removeEventListener('pointerup', onPointerUpCancel);
        cv.removeEventListener('pointercancel', onPointerUpCancel);
        cv.removeEventListener('pointerdown', onPointerDown);
        cv.removeEventListener('pointermove', onPointerMove);
        renderer.dispose();
        if (cv.parentNode === view) view.removeChild(cv);
      };
    } catch (e) {
      setWebglError(true);
    }
  }, []);

  useEffect(() => {
    if (hooksRef.current.sync) hooksRef.current.sync();
  }, [step, cur, sel, inside, seatWin, toilet, opt, booked]);

  useEffect(() => {
    if (hooksRef.current.apply) hooksRef.current.apply();
  }, [opt]);

  useEffect(() => {
    if (liftTrigger > 0 && hooksRef.current.liftStart) hooksRef.current.liftStart();
  }, [liftTrigger]);

  useEffect(() => {
    if (resetOrbitTrigger > 0 && hooksRef.current.resetOrbit) hooksRef.current.resetOrbit();
  }, [resetOrbitTrigger]);

  return (
    <div id="view" ref={containerRef} className="hero-canvas-wrap">
      {webglError && (
        <div className="webgl-fallback">
          3D load aagala, keela irukkura buttons use pannunga.
        </div>
      )}
    </div>
  );
}
