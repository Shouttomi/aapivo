'use client';

import { useEffect, useRef } from 'react';

export default function Background() {
  const ref = useRef(null);

  useEffect(() => {
    let renderer, raf, cleanup = [];
    let mounted = true;

    import('three').then((THREE) => {
      if (!mounted) return;
      const el = ref.current;
      if (!el) return;

      let w = el.clientWidth || window.innerWidth;
      let h = el.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, w / h, 0.1, 100);
      camera.position.z = 20;
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      el.appendChild(renderer.domElement);

      const isMobile = w < 700;
      const world = new THREE.Group();
      scene.add(world);

      const count = isMobile ? 70 : 150;
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 46;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 32;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 22;
      }
      const pg = new THREE.BufferGeometry();
      pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const pointsMat = new THREE.PointsMaterial({ color: 0x111111, size: 0.07, transparent: true, opacity: 0.32 });
      const points = new THREE.Points(pg, pointsMat);
      world.add(points);

      const aN = isMobile ? 5 : 10;
      const aPos = new Float32Array(aN * 3);
      for (let i = 0; i < aN; i++) {
        aPos[i * 3] = (Math.random() - 0.5) * 42;
        aPos[i * 3 + 1] = (Math.random() - 0.5) * 28;
        aPos[i * 3 + 2] = (Math.random() - 0.5) * 18;
      }
      const ag = new THREE.BufferGeometry();
      ag.setAttribute('position', new THREE.BufferAttribute(aPos, 3));
      world.add(new THREE.Points(ag, new THREE.PointsMaterial({ color: 0xff5c35, size: 0.14, transparent: true, opacity: 0.8 })));

      const shapes = [];
      const wireMats = [];
      const wireMat = new THREE.LineBasicMaterial({ color: 0x161616, transparent: true, opacity: 0.26 });
      const addWire = (geo, p) => {
        const m = wireMat.clone();
        wireMats.push(m);
        const line = new THREE.LineSegments(new THREE.EdgesGeometry(geo), m);
        line.position.set(p[0], p[1], p[2]);
        world.add(line);
        shapes.push(line);
      };
      addWire(new THREE.IcosahedronGeometry(3, 0), [-12, 4, -2]);
      addWire(new THREE.TorusGeometry(2.4, 0.7, 8, 18), [12, -3, -4]);
      addWire(new THREE.BoxGeometry(3.2, 3.2, 3.2), [10, 8, -6]);
      addWire(new THREE.OctahedronGeometry(2.3, 0), [-12, -7, -3]);

      const accent = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 0), new THREE.MeshBasicMaterial({ color: 0xff5c35 }));
      accent.position.set(-6.5, 5.5, 1.5);
      world.add(accent);
      shapes.push(accent);

      const applyTheme = (dark) => {
        pointsMat.color.setHex(dark ? 0xf3f1ec : 0x111111);
        pointsMat.opacity = dark ? 0.22 : 0.32;
        wireMats.forEach((m) => { m.color.setHex(dark ? 0xe8e4dc : 0x161616); m.opacity = dark ? 0.12 : 0.26; });
      };
      applyTheme(document.documentElement.getAttribute('data-theme') === 'dark');
      const onTheme = (e) => applyTheme((e.detail || document.documentElement.getAttribute('data-theme')) === 'dark');
      window.addEventListener('aapivo-theme', onTheme);
      cleanup.push(() => window.removeEventListener('aapivo-theme', onTheme));
      const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
      let scrollT = 0, scrollTarget = 0;

      const onMove = (e) => { mouse.tx = e.clientX / window.innerWidth - 0.5; mouse.ty = e.clientY / window.innerHeight - 0.5; };
      const onScroll = () => { const max = (document.body.scrollHeight - window.innerHeight) || 1; scrollTarget = Math.min(1, Math.max(0, window.scrollY / max)); };
      const onResize = () => {
        w = el.clientWidth || window.innerWidth;
        h = el.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      if (!isMobile) window.addEventListener('mousemove', onMove);
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize);
      cleanup.push(() => window.removeEventListener('mousemove', onMove));
      cleanup.push(() => window.removeEventListener('scroll', onScroll));
      cleanup.push(() => window.removeEventListener('resize', onResize));

      const clock = new THREE.Clock();
      const animate = () => {
        if (!mounted) return;
        raf = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        mouse.x += (mouse.tx - mouse.x) * 0.05;
        mouse.y += (mouse.ty - mouse.y) * 0.05;
        scrollT += (scrollTarget - scrollT) * 0.06;
        world.rotation.y = mouse.x * 0.4 + scrollT * Math.PI * 0.55;
        world.rotation.x = mouse.y * 0.25 + scrollT * 0.3;
        world.position.y = scrollT * 6;
        points.rotation.y = t * 0.02;
        shapes.forEach((s, i) => { s.rotation.x += 0.0012 * (i + 1); s.rotation.y += 0.0016 * (i + 1); });
        accent.position.y = 5.5 + Math.sin(t * 0.8) * 0.5;
        camera.position.z = 20 - scrollT * 4;
        renderer.render(scene, camera);
      };
      animate();
    });

    return () => {
      mounted = false;
      if (raf) cancelAnimationFrame(raf);
      cleanup.forEach((fn) => fn());
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return <div className="bg" ref={ref} />;
}
