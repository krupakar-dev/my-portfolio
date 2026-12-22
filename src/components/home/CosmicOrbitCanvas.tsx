import { useEffect, useRef } from "react";
import earthUrl from "../../assets/images/archive-planet-earth.png";
import goldUrl from "../../assets/images/archive-planet-gold.png";
import iceUrl from "../../assets/images/archive-planet-ice.png";
import jupiterUrl from "../../assets/images/archive-planet-jupiter.png";
import marsUrl from "../../assets/images/archive-planet-mars.png";
import ochreUrl from "../../assets/images/archive-planet-ochre.png";
import saturnUrl from "../../assets/images/archive-planet-saturn.png";

interface OrbitMoon {
  orbitIdx: number;
  startAngle: number;
  speed: number;
  radius: number;
  textureIdx: number;
}

interface OrbitRing {
  rx: number;
  ry: number;
  tilt: number;
  alpha: number;
  dash: number[];
}

interface RisingDust {
  xOffset: number;
  phaseOffset: number;
  speed: number;
  size: number;
  alpha: number;
  swirlPhase: number;
  swirlAmp: number;
  isFragment: boolean;
  startRot: number;
  rotSpeed: number;
  poly: Array<[number, number]>;
}

interface StarParticle {
  x0: number;
  y0: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
  vx: number;
  vy: number;
}

interface ArchivePlanet {
  sprite: number;
  rx: number;
  ry: number;
  startAngle: number;
  speed: number;
  radius: number;
  spin: number;
  ringed?: boolean;
}

const ARCHIVE_PLANETS: ArchivePlanet[] = [
  { sprite: 0, rx: 243, ry: 113, startAngle: -0.5, speed: 0.018, radius: 53, spin: 0.006 },
  { sprite: 1, rx: 479, ry: 124, startAngle: -0.1, speed: -0.013, radius: 33, spin: -0.005 },
  { sprite: 2, rx: 342, ry: 139, startAngle: 2.34, speed: 0.022, radius: 40, spin: 0.007, ringed: true },
  { sprite: 3, rx: 352, ry: 182, startAngle: 0.6, speed: 0.020, radius: 27, spin: -0.008 },
  { sprite: 4, rx: 522, ry: 175, startAngle: -0.7, speed: -0.026, radius: 12, spin: 0.009 },
  { sprite: 5, rx: 286, ry: 141, startAngle: -2.4, speed: 0.029, radius: 13, spin: -0.010 },
  { sprite: 6, rx: 273, ry: 114, startAngle: 3.1, speed: -0.025, radius: 20, spin: 0.008 },
];

function createSeededRandom(seedInit: number) {
  let seed = seedInit;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/**
 * Generates an offscreen marbled, cratered planet texture matching the
 * warm antique sepia-ivory aesthetic.
 */
function buildPlanetTexture(size: number, seedInit: number, isLight: boolean): HTMLCanvasElement {
  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const c = off.getContext("2d");
  if (!c) return off;

  const r = size / 2;
  const rand = createSeededRandom(seedInit);

  c.save();
  c.beginPath();
  c.arc(r, r, r - 1, 0, Math.PI * 2);
  c.clip();

  const baseGrad = c.createRadialGradient(r * 0.72, r * 0.58, r * 0.08, r, r, r * 1.15);
  if (isLight) {
    baseGrad.addColorStop(0, "#d7ccba");
    baseGrad.addColorStop(0.55, "#9c8f7d");
    baseGrad.addColorStop(1, "#4e453b");
  } else {
    baseGrad.addColorStop(0, "#dfd5c3");
    baseGrad.addColorStop(0.42, "#8f8270");
    baseGrad.addColorStop(0.78, "#3e372e");
    baseGrad.addColorStop(1, "#181410");
  }
  c.fillStyle = baseGrad;
  c.fillRect(0, 0, size, size);

  for (let i = 0; i < 65; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const pr = r * (0.06 + rand() * 0.22);
    const dark = rand() > 0.36;
    const mg = c.createRadialGradient(px, py, 0, px, py, pr);
    if (dark) {
      mg.addColorStop(0, isLight ? "rgba(52, 44, 36, 0.42)" : "rgba(24, 19, 15, 0.62)");
      mg.addColorStop(1, "rgba(24, 19, 15, 0)");
    } else {
      mg.addColorStop(0, isLight ? "rgba(242, 234, 220, 0.36)" : "rgba(229, 219, 200, 0.42)");
      mg.addColorStop(1, "rgba(229, 219, 200, 0)");
    }
    c.fillStyle = mg;
    c.beginPath();
    c.arc(px, py, pr, 0, Math.PI * 2);
    c.fill();
  }

  for (let i = 0; i < 36; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const cr = r * (0.025 + rand() * 0.085);
    c.strokeStyle = isLight ? "rgba(245, 239, 228, 0.25)" : "rgba(228, 218, 200, 0.22)";
    c.lineWidth = Math.max(0.8, size * 0.006);
    c.beginPath();
    c.arc(px + cr * 0.14, py + cr * 0.14, cr, Math.PI * 0.8, Math.PI * 2.1);
    c.stroke();

    c.fillStyle = isLight ? "rgba(42, 35, 28, 0.28)" : "rgba(18, 15, 12, 0.42)";
    c.beginPath();
    c.arc(px, py, cr * 0.9, 0, Math.PI * 2);
    c.fill();
  }

  for (let i = 0; i < 160; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const ps = 0.5 + rand() * 1.4;
    c.fillStyle =
      rand() > 0.5 ? "rgba(240, 232, 218, 0.18)" : "rgba(18, 14, 11, 0.28)";
    c.fillRect(px, py, ps, ps);
  }

  const shade = c.createRadialGradient(r * 0.65, r * 0.48, r * 0.12, r * 1.05, r * 1.05, r * 1.25);
  shade.addColorStop(0, "rgba(255, 245, 225, 0.14)");
  shade.addColorStop(0.55, "rgba(0, 0, 0, 0.08)");
  shade.addColorStop(1, isLight ? "rgba(38, 30, 24, 0.58)" : "rgba(8, 6, 4, 0.86)");
  c.fillStyle = shade;
  c.fillRect(0, 0, size, size);

  c.strokeStyle = isLight ? "rgba(255, 250, 240, 0.35)" : "rgba(235, 224, 202, 0.32)";
  c.lineWidth = Math.max(1.2, size * 0.012);
  c.beginPath();
  c.arc(r, r, r - 1.5, -Math.PI * 0.68, Math.PI * 0.28);
  c.stroke();

  c.restore();
  return off;
}

/**
 * Pre-renders a soft radial halo sprite once so per-frame drawing avoids
 * allocating new CanvasGradient objects on every animation frame.
 */
function buildGlowSprite(size: number, innerColor: string, midColor: string): HTMLCanvasElement {
  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const c = off.getContext("2d");
  if (!c) return off;

  const r = size / 2;
  const g = c.createRadialGradient(r, r, r * 0.2, r, r, r);
  g.addColorStop(0, innerColor);
  g.addColorStop(0.5, midColor);
  g.addColorStop(1, "rgba(0, 0, 0, 0)");
  c.fillStyle = g;
  c.fillRect(0, 0, size, size);
  return off;
}

export default function CosmicOrbitCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let isLight = document.documentElement.dataset.theme === "light";
    const planetImages = [
      earthUrl,
      jupiterUrl,
      saturnUrl,
      marsUrl,
      iceUrl,
      goldUrl,
      ochreUrl,
    ].map((src) => {
      const image = new Image();
      image.src = src;
      return image;
    });

    let textures: HTMLCanvasElement[] = [];
    let coronaSprite: HTMLCanvasElement;
    let moonHaloSprite: HTMLCanvasElement;

    const rebuildSprites = () => {
      textures = [
        buildPlanetTexture(280, 107, isLight),
        buildPlanetTexture(120, 313, isLight),
        buildPlanetTexture(120, 571, isLight),
        buildPlanetTexture(120, 829, isLight),
        buildPlanetTexture(120, 991, isLight),
      ];
      coronaSprite = isLight
        ? buildGlowSprite(256, "rgba(110, 92, 70, 0.16)", "rgba(110, 92, 70, 0.05)")
        : buildGlowSprite(256, "rgba(230, 215, 190, 0.24)", "rgba(155, 138, 114, 0.09)");
      moonHaloSprite = isLight
        ? buildGlowSprite(96, "rgba(88, 72, 54, 0.12)", "rgba(88, 72, 54, 0.03)")
        : buildGlowSprite(96, "rgba(232, 220, 198, 0.16)", "rgba(232, 220, 198, 0.04)");
    };

    rebuildSprites();

    const rand = createSeededRandom(2026);

    const orbits: OrbitRing[] = [
      { rx: 1.0, ry: 0.27, tilt: -0.09, alpha: 0.42, dash: [] },
      { rx: 0.78, ry: 0.21, tilt: -0.15, alpha: 0.3, dash: [] },
      { rx: 1.24, ry: 0.34, tilt: -0.03, alpha: 0.22, dash: [4, 7] },
      { rx: 0.62, ry: 0.46, tilt: 0.42, alpha: 0.14, dash: [] },
    ];

    // Smooth, calm orbital speeds (purely time-derived — zero delta drift)
    const moons: OrbitMoon[] = [
      { orbitIdx: 0, startAngle: 0.25, speed: 0.14, radius: 19, textureIdx: 1 },
      { orbitIdx: 0, startAngle: 3.15, speed: 0.14, radius: 12, textureIdx: 2 },
      { orbitIdx: 1, startAngle: 1.15, speed: -0.19, radius: 22, textureIdx: 3 },
      { orbitIdx: 1, startAngle: 4.55, speed: -0.19, radius: 10, textureIdx: 4 },
      { orbitIdx: 2, startAngle: 2.35, speed: 0.09, radius: 13, textureIdx: 2 },
      { orbitIdx: 2, startAngle: 5.55, speed: 0.09, radius: 10, textureIdx: 1 },
      { orbitIdx: 3, startAngle: 0.9, speed: 0.11, radius: 8, textureIdx: 4 },
    ];

    const rising: RisingDust[] = Array.from({ length: 76 }, () => {
      const isFragment = rand() > 0.58;
      const sides = 5 + Math.floor(rand() * 3);
      const poly: Array<[number, number]> = Array.from({ length: sides }, (_, idx) => {
        const a = (idx / sides) * Math.PI * 2;
        const rad = 0.65 + rand() * 0.55;
        return [Math.cos(a) * rad, Math.sin(a) * rad];
      });
      return {
        xOffset: (rand() - 0.5) * 1.9,
        phaseOffset: rand(),
        speed: 0.024 + rand() * 0.038,
        size: isFragment ? 2.1 + rand() * 4.8 : 0.7 + rand() * 1.7,
        alpha: isFragment ? 0.5 + rand() * 0.42 : 0.35 + rand() * 0.52,
        swirlPhase: rand() * Math.PI * 2,
        swirlAmp: 8 + rand() * 20,
        isFragment,
        startRot: rand() * Math.PI * 2,
        rotSpeed: (rand() - 0.5) * 0.55,
        poly,
      };
    });

    const stars: StarParticle[] = Array.from({ length: 90 }, () => ({
      x0: rand(),
      y0: rand() * 0.86,
      size: 0.6 + rand() * 1.4,
      alpha: 0.18 + rand() * 0.6,
      phase: rand() * Math.PI * 2,
      speed: 0.55 + rand() * 1.35,
      vx: (rand() - 0.5) * 0.0025,
      vy: -0.001 - rand() * 0.002,
    }));

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawRingHalf = (
      cx: number,
      cy: number,
      baseRx: number,
      ring: OrbitRing,
      backHalf: boolean,
    ) => {
      const rx = baseRx * ring.rx;
      const ry = baseRx * ring.ry;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ring.tilt);
      ctx.setLineDash(ring.dash);
      ctx.strokeStyle = isLight
        ? `rgba(60, 48, 36, ${ring.alpha * (backHalf ? 0.5 : 0.88)})`
        : `rgba(229, 217, 196, ${ring.alpha * (backHalf ? 0.5 : 1)})`;
      ctx.lineWidth = backHalf ? 0.8 : 1.05;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, backHalf ? Math.PI : 0, backHalf ? Math.PI * 2 : Math.PI);
      ctx.stroke();
      ctx.restore();
    };

    const drawFrame = () => {
      const elapsed = 0;

      ctx.clearRect(0, 0, width, height);

      if (width >= 1024) {
        const artScale = Math.max(width / 1672, height / 848);
        const artOffsetX = (width - 1672 * artScale) / 2;
        const artOffsetY = (height - 848 * artScale) / 2;
        const centerX = 1041;
        const centerY = 310;
        const rings = [
          { rx: 190, ry: 46, speed: 0.2, phase: 0.6 },
          { rx: 300, ry: 78, speed: -0.15, phase: 2.2 },
          { rx: 410, ry: 112, speed: 0.11, phase: 3.8 },
          { rx: 560, ry: 165, speed: -0.08, phase: 5.1 },
        ];
        const tilt = -0.1;
        const cosTilt = Math.cos(tilt);
        const sinTilt = Math.sin(tilt);

        ctx.setTransform(
          dpr * artScale,
          0,
          0,
          dpr * artScale,
          dpr * artOffsetX,
          dpr * artOffsetY,
        );
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";

          const planets = ARCHIVE_PLANETS.map((planet) => {
          const angle = planet.startAngle + elapsed * planet.speed;
          const localX = Math.cos(angle) * planet.rx;
          const localY = Math.sin(angle) * planet.ry;
          return {
            ...planet,
            depth: Math.sin(angle),
            x: centerX + localX * cosTilt - localY * sinTilt,
            y: centerY + localX * sinTilt + localY * cosTilt,
          };
          });

          // Resolve intersections in a few fixed iterations. This keeps independently
          // orbiting planets separated even when their paths cross.
          for (let pass = 0; pass < 12; pass++) {
            let resolved = false;
            for (let i = 0; i < planets.length; i++) {
              for (let j = i + 1; j < planets.length; j++) {
                const a = planets[i];
                const b = planets[j];
                let dx = b.x - a.x;
                let dy = b.y - a.y;
                let distance = Math.hypot(dx, dy);
                const minimum = a.radius + b.radius + 16;
                if (distance >= minimum) continue;

                if (distance < 0.001) {
                  dx = 1;
                  dy = 0;
                  distance = 1;
                }

                const overlap = (minimum - distance) * 0.5;
                const nx = dx / distance;
                const ny = dy / distance;
                a.x -= nx * overlap;
                a.y -= ny * overlap;
                b.x += nx * overlap;
                b.y += ny * overlap;
                resolved = true;
              }
            }
            if (!resolved) break;
          }

          for (const ring of rings) {
            ctx.save();
            ctx.translate(centerX, centerY);
            ctx.rotate(tilt);
            ctx.strokeStyle = isLight
              ? "rgba(60, 48, 36, 0.24)"
              : "rgba(229, 217, 196, 0.24)";
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.ellipse(0, 0, ring.rx, ring.ry, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          planets.sort((a, b) => a.depth - b.depth);

        const drawSaturnRings = (x: number, y: number, radius: number, front: boolean) => {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(-0.12);
          for (const [scale, alpha, lineWidth] of [
            [1.82, 0.5, 1.1],
            [1.58, 0.8, 1.5],
            [1.34, 0.45, 0.9],
          ]) {
            ctx.beginPath();
            ctx.ellipse(
              0,
              0,
              radius * scale,
              radius * 0.48 * scale,
              0,
              front ? 0 : Math.PI,
              front ? Math.PI : Math.PI * 2,
            );
            ctx.strokeStyle = `rgba(230, 187, 127, ${alpha})`;
            ctx.lineWidth = lineWidth;
            ctx.stroke();
          }
          ctx.restore();
        };

        for (const planet of planets) {
          const image = planetImages[planet.sprite];
          if (!image.complete || image.naturalWidth === 0) continue;

          const radius = planet.radius * (1 + planet.depth * 0.035);
          if (planet.ringed) drawSaturnRings(planet.x, planet.y, radius, false);

          ctx.save();
          ctx.translate(planet.x, planet.y);
          ctx.rotate(elapsed * planet.spin);
          ctx.shadowColor = "rgba(227, 181, 119, 0.22)";
          ctx.shadowBlur = radius * 0.24;
          ctx.drawImage(image, -radius, -radius, radius * 2, radius * 2);
          ctx.restore();

          if (planet.ringed) drawSaturnRings(planet.x, planet.y, radius, true);
        }

        for (const [index, ring] of rings.entries()) {
          const angle = elapsed * ring.speed + ring.phase;
          const localX = Math.cos(angle) * ring.rx;
          const localY = Math.sin(angle) * ring.ry;
          const x = centerX + localX * cosTilt - localY * sinTilt;
          const y = centerY + localX * sinTilt + localY * cosTilt;
          const glow = ctx.createRadialGradient(x, y, 0, x, y, 12);
          glow.addColorStop(0, "rgba(255, 236, 190, 0.9)");
          glow.addColorStop(0.25, "rgba(224, 179, 111, 0.36)");
          glow.addColorStop(1, "rgba(224, 179, 111, 0)");
          ctx.fillStyle = glow;
          ctx.fillRect(x - 12, y - 12, 24, 24);

          if (index === 0) {
            ctx.fillStyle = "rgba(255, 244, 216, 0.92)";
            ctx.beginPath();
            ctx.arc(x, y, 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        for (const d of rising.slice(0, 32)) {
          const life = (d.phaseOffset + elapsed * d.speed) % 1;
          const fade = Math.sin(life * Math.PI);
          const x =
            1005 +
            d.xOffset * (32 + life * 160) +
            Math.sin(elapsed * 0.6 + d.swirlPhase) * d.swirlAmp * life;
          const y = 570 - life * 250;
          ctx.globalAlpha = d.alpha * fade * 0.65;
          ctx.fillStyle = d.isFragment ? "rgba(87, 67, 45, 0.9)" : "#f0cf92";
          ctx.beginPath();
          ctx.arc(x, y, d.isFragment ? d.size * 0.55 : d.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        return;
      }

      const isMobile = width < 768;
      const cx = isMobile ? width * 0.52 : width * 0.655;
      const cy = (isMobile ? height * 0.56 : height * 0.39) + Math.sin(elapsed * 0.45) * 5;
      const mainR = isMobile
        ? Math.min(width * 0.14, 54)
        : Math.min(width * 0.066, 84);
      const baseRx = mainR * 2.55;

      // 1. Smoothly drifting & breathing starfield (modulo wrapped, zero jumps)
      const starRgb = isLight ? "74, 62, 48" : "243, 236, 222";
      for (const s of stars) {
        const sx = (((s.x0 + elapsed * s.vx) % 1) + 1) % 1 * width;
        const sy = (((s.y0 + elapsed * s.vy) % 0.88) + 0.88) % 0.88 * height;
        const twinkle = 0.85;
        ctx.fillStyle = `rgba(${starRgb}, ${s.alpha * twinkle * (isLight ? 0.4 : 1)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Vertical subtle astrolabe axis line
      const axisGrad = ctx.createLinearGradient(cx, cy - mainR * 2.6, cx, cy + mainR * 2.4);
      const axisRgb = isLight ? "60, 48, 36" : "229, 217, 196";
      axisGrad.addColorStop(0, `rgba(${axisRgb}, 0)`);
      axisGrad.addColorStop(0.5, `rgba(${axisRgb}, 0.26)`);
      axisGrad.addColorStop(1, `rgba(${axisRgb}, 0)`);
      ctx.strokeStyle = axisGrad;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(cx, cy - mainR * 2.5);
      ctx.lineTo(cx, cy + mainR * 2.2);
      ctx.stroke();

      // 3. Smoothly rising fragments & dust lifting from the open book
      const bookOriginY = isMobile ? height * 0.78 : height * 0.64;
      const spreadW = mainR * 2.15;
      const fragRgb = isLight ? "72, 60, 47" : "165, 150, 128";
      const dustRgb = isLight ? "92, 76, 56" : "242, 231, 206";
      for (const d of rising) {
        const life = (d.phaseOffset + elapsed * d.speed) % 1;
        const fade = Math.pow(Math.sin(life * Math.PI), 1.35);
        const rxPos =
          cx +
          d.xOffset * spreadW * (0.28 + life * 0.72) +
          Math.sin(elapsed * 0.6 + d.swirlPhase) * d.swirlAmp * life;
        const ryPos = bookOriginY - life * (bookOriginY - (cy - mainR * 0.25));

        if (d.isFragment) {
          ctx.save();
          ctx.translate(rxPos, ryPos);
          ctx.rotate(d.startRot + elapsed * d.rotSpeed);
          ctx.fillStyle = `rgba(${fragRgb}, ${d.alpha * fade * (isLight ? 0.72 : 1)})`;
          ctx.beginPath();
          d.poly.forEach(([vx, vy], idx) => {
            if (idx === 0) ctx.moveTo(vx * d.size, vy * d.size);
            else ctx.lineTo(vx * d.size, vy * d.size);
          });
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        } else {
          ctx.fillStyle = `rgba(${dustRgb}, ${d.alpha * fade * (isLight ? 0.55 : 1)})`;
          ctx.beginPath();
          ctx.arc(rxPos, ryPos, d.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 4. Back halves of elliptical orbital rings
      for (const ring of orbits) {
        drawRingHalf(cx, cy, baseRx, ring, true);
      }

      // Compute smooth moon positions directly from elapsed time
      const sizeScale = isMobile ? 0.65 : Math.min(1.05, width / 1280);
      const moonStates = moons.map((m) => {
        const angle = m.startAngle + elapsed * m.speed;
        const ring = orbits[m.orbitIdx];
        const rx = baseRx * ring.rx;
        const ry = baseRx * ring.ry;
        const lx = Math.cos(angle) * rx;
        const ly = Math.sin(angle) * ry;
        const cosT = Math.cos(ring.tilt);
        const sinT = Math.sin(ring.tilt);
        const x = cx + lx * cosT - ly * sinT;
        const y = cy + lx * sinT + ly * cosT;
        const depth = Math.sin(angle);
        const scale = 0.76 + (depth + 1) * 0.21;
        return { m, x, y, depth, r: m.radius * scale * Math.max(0.7, sizeScale) };
      });

      const drawMoon = (ms: (typeof moonStates)[number]) => {
        const tex = textures[ms.m.textureIdx];
        if (ms.depth >= 0) {
          const hr = ms.r * 1.9;
          ctx.drawImage(moonHaloSprite, ms.x - hr, ms.y - hr, hr * 2, hr * 2);
        }
        ctx.save();
        ctx.globalAlpha = ms.depth < 0 ? 0.72 : 1;
        ctx.drawImage(tex, ms.x - ms.r, ms.y - ms.r, ms.r * 2, ms.r * 2);
        ctx.restore();
      };

      // 5. Moons behind central planet
      moonStates
        .filter((s) => s.depth < 0)
        .sort((a, b) => a.depth - b.depth)
        .forEach(drawMoon);

      // 6. Central textured planet with cached soft corona sprite
      const cr = mainR * 1.95;
      ctx.drawImage(coronaSprite, cx - cr, cy - cr, cr * 2, cr * 2);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(elapsed * 0.025);
      ctx.drawImage(textures[0], -mainR, -mainR, mainR * 2, mainR * 2);
      ctx.restore();

      // 7. Front halves of elliptical orbital rings
      for (const ring of orbits) {
        drawRingHalf(cx, cy, baseRx, ring, false);
      }

      // 8. Moons in front of central planet
      moonStates
        .filter((s) => s.depth >= 0)
        .sort((a, b) => a.depth - b.depth)
        .forEach(drawMoon);
    };

    const redraw = () => {
      resize();
      drawFrame();
    };

    const observer = new MutationObserver(() => {
      const nextLight = document.documentElement.dataset.theme === "light";
      if (nextLight !== isLight) {
        isLight = nextLight;
        rebuildSprites();
        redraw();
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    planetImages.forEach((image) => image.addEventListener("load", redraw));
    window.addEventListener("resize", redraw);
    redraw();

    return () => {
      observer.disconnect();
      planetImages.forEach((image) => image.removeEventListener("load", redraw));
      window.removeEventListener("resize", redraw);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
