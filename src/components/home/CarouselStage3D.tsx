import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { ShowcaseCategory } from "../../data/categoriesData";

const PANEL_COUNT = 6;
const ANGLE_STEP_RAD = (Math.PI * 2) / PANEL_COUNT; // 60deg
const CYLINDER_RADIUS = 2.85;
// Slightly wider curved panel width while preserving open 3D separation between adjacent categories
const PANEL_WIDTH = 2.38;
const PANEL_HEIGHT = 2.68;
const PANEL_CURVE_SEGMENTS = 22;
const PARTICLE_COUNT = 64;

interface CarouselStage3DProps {
  categories: ShowcaseCategory[];
  currentAngleRadRef: React.MutableRefObject<number>;
  currentTiltRef: React.MutableRefObject<{ x: number; y: number }>;
  activeIndex: number;
  prefersReduced: boolean;
  onReady: (ready: boolean) => void;
  onPanelClick: (index: number) => void;
  onPointerDragStart: (clientX: number) => void;
  onPointerDragMove: (clientX: number) => void;
  onPointerDragEnd: () => void;
}

function createCurvedPanelGeometry(width: number, height: number, radius: number, segments: number) {
  const geo = new THREE.PlaneGeometry(width, height, segments, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const theta = x / radius;
    pos.setX(i, Math.sin(theta) * radius);
    pos.setZ(i, Math.cos(theta) * radius - radius);
  }
  geo.computeVertexNormals();
  return geo;
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function buildPanelTexture(
  category: ShowcaseCategory,
  img?: HTMLImageElement,
  isReflection = false,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 720;
  const ctx = canvas.getContext("2d")!;
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);
  ctx.save();
  roundRectPath(ctx, 2, 2, w - 4, h - 4, 34);
  ctx.clip();

  // Deep studio radial backdrop matching category accent
  const radial = ctx.createRadialGradient(w * 0.5, h * 0.42, 30, w * 0.5, h * 0.5, w * 0.78);
  radial.addColorStop(0, `rgba(${category.accentRgb}, 0.28)`);
  radial.addColorStop(1, "rgba(11, 10, 16, 0.98)");
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, w, h);

  // Draw photograph cleanly without distortion
  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    if (category.imageFit === "contain") {
      const pad = 42;
      const availW = w - pad * 2;
      const availH = h - pad * 2;
      const scale = Math.min(availW / iw, availH / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
    } else {
      const scale = Math.max(w / iw, h / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const [pxStr = "50%", pyStr = "50%"] = (category.imagePosition ?? "50% 50%").split(" ");
      const px = (parseFloat(pxStr) || 50) / 100;
      const py = (parseFloat(pyStr) || 50) / 100;
      const dx = (w - dw) * px;
      const dy = (h - dh) * py;
      ctx.drawImage(img, dx, dy, dw, dh);
    }
  }

  // Subtle top/bottom vignette & soft rim sheen
  const vig = ctx.createLinearGradient(0, 0, 0, h);
  vig.addColorStop(0, "rgba(7, 7, 10, 0.22)");
  vig.addColorStop(0.28, "rgba(7, 7, 10, 0)");
  vig.addColorStop(0.72, "rgba(7, 7, 10, 0.04)");
  vig.addColorStop(1, "rgba(7, 7, 10, 0.65)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  if (isReflection) {
    // Vertical fade-out transparency for floor reflection
    const fade = ctx.createLinearGradient(0, 0, 0, h);
    fade.addColorStop(0, "rgba(0,0,0,0.92)");
    fade.addColorStop(0.55, "rgba(0,0,0,0.62)");
    fade.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";
  } else {
    // Crisp category-accent glass rim
    roundRectPath(ctx, 2, 2, w - 4, h - 4, 34);
    ctx.strokeStyle = `rgba(${category.accentRgb}, 0.48)`;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Subtle index marker in lower-left corner
    ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
    ctx.font = '500 20px "Fira Code", monospace';
    ctx.fillText(category.indexLabel, 28, h - 26);

    ctx.beginPath();
    ctx.arc(w - 30, h - 32, 6, 0, Math.PI * 2);
    ctx.fillStyle = category.accentSoft;
    ctx.fill();
  }

  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createParticleGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255, 255, 255, 1)");
  g.addColorStop(0.35, "rgba(255, 255, 255, 0.65)");
  g.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function CarouselStage3D({
  categories,
  currentAngleRadRef,
  currentTiltRef,
  activeIndex,
  prefersReduced,
  onReady,
  onPanelClick,
  onPointerDragStart,
  onPointerDragMove,
  onPointerDragEnd,
}: CarouselStage3DProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  const onPanelClickRef = useRef(onPanelClick);
  onPanelClickRef.current = onPanelClick;

  const targetColorRef = useRef(new THREE.Color(categories[activeIndex]?.accentSoft ?? "#C084FC"));
  useEffect(() => {
    const accent = categories[activeIndex]?.accentSoft ?? "#C084FC";
    targetColorRef.current.set(accent);
  }, [activeIndex, categories]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    onReady(false);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = host.clientWidth || 720;
    const height = host.clientHeight || 430;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.visibility = "hidden";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 40);
    const updateCameraDistance = (w: number) => {
      camera.position.set(0, 0.05, w < 520 ? 9.4 : 8.3);
      camera.lookAt(0, -0.18, 0);
    };
    updateCameraDistance(width);

    const tiltGroup = new THREE.Group();
    const rotorGroup = new THREE.Group();
    tiltGroup.add(rotorGroup);
    scene.add(tiltGroup);

    const curvedGeo = createCurvedPanelGeometry(
      PANEL_WIDTH,
      PANEL_HEIGHT,
      CYLINDER_RADIUS,
      PANEL_CURVE_SEGMENTS,
    );

    const mainMeshes: THREE.Mesh[] = [];
    const mainMaterials: THREE.MeshBasicMaterial[] = [];
    const reflMeshes: THREE.Mesh[] = [];
    const reflMaterials: THREE.MeshBasicMaterial[] = [];
    const disposableTextures: THREE.Texture[] = [];

    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    let disposed = false;
    let ready = false;
    let shown = false;
    const loadedImages: HTMLImageElement[] = [];
    const loadingManager = new THREE.LoadingManager(() => {
      if (disposed) return;
      categories.forEach((cat, idx) => {
        const img = loadedImages[idx];
        const mainTex = buildPanelTexture(cat, img, false);
        mainTex.anisotropy = maxAniso;
        const reflTex = buildPanelTexture(cat, img, true);
        renderer.initTexture(mainTex);
        renderer.initTexture(reflTex);

        mainMaterials[idx].map = mainTex;
        mainMaterials[idx].needsUpdate = true;
        reflMaterials[idx].map = reflTex;
        reflMaterials[idx].needsUpdate = true;
        disposableTextures.push(mainTex, reflTex);
      });
      ready = true;
    });
    const imageLoader = new THREE.ImageLoader(loadingManager);

    categories.forEach((_, idx) => {
      const theta = idx * ANGLE_STEP_RAD;
      const x = Math.sin(theta) * CYLINDER_RADIUS;
      const z = Math.cos(theta) * CYLINDER_RADIUS;

      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color("#ffffff"),
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: true,
      });
      const mesh = new THREE.Mesh(curvedGeo, mat);
      mesh.position.set(x, 0.22, z);
      mesh.rotation.y = theta;
      mesh.userData = { index: idx };
      rotorGroup.add(mesh);
      mainMeshes.push(mesh);
      mainMaterials.push(mat);

      const rMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color("#d4d4d8"),
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const rMesh = new THREE.Mesh(curvedGeo, rMat);
      rMesh.position.set(x, -2.56, z);
      rMesh.rotation.y = theta;
      rMesh.scale.y = -0.56;
      rotorGroup.add(rMesh);
      reflMeshes.push(rMesh);
      reflMaterials.push(rMat);
    });
    categories.forEach((category, index) => {
      imageLoader.load(category.imageSrc, (image) => {
        if (!disposed) loadedImages[index] = image;
      });
    });

    // Subtle glowing ambient floating dust particles (THREE.Points)
    const particlePositions = new Float32Array(PARTICLE_COUNT * 3);
    const particleBase = new Float32Array(PARTICLE_COUNT * 3);
    const particleSeeds = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const pAngle = Math.random() * Math.PI * 2;
      const pRadius = 2.0 + Math.random() * 2.9;
      const px = Math.cos(pAngle) * pRadius;
      const py = (Math.random() - 0.5) * 3.8 + 0.1;
      const pz = Math.sin(pAngle) * pRadius * 0.85 - 0.4;
      particleBase[i * 3] = px;
      particleBase[i * 3 + 1] = py;
      particleBase[i * 3 + 2] = pz;
      particlePositions[i * 3] = px;
      particlePositions[i * 3 + 1] = py;
      particlePositions[i * 3 + 2] = pz;
      particleSeeds[i] = Math.random() * Math.PI * 2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const glowTex = createParticleGlowTexture();
    disposableTextures.push(glowTex);

    const particleColor = new THREE.Color(targetColorRef.current);
    const particleMat = new THREE.PointsMaterial({
      size: 0.085,
      map: glowTex,
      color: particleColor,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Raycaster for crisp clicking directly on 3D panels
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerDownClient = { x: 0, y: 0 };
    let activePointer: number | null = null;
    let dragged = false;

    const handlePointerDown = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0 || activePointer !== null) return;
      pointerDownClient = { x: e.clientX, y: e.clientY };
      activePointer = e.pointerId;
      dragged = false;
      onPointerDragStart(e.clientX);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (activePointer !== e.pointerId) return;
      dragged ||= Math.hypot(e.clientX - pointerDownClient.x, e.clientY - pointerDownClient.y) >= 6;
      onPointerDragMove(e.clientX);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (activePointer !== e.pointerId) return;
      activePointer = null;
      onPointerDragEnd();

      const moved = Math.hypot(e.clientX - pointerDownClient.x, e.clientY - pointerDownClient.y);
      if (e.type === "pointerup" && !dragged && moved < 6) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(mainMeshes, false);
        if (hits.length > 0) {
          const hitIndex = hits[0].object.userData.index as number;
          if (typeof hitIndex === "number") {
            onPanelClickRef.current(hitIndex);
          }
        }
      }
    };

    const domEl = renderer.domElement;
    domEl.style.touchAction = "pan-y";
    domEl.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextW = Math.max(1, entry.contentRect.width);
      const nextH = Math.max(1, entry.contentRect.height);
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      updateCameraDistance(nextW);
      renderer.setSize(nextW, nextH);
    });
    ro.observe(host);

    let rafId = 0;
    let lastNow = performance.now();

    const renderFrame = (now: number) => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (!ready) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      const elapsedSec = now * 0.001;

      const rotorAngle = currentAngleRadRef.current;
      rotorGroup.rotation.y = rotorAngle;
      tiltGroup.rotation.x = THREE.MathUtils.degToRad(currentTiltRef.current.x);
      tiltGroup.rotation.y = THREE.MathUtils.degToRad(currentTiltRef.current.y);

      // Depth-based brightness + gentle per-panel float without DOM style recalcs
      for (let i = 0; i < PANEL_COUNT; i++) {
        const worldAngle = i * ANGLE_STEP_RAD + rotorAngle;
        const frontness = (Math.cos(worldAngle) + 1) * 0.5;
        const tone = 0.34 + 0.66 * Math.pow(frontness, 1.35);
        mainMaterials[i].color.setRGB(tone, tone, tone);
        mainMaterials[i].opacity = 0.52 + 0.48 * Math.pow(frontness, 1.1);
        reflMaterials[i].opacity = (0.14 + 0.3 * Math.pow(frontness, 1.25));

        const floatOffset = prefersReduced
          ? 0
          : Math.sin(elapsedSec * (0.9 + i * 0.07) + i * 1.3) * 0.065;
        mainMeshes[i].position.y = 0.22 + floatOffset;
        reflMeshes[i].position.y = -2.56 + floatOffset * 0.55;
      }

      // Smoothly transition particle tint toward active category & drift gently
      particleColor.lerp(targetColorRef.current, Math.min(1, dt * 4.5));
      if (!prefersReduced) {
        const attr = particleGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const seed = particleSeeds[i];
          const bx = particleBase[i * 3];
          const by = particleBase[i * 3 + 1];
          const bz = particleBase[i * 3 + 2];
          attr.setXYZ(
            i,
            bx + Math.sin(elapsedSec * 0.35 + seed) * 0.16,
            by + Math.sin(elapsedSec * 0.28 + seed * 1.4) * 0.14,
            bz + Math.cos(elapsedSec * 0.32 + seed * 0.9) * 0.16,
          );
        }
        attr.needsUpdate = true;
        particles.rotation.y = rotorAngle * 0.18;
      }

      renderer.render(scene, camera);
      if (!shown) {
        shown = true;
        domEl.style.visibility = "visible";
        onReady(true);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      domEl.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);

      curvedGeo.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      mainMaterials.forEach((m) => m.dispose());
      reflMaterials.forEach((m) => m.dispose());
      disposableTextures.forEach((t) => t.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      if (domEl.parentNode === host) {
        host.removeChild(domEl);
      }
    };
  }, [categories, currentAngleRadRef, currentTiltRef, onReady, prefersReduced]);

  return (
    <div
      ref={hostRef}
      aria-label="Interactive 3D product category carousel"
      className="relative h-full w-full cursor-grab active:cursor-grabbing select-none"
    />
  );
}
