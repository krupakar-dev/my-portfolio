import { useEffect, useRef, useState } from "react";
import type { PointerEvent, ReactNode } from "react";

// Clockwise from north
const SKILLS = [
  { name: "JAVA", x: 200, y: 71 },
  { name: "SPRING", x: 322, y: 201 },
  { name: "REACT", x: 200, y: 331 },
  { name: "SQL", x: 76, y: 201 },
];

// Generated grain and stains, so no image files are needed
const noise = (freq: number, rgb: number[], gain: number, cut: number) => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='460' height='460'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='4' seed='11'/><feColorMatrix values='0 0 0 0 ${rgb[0]} 0 0 0 0 ${rgb[1]} 0 0 0 0 ${rgb[2]} ${gain} 0 0 0 ${cut}'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};
const grain = noise(0.8, [0.2, 0.12, 0.04], 1.8, -0.7);
const foxing = noise(0.022, [0.38, 0.2, 0.05], 3.2, -1.5);
const patina = noise(0.035, [0.1, 0.2, 0.14], 4, -1.9);

const css = `
.sc{position:relative;width:min(100%,460px);aspect-ratio:1;margin:auto;perspective:900px;
  font-family:'Cormorant Garamond',Georgia,serif}
.sc-shadow{position:absolute;left:12%;right:12%;bottom:-2%;height:12%;border-radius:50%;
  background:radial-gradient(closest-side,rgba(0,0,0,.6),transparent)}
.sc-body{position:absolute;inset:5%;transform-style:preserve-3d;will-change:transform}
.sc-layer{position:absolute;inset:0;width:100%;height:100%;border-radius:50%;overflow:visible}
.sc-rim{background:${grain},${patina},conic-gradient(from 30deg,#3a2a10,#8a6a2e,#4a3614,#2a1d09,#7d5f28,#a98a48,#3f2e11,#3a2a10);
  box-shadow:inset 0 0 0 2px #e0bd6c,inset 0 0 0 5px #38270c,inset 0 0 18px #170f03}
.sc-face{inset:12%;width:76%;height:76%;background:${grain},${foxing},radial-gradient(circle at 45% 40%,#fffdf5,#f3ead2 60%,#c9b27d);
  box-shadow:0 0 0 3px #2e2009,0 0 0 7px #c9a45a,0 0 0 9px #4a3512,inset 0 6px 18px rgba(60,38,6,.55)}
.sc-label{fill:#4a3410;stroke:#fbf5e4;stroke-width:4px;paint-order:stroke;font-size:15px;font-weight:700;letter-spacing:1.5px;
  cursor:pointer;transition:fill .5s,font-size .5s;outline:none}
.sc-label.on{fill:#8a2a12;font-size:18px}
.sc-label:focus-visible{text-decoration:underline}
.sc-glint{inset:0;pointer-events:none;background:conic-gradient(transparent 0 40deg,rgba(255,240,190,.5) 62deg,transparent 90deg 220deg,rgba(255,240,190,.25) 245deg,transparent 270deg);
  -webkit-mask:radial-gradient(closest-side,transparent 77%,#000 78%);mask:radial-gradient(closest-side,transparent 77%,#000 78%);animation:sc-turn 9s linear infinite}
@keyframes sc-turn{from{transform:translateZ(14px) rotate(0)}to{transform:translateZ(14px) rotate(360deg)}}
.sc-glass{pointer-events:none;background:radial-gradient(circle at var(--gx,35%) var(--gy,25%),
  rgba(255,250,235,.3),rgba(255,250,235,.06) 26%,transparent 50%);
  box-shadow:inset 0 0 30px rgba(20,10,0,.45)}
@keyframes sc-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.sc-glint{animation:none}}
`;

// A two-tone ray gives the star its bevelled, raised look
const Ray = ({ angle, length, width }: { angle: number; length: number; width: number }) => (
  <g transform={`rotate(${angle} 200 200)`}>
    <path d={`M200 ${200 - length}L${200 - width} 200H200Z`} fill="url(#sc-light)" />
    <path d={`M200 ${200 - length}L${200 + width} 200H200Z`} fill="url(#sc-dark)" />
  </g>
);

// Draws a shape three times so it reads as raised metal
const Relief = ({ children }: { children: ReactNode }) => (
  <g fill="none" strokeLinecap="round">
    <g stroke="#160e02" strokeWidth="5" transform="translate(1.5 2)">{children}</g>
    <g stroke="url(#sc-gold)" strokeWidth="3.2">{children}</g>
    <g stroke="#fff0bd" strokeWidth=".7" transform="translate(-.6 -.8)">{children}</g>
  </g>
);

const SCROLL = "M208 27C216 9 244 10 243 27C242 38 227 37 228 28C229 22 236 22 236 27M222 15C235 16 247 36 262 33M250 27Q256 16 266 26";

const Svg = ({ z, children }: { z: number; children: ReactNode }) => (
  <svg viewBox="0 0 400 400" className="sc-layer" style={{ transform: `translateZ(${z}px)`, pointerEvents: "none" }}>
    {children}
  </svg>
);

export default function Compass() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const needle = useRef<SVGGElement>(null);
  const needleShadow = useRef<SVGGElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const activeRef = useRef(0);
  const held = useRef(false);
  useEffect(() => { activeRef.current = active; }, [active]);

  // Point to the next skill every few seconds, unless the visitor is choosing
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!held.current) setActive((i) => (i + 1) % SKILLS.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, angle = -30, speed = 0, rx = 0, ry = 0, last = performance.now();

    const tick = (now: number) => {
      const step = Math.min((now - last) / 16.7, 2);
      last = now;

      // Spring physics: the needle overshoots and settles like a real one
      const diff = ((((activeRef.current * 90 - angle) % 360) + 540) % 360) - 180;
      speed = (speed + diff * 0.012 * step) * Math.pow(0.9, step);
      angle = still ? activeRef.current * 90 : angle + speed * step;

      const p = pointer.current;
      const tx = still ? 0 : p ? -p.y * 22 : Math.sin(now / 1900) * 9;
      const ty = still ? 0 : p ? p.x * 22 : Math.cos(now / 2400) * 13;
      rx += (tx - rx) * 0.07 * step;
      ry += (ty - ry) * 0.07 * step;

      if (!body.current || !needle.current || !needleShadow.current || !root.current) return;
      body.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      needle.current.setAttribute("transform", `rotate(${angle} 200 200)`);
      needleShadow.current.setAttribute("transform", `rotate(${angle} 200 200)`);
      root.current.style.setProperty("--gx", `${40 + ry * 2}%`);
      root.current.style.setProperty("--gy", `${30 - rx * 2}%`);
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    pointer.current = {
      x: (e.clientX - r.left) / r.width - 0.5,
      y: (e.clientY - r.top) / r.height - 0.5,
    };
  };
  const choose = (i: number) => { held.current = true; setActive(i); };
  const release = () => { pointer.current = null; held.current = false; };

  return (
    <figure className="relative z-20 mx-auto mb-5 w-[min(84vw,410px)] lg:absolute lg:right-[4%] lg:top-1/2 lg:mb-0 lg:w-[min(34vw,420px)] lg:-translate-y-1/2 xl:right-[12%] xl:w-[min(39vw,480px)]">
    <div className="sc" ref={root} onPointerMove={move} onPointerLeave={release} onPointerCancel={release}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="sc-shadow" />
      <div className="sc-body" ref={body}>
        {/* stacked discs make the thickness of the case */}
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="sc-layer"
            style={{ transform: `translateZ(${-24 + i * 2}px)`, background: i % 3 ? "#5c431f" : "#3a2a10" }} />
        ))}
        <svg viewBox="0 0 400 400" className="sc-layer" style={{ transform: "translateZ(-12px)", borderRadius: 0 }}>
          <g transform="rotate(42 200 200)">
            <circle cx="200" cy="-31" r="25" fill="none" stroke="#3a2909" strokeWidth="11" />
            <circle cx="200" cy="-31" r="25" fill="none" stroke="url(#sc-gold)" strokeWidth="7" />
            <rect x="188" y="-14" width="24" height="22" rx="5" fill="url(#sc-brass)" />
            <path d="M188 -7H212M188 0H212" stroke="#3a2909" strokeWidth="2" />
          </g>
        </svg>
        <div className="sc-layer sc-rim" style={{ transform: "translateZ(2px)" }} />
        <div className="sc-layer sc-face" style={{ transform: "translateZ(4px)" }} />

        <Svg z={9}>
          <circle cx="200" cy="200" r="196" fill="none" stroke="url(#sc-gold)" strokeWidth="5" strokeDasharray="7 2" />
          <circle cx="200" cy="200" r="158" fill="none" stroke="url(#sc-gold)" strokeWidth="5" strokeDasharray=".1 8" strokeLinecap="round" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <g key={a} transform={`rotate(${a} 200 200)`}>
              <Relief>
                <path d={SCROLL} />
                <path d={SCROLL} transform="translate(400 0) scale(-1 1)" />
                <path d="M200 11Q202 22 210 24Q202 26 200 37Q198 26 190 24Q198 22 200 11Z" />
              </Relief>
            </g>
          ))}
        </Svg>

        <Svg z={10}>
          <g fill="none" stroke="#9a7a38" strokeWidth=".7" opacity=".7">
            {[145, 112, 108, 72].map((r) => <circle key={r} cx="200" cy="200" r={r} />)}
            {Array.from({ length: 24 }, (_, i) => (
              <path key={i} d="M200 55V128" transform={`rotate(${i * 15} 200 200)`} />
            ))}
          </g>
        </Svg>

        <Svg z={16}>
          <defs>
            <linearGradient id="sc-light" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#f6dc98" /><stop offset="1" stopColor="#b08a3e" />
            </linearGradient>
            <linearGradient id="sc-gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="400">
              <stop stopColor="#f8df9b" /><stop offset=".3" stopColor="#a67f35" /><stop offset=".55" stopColor="#e9c977" /><stop offset=".8" stopColor="#7a5a20" /><stop offset="1" stopColor="#d3ae5c" />
            </linearGradient>
            <radialGradient id="sc-brass" cx=".35" cy=".3">
              <stop stopColor="#fff0c4" /><stop offset=".55" stopColor="#a98443" /><stop offset="1" stopColor="#3b2a10" />
            </radialGradient>
            <linearGradient id="sc-dark" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#8a6a2a" /><stop offset="1" stopColor="#3f2d0c" />
            </linearGradient>
          </defs>
          <g>
            {Array.from({ length: 8 }, (_, i) => <Ray key={i} angle={i * 45 + 22.5} length={62} width={7} />)}
            {[45, 135, 225, 315].map((a) => <Ray key={a} angle={a} length={86} width={10} />)}
            {[0, 90, 180, 270].map((a) => <Ray key={a} angle={a} length={96} width={11} />)}
          </g>
        </Svg>

        <Svg z={19}>
          <g ref={needleShadow} opacity=".35">
            <path d="M200 82L211 200L200 318L189 200Z" fill="#000" />
          </g>
        </Svg>
        <Svg z={30}>
          <g ref={needle} stroke="#3a2909" strokeWidth="1">
            <path fillRule="evenodd" fill="url(#sc-gold)" d="M200 82Q203 105 212 122Q204 132 213 150Q216 175 206 196H194Q184 175 187 150Q196 132 188 122Q197 105 200 82ZM200 112a4 6 0 1 0 .1 0ZM200 142a6 9 0 1 0 .1 0ZM200 170a3 7 0 1 0 .1 0Z" />
            <path fill="url(#sc-dark)" d="M194 204H206Q212 235 205 255Q210 270 200 312Q190 270 195 255Q188 235 194 204Z" />
          </g>
        </Svg>

        <svg viewBox="0 0 400 400" className="sc-layer" style={{ transform: "translateZ(38px)" }}>
          <circle cx="200" cy="200" r="15" fill="url(#sc-brass)" />
          <circle cx="200" cy="200" r="8" fill="url(#sc-brass)" />
          <circle cx="197" cy="197" r="2.5" fill="#2a1d0b" />
          {SKILLS.map((s, i) => (
            <text key={s.name} x={s.x} y={s.y} textAnchor="middle" dominantBaseline="middle"
              className={`sc-label${i === active ? " on" : ""}`} tabIndex={0}
              onPointerEnter={() => choose(i)} onClick={() => choose(i)}
              onFocus={() => choose(i)} onBlur={release}>
              {s.name}
            </text>
          ))}
        </svg>

        <div className="sc-layer sc-glint" style={{ transform: "translateZ(14px)" }} />
        <div className="sc-layer sc-glass" style={{ transform: "translateZ(46px)" }} />
      </div>
    </div>
    </figure>
  );
}
