import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { ArrowRight, Pause, Play, ArrowDownRight } from "lucide-react";
import { PILLARS } from "../data/pillars";
import {
  CARD_ASPECT,
  buildCardGeometry,
  buildFrontTexture,
  buildShadowTexture,
} from "../lib/threeCards";

function cubicBezier(p1x, p1y, p2x, p2y) {
  const cx = 3 * p1x;
  const bx = 3 * (p2x - p1x) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * p1y;
  const by = 3 * (p2y - p1y) - cy;
  const ay = 1 - cy - by;
  const sampleX = (t) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t) => ((ay * t + by) * t + cy) * t;
  const sampleDX = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const err = sampleX(t) - x;
      if (Math.abs(err) < 1e-4) break;
      const dx = sampleDX(t);
      if (Math.abs(dx) < 1e-5) break;
      t -= err / dx;
    }
    return sampleY(Math.max(0, Math.min(1, t)));
  };
}

const GLIDE_EASE = cubicBezier(0.25, 0.75, 0.2, 1);
const ENTRANCE_EASE = cubicBezier(0.16, 1, 0.3, 1);
const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const lerp = (a, b, t) => a + (b - a) * t;

const ARC_SLOTS = [
  { dx: 0, dy: 0, h: 370, rz: 0, ry: 0 },
  { dx: 240, dy: 22, h: 288, rz: 4, ry: 16 },
  { dx: 445, dy: 42, h: 268, rz: 8, ry: 26 },
  { dx: 645, dy: 76, h: 252, rz: 12, ry: 34 },
  { dx: 840, dy: 112, h: 236, rz: 15, ry: 40 },
];

function evalArcSlot(k, u, isPhone) {
  const ak = Math.min(Math.abs(k), 4);
  const sign = k < 0 ? -1 : 1;
  const i0 = Math.floor(ak);
  const i1 = Math.min(i0 + 1, 4);
  const f = ak - i0;
  const s0 = ARC_SLOTS[i0];
  const s1 = ARC_SLOTS[i1];
  const spread = isPhone ? 1.02 : 1;

  const dx = lerp(s0.dx, s1.dx, f) * sign * u * spread;
  const dy = lerp(s0.dy, s1.dy, f) * u;
  const h = lerp(s0.h, s1.h, f) * u;
  const rz = lerp(s0.rz, s1.rz, f) * sign;
  const ry = lerp(s0.ry, s1.ry, f) * sign;
  const z = -ak * 34 * u;
  const op = ak <= 3.3 ? 1 : clamp(1 - (ak - 3.3) / 0.6);

  return { dx, dy, h, rz, ry, z, op };
}

const StrideShowcase = ({ activePillarIndex, onPillarChange }) => {
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  const arcRef = useRef(null);

  const [autoplay, setAutoplay] = useState(() => {
    if (typeof window !== "undefined") {
      return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return true;
  });
  const [titleState, setTitleState] = useState({
    index: activePillarIndex,
    dir: 1,
    key: 0,
  });
  const [counterDisplay, setCounterDisplay] = useState(PILLARS[activePillarIndex].num);
  const [counterPhase, setCounterPhase] = useState("idle");

  const animRef = useRef({
    pos: -2.4,
    target: activePillarIndex,
    tween: null,
    dragging: false,
    dragStartX: 0,
    dragPos0: 0,
    dragMoved: false,
    dragVel: 0,
    lastDragX: 0,
    lastDragTime: 0,
    lastInteraction: performance.now(),
    autoplay: true,
    reducedMotion: false,
  });

  useEffect(() => {
    animRef.current.autoplay = autoplay;
  }, [autoplay]);

  const triggerFlavourVisuals = useCallback(
    (newIdx, dir = 1) => {
      const pillar = PILLARS[newIdx];
      onPillarChange?.(newIdx);
      setTitleState((prev) => ({ index: newIdx, dir, key: prev.key + 1 }));

      if (animRef.current.reducedMotion) {
        setCounterDisplay(pillar.num);
        return;
      }

      setCounterPhase("out");
      setTimeout(() => {
        setCounterDisplay(pillar.num);
        setCounterPhase("in");
        setTimeout(() => setCounterPhase("idle"), 380);
      }, 140);
    },
    [onPillarChange]
  );

  const goTo = useCallback(
    (nextTarget, customDur) => {
      const st = animRef.current;
      const dir = nextTarget >= st.target ? 1 : -1;
      const dist = Math.abs(nextTarget - st.pos);
      const dur = customDur ?? 650 + Math.max(0, dist - 1) * 160;
      const oldFlav = ((Math.round(st.target) % 5) + 5) % 5;
      const newFlav = ((Math.round(nextTarget) % 5) + 5) % 5;

      st.target = Math.round(nextTarget);
      st.lastInteraction = performance.now();

      if (st.reducedMotion) {
        st.pos = st.target;
        st.tween = null;
        if (oldFlav !== newFlav) triggerFlavourVisuals(newFlav, dir);
        return;
      }

      st.tween = {
        from: st.pos,
        to: st.target,
        start: performance.now(),
        dur,
        ease: GLIDE_EASE,
        triggeredReveal: false,
        newFlav,
        oldFlav,
        dir,
      };
    },
    [triggerFlavourVisuals]
  );

  // Entrance sweep
  useEffect(() => {
    const st = animRef.current;
    st.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (st.reducedMotion) {
      st.pos = activePillarIndex;
    } else {
      st.pos = -2.6;
      st.target = activePillarIndex;
      st.tween = {
        from: -2.6,
        to: activePillarIndex,
        start: performance.now() + 180,
        dur: 1400,
        ease: ENTRANCE_EASE,
        triggeredReveal: true,
        newFlav: activePillarIndex,
        oldFlav: activePillarIndex,
        dir: 1,
      };
    }
  }, []);

  // Autoplay
  useEffect(() => {
    const interval = setInterval(() => {
      const st = animRef.current;
      if (!st.autoplay || st.dragging || st.reducedMotion || document.hidden) return;
      if (performance.now() - st.lastInteraction < 3400) return;
      const heroEl = heroRef.current;
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      const visibleH = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
      if (visibleH / rect.height >= 0.6) {
        goTo(st.target + 1);
      }
    }, 450);
    return () => clearInterval(interval);
  }, [goTo]);

  // Arrow keys
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const heroEl = heroRef.current;
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      const visibleH = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
      if (visibleH / rect.height < 0.5) return;
      goTo(animRef.current.target + (e.key === "ArrowRight" ? 1 : -1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo]);

  // Self-contained Three.js Hero Arc (only renders when Hero is in viewport!)
  useEffect(() => {
    const canvas = canvasRef.current;
    const heroEl = heroRef.current;
    if (!canvas || !heroEl) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;

    const scene = new THREE.Scene();
    scene.add(new THREE.AmbientLight(0xffffff, 2.6));
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.45);
    keyLight.position.set(0, 0.6, 1.5);
    scene.add(keyLight);

    const camera = new THREE.PerspectiveCamera(45, 1, 10, 10000);
    const { front: frontGeo } = buildCardGeometry();
    const shadowGeo = new THREE.PlaneGeometry(1.25, 1.04 * CARD_ASPECT);
    const shadowTex = buildShadowTexture();

    const frontTextures = PILLARS.map((p) => buildFrontTexture(p, null));
    Promise.all([
      document.fonts?.load('800 40px "Plus Jakarta Sans"').catch(() => {}),
      document.fonts?.load('500 20px "DM Mono"').catch(() => {}),
    ]).then(() => {
      PILLARS.forEach((p, idx) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          const oldTex = frontTextures[idx];
          frontTextures[idx] = buildFrontTexture(p, img);
          oldTex.dispose();
        };
        img.src = p.image;
      });
    });

    const pool = Array.from({ length: 9 }, () => {
      const group = new THREE.Group();
      group.rotation.order = "ZYX";
      const frontMat = new THREE.MeshBasicMaterial({
        map: frontTextures[0],
        transparent: true,
        alphaTest: 0.45,
      });
      const frontMesh = new THREE.Mesh(frontGeo, frontMat);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      });
      const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.renderOrder = -1;
      group.add(frontMesh);
      scene.add(group);
      scene.add(shadowMesh);
      return { group, frontMesh, frontMat, shadowMesh, shadowMat, currentFlav: -1, slotK: 0 };
    });

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();
    const handleArcRay = (clientX, clientY) => {
      const rect = heroEl.getBoundingClientRect();
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, camera);
      const meshes = [];
      pool.forEach((b, idx) => {
        if (b.group.visible) {
          b.frontMesh.userData.poolIdx = idx;
          meshes.push(b.frontMesh);
        }
      });
      const hits = raycaster.intersectObjects(meshes, false);
      if (hits.length > 0) return pool[hits[0].object.userData.poolIdx].slotK;
      return null;
    };
    if (arcRef.current) arcRef.current._raycastK = handleArcRay;

    let vw = heroEl.clientWidth;
    let vh = heroEl.clientHeight;
    const handleResize = () => {
      vw = heroEl.clientWidth;
      vh = heroEl.clientHeight;
      const isPhone = window.innerWidth < 820;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isPhone ? 1.75 : 2));
      renderer.setSize(vw, vh, false);
      const D = clamp(1500 * Math.min(vw / 1440, vh / 900), 1000, 2200);
      camera.position.set(0, 0, D);
      camera.fov = (2 * Math.atan(vh / 2 / D) * 180) / Math.PI;
      camera.aspect = vw / vh;
      camera.near = 10;
      camera.far = 4 * D;
      camera.updateProjectionMatrix();
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    // Pause WebGL rendering when Hero is scrolled off-screen for buttery smooth page scroll
    let isHeroVisible = true;
    const visObs = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 }
    );
    visObs.observe(heroEl);

    let rafId = 0;
    const tick = (now) => {
      rafId = requestAnimationFrame(tick);
      if (!isHeroVisible) return;

      const st = animRef.current;
      const isPhone = window.innerWidth < 820;

      if (st.tween) {
        const elapsed = now - st.tween.start;
        if (elapsed >= 0) {
          const t = clamp(elapsed / st.tween.dur);
          st.pos = lerp(st.tween.from, st.tween.to, st.tween.ease(t));
          if (!st.tween.triggeredReveal && t >= 0.12) {
            st.tween.triggeredReveal = true;
            if (st.tween.oldFlav !== st.tween.newFlav) {
              triggerFlavourVisuals(st.tween.newFlav, st.tween.dir);
            }
          }
          if (t >= 1) {
            st.pos = st.tween.to;
            st.tween = null;
          }
        }
      }

      const u = isPhone ? Math.min(vw / 560, vh / 980) : Math.min(vw / 1440, vh / 900);
      const cx = vw / 2;
      const cy = isPhone ? vh * 0.4 : vh / 2 - 76 * u;

      const baseJ = Math.floor(st.pos);
      let poolIdx = 0;
      for (let offset = -4; offset <= 4; offset++) {
        const j = baseJ + offset;
        const bar = pool[poolIdx++];
        const flav = ((j % 5) + 5) % 5;

        if (bar.currentFlav !== flav || bar.frontMat.map !== frontTextures[flav]) {
          bar.frontMat.map = frontTextures[flav];
          bar.frontMat.needsUpdate = true;
          bar.currentFlav = flav;
        }

        const k = j - st.pos;
        bar.slotK = k;
        const slot = evalArcSlot(k, u, isPhone);
        const floatB = st.reducedMotion ? 0 : Math.sin((now / 4600) * Math.PI * 2 + 1.37 * j);

        if (slot.op <= 0.01) {
          bar.group.visible = false;
          bar.shadowMesh.visible = false;
          continue;
        }
        bar.group.visible = true;
        bar.shadowMesh.visible = true;

        const scaleBase = slot.h / CARD_ASPECT;
        const y = cy + slot.dy - (0.5 * floatB + 0.5) * 9 * u;
        const rz = slot.rz + 0.4 * floatB;

        bar.group.position.set(cx + slot.dx - vw / 2, vh / 2 - y, slot.z);
        bar.group.scale.set(scaleBase, scaleBase, scaleBase);
        bar.group.rotation.set(0, (slot.ry * Math.PI) / 180, (-rz * Math.PI) / 180);
        bar.frontMat.opacity = slot.op;

        const edgeScale = Math.max(0.3, Math.abs(Math.cos((slot.ry * Math.PI) / 180)));
        bar.shadowMesh.position.set(
          cx + slot.dx - vw / 2,
          vh / 2 - (y + slot.h * 0.06),
          slot.z - slot.h * 0.3
        );
        bar.shadowMesh.scale.set(scaleBase * edgeScale, scaleBase, 1);
        bar.shadowMesh.rotation.set(0, 0, (-rz * Math.PI) / 180);
        bar.shadowMat.opacity = 0.42 * slot.op;
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      visObs.disconnect();
      window.removeEventListener("resize", handleResize);
      frontGeo.dispose();
      shadowGeo.dispose();
      shadowTex.dispose();
      frontTextures.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, [triggerFlavourVisuals]);

  const handlePointerDown = (e) => {
    if (e.button !== 0) return;
    const st = animRef.current;
    st.dragStartX = e.clientX;
    st.dragPos0 = st.pos;
    st.dragMoved = false;
    st.dragVel = 0;
    st.lastDragX = e.clientX;
    st.lastDragTime = performance.now();
    st.lastInteraction = performance.now();
  };

  const handlePointerMove = (e) => {
    const st = animRef.current;
    if (e.buttons === 0 && !st.dragging) return;
    const dx = e.clientX - st.dragStartX;
    if (!st.dragging && Math.abs(dx) > 6) {
      st.dragging = true;
      st.dragMoved = true;
      st.tween = null;
      e.currentTarget.setPointerCapture?.(e.pointerId);
      document.body.classList.add("dragging");
    }
    if (st.dragging) {
      const vw = heroRef.current?.clientWidth || window.innerWidth;
      const vh = heroRef.current?.clientHeight || window.innerHeight;
      const isPhone = window.innerWidth < 820;
      const u = isPhone ? Math.min(vw / 560, vh / 980) : Math.min(vw / 1440, vh / 900);
      const slotPx = 240 * u * (isPhone ? 1.02 : 1);
      const now = performance.now();
      const dt = Math.max(1, now - st.lastDragTime);
      const instVel = -(e.clientX - st.lastDragX) / slotPx / dt;
      st.dragVel = lerp(st.dragVel, instVel, 0.4);
      st.lastDragX = e.clientX;
      st.lastDragTime = now;
      st.lastInteraction = now;
      st.pos = st.dragPos0 - dx / slotPx;
    }
  };

  const finishDrag = (e) => {
    const st = animRef.current;
    if (st.dragging) {
      st.dragging = false;
      document.body.classList.remove("dragging");
      e.currentTarget.releasePointerCapture?.(e.pointerId);
      const to = Math.round(st.pos + clamp(st.dragVel * 220, -2, 2));
      const snapDur = Math.max(380, 650 * Math.min(1, Math.abs(to - st.pos) + 0.35));
      goTo(to, snapDur);
    } else if (!st.dragMoved && e.type === "pointerup") {
      const k = arcRef.current?._raycastK?.(e.clientX, e.clientY);
      if (k !== null && k !== undefined && Math.abs(k) > 0.3) {
        goTo(st.target + Math.round(k));
      }
    }
  };

  const activePillar = PILLARS[titleState.index];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden select-none bg-white border-b border-[#E5E5E5]"
      style={{ height: "100svh", minHeight: "620px" }}
    >
      {/* Crisp Architectural Dot Grid Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage: "radial-gradient(#D4D4D4 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Subtle Monochrome Concentric Rings */}
      <div className="stride-rings-mono pointer-events-none" aria-hidden="true" />

      {/* Local Three.js WebGL Canvas (scoped to Hero so scrolling below is 100% native & lag-free) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 2 }}
      />

      {/* Interactive Drag / Click Hit Layer */}
      <div
        ref={arcRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
        style={{ touchAction: "pan-y", zIndex: 5 }}
      />

      {/* Top-left Identity Pill */}
      <div
        className="absolute top-20 left-5 sm:left-10 pointer-events-none hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAFAFA] border border-[#E5E5E5] shadow-sm"
        style={{ zIndex: 20 }}
      >
        <span className="w-2 h-2 rounded-full bg-[#0A0A0A] animate-pulse" />
        <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#0A0A0A]">
          Abu Hurairah · Full-Stack &amp; AI Systems
        </span>
      </div>

      {/* Next Arrow Button */}
      <button
        onClick={() => goTo(animRef.current.target + 1)}
        aria-label="Next showcase card"
        className="stride-next-btn-mono group"
        style={{ zIndex: 20 }}
      >
        <ArrowRight
          size={18}
          strokeWidth={2}
          className="text-white transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </button>

      {/* Per-Letter Rising Title */}
      <h1
        aria-live="polite"
        className="stride-hero-title-mono"
        style={{ zIndex: 20 }}
      >
        {activePillar.name.split(" ").map((word, wIdx) => (
          <span key={`${titleState.key}-${wIdx}`} className="inline-block whitespace-nowrap mx-[0.14em]">
            {word.split("").map((ch, cIdx) => (
              <span
                key={cIdx}
                className="stride-letter-in inline-block"
                style={{
                  animationDelay: `${80 + (wIdx * 5 + cIdx) * 20}ms`,
                  "--from-y": titleState.dir >= 0 ? "110%" : "-110%",
                }}
              >
                {ch}
              </span>
            ))}
          </span>
        ))}
      </h1>

      {/* Quick Actions under Title */}
      <div className="stride-hero-actions flex items-center gap-3" style={{ zIndex: 20 }}>
        <a
          href={activePillar.projectUrl}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0A0A0A] hover:bg-[#262626] text-white font-mono text-[11px] uppercase tracking-wider font-medium transition-all hover:scale-105 no-underline shadow-sm"
        >
          View Projects <ArrowDownRight size={13} />
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white hover:bg-[#F5F5F5] text-[#0A0A0A] border border-[#D4D4D4] hover:border-[#0A0A0A] font-mono text-[11px] uppercase tracking-wider font-medium transition-all no-underline"
        >
          Get In Touch ↗
        </a>
      </div>

      {/* Subtle Outline Counter (01–05) */}
      <div
        className={`stride-counter-mono ${
          counterPhase === "out"
            ? "stride-fade-out"
            : counterPhase === "in"
            ? "stride-fade-in"
            : ""
        }`}
        style={{ zIndex: 1 }}
      >
        {counterDisplay}
      </div>

      {/* Autoplay Toggle */}
      <button
        aria-pressed={autoplay}
        onClick={() => {
          animRef.current.lastInteraction = performance.now();
          setAutoplay((a) => !a);
        }}
        className="stride-autoplay-btn"
        style={{ zIndex: 20 }}
      >
        <span className="w-[26px] h-[26px] rounded-full border border-[#0A0A0A]/30 bg-white flex items-center justify-center">
          {autoplay ? (
            <Pause size={11} className="text-[#0A0A0A]" />
          ) : (
            <Play size={11} className="text-[#0A0A0A] ml-0.5" />
          )}
        </span>
        <span className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#525252]">
          Autoplay
        </span>
      </button>
    </section>
  );
};

export default StrideShowcase;
