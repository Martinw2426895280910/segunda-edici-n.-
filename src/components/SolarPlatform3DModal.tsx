import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { WA_LINKS } from '../data/bookData';
import { SOLAR_LAYERS, SOLAR_QUIZ } from '../data/solar3dData';
import { HotmartButton } from './HotmartButton';

interface SolarPlatform3DModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type PlatformTab = 'explorer' | 'quiz';

interface ToggleOptions {
  cutaway: boolean;
  photons: boolean;
  loops: boolean;
  wind: boolean;
  spin: boolean;
}

const SUNSPOTS = [
  { lat: 0.28, lon: 0.3, size: 0.08 },
  { lat: 0.22, lon: 0.52, size: 0.06 },
  { lat: -0.25, lon: 1.8, size: 0.09 },
  { lat: 0.15, lon: 2.9, size: 0.07 },
  { lat: -0.32, lon: 4.1, size: 0.08 },
  { lat: 0.34, lon: 5.0, size: 0.07 },
];

const TOGGLE_ITEMS: { key: keyof ToggleOptions; label: string }[] = [
  { key: 'cutaway', label: 'Corte 3D' },
  { key: 'photons', label: 'Fotones' },
  { key: 'loops', label: 'Bucles magnéticos' },
  { key: 'wind', label: 'Viento solar' },
  { key: 'spin', label: 'Rotación auto' },
];

export function SolarPlatform3DModal({
  isOpen,
  onClose,
}: SolarPlatform3DModalProps) {
  const [tab, setTab] = useState<PlatformTab>('explorer');
  const [activeLayerId, setActiveLayerId] = useState<string>('core');
  const [opts, setOpts] = useState<ToggleOptions>({
    cutaway: true,
    photons: true,
    loops: true,
    wind: true,
    spin: true,
  });
  const [cycleYear, setCycleYear] = useState<number>(5);
  const [zoom, setZoom] = useState<number>(1);

  const [qIdx, setQIdx] = useState<number>(0);
  const [qScore, setQScore] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({
    activeLayerId: 'core',
    opts: { cutaway: true, photons: true, loops: true, wind: true, spin: true },
    cycleYear: 5,
    zoom: 1,
  });

  useEffect(() => {
    stateRef.current = { activeLayerId, opts, cycleYear, zoom };
  }, [activeLayerId, opts, cycleYear, zoom]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || tab !== 'explorer') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 800;
    let H = 600;
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      W = canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      H = canvas.height = Math.max(300, Math.floor(rect.height * dpr));
    };

    resize();
    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }
    window.addEventListener('resize', resize);

    let rotY = 0.45;
    let rotX = 0.25;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let t = 0;
    let rafId = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      rotY += dx * 0.008;
      rotX = Math.max(-1.1, Math.min(1.1, rotX + dy * 0.008));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerUp = () => {
      dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const nextZoom = Math.max(
        0.7,
        Math.min(1.45, stateRef.current.zoom - e.deltaY * 0.0007)
      );
      setZoom(Number(nextZoom.toFixed(2)));
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });

    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.3,
      a: Math.random() * 0.7 + 0.2,
    }));

    const photons = Array.from({ length: 24 }, () => ({
      angle: Math.random() * Math.PI * 2,
      rad: 0.26 + Math.random() * 0.42,
      vx: (Math.random() - 0.5) * 0.008,
      va: (Math.random() - 0.5) * 0.06,
    }));

    const windParticles = Array.from({ length: 90 }, () => ({
      ang: Math.random() * Math.PI * 2,
      dist: 1.05 + Math.random() * 1.2,
      spd: 0.004 + Math.random() * 0.009,
      sz: 1 + Math.random() * 2.2,
    }));

    const project = (lat: number, lon: number, r: number) => {
      const cosLat = Math.cos(lat);
      const x = cosLat * Math.sin(lon + rotY);
      const y = Math.sin(lat);
      const z = cosLat * Math.cos(lon + rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z * sinX;
      const z2 = y * sinX + z * cosX;
      return { x: x * r, y: -y2 * r, z: z2 };
    };

    const render = () => {
      t += 0.016;
      const {
        activeLayerId: layerNow,
        opts: o,
        cycleYear: cyYear,
        zoom: zNow,
      } = stateRef.current;

      if (o.spin && !dragging) rotY += 0.0045;
      const activity = 0.25 + 0.75 * Math.sin((cyYear / 11) * Math.PI);
      const cx = W / 2;
      const cy = H / 2;
      const baseR = Math.min(W, H) * 0.29 * zNow;

      ctx.clearRect(0, 0, W, H);

      stars.forEach((s) => {
        ctx.fillStyle = `rgba(244,246,250,${s.a * (0.75 + 0.25 * Math.sin(t + s.x * 20))})`;
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r * dpr * 0.7, 0, Math.PI * 2);
        ctx.fill();
      });

      const coronaR =
        baseR * (1.55 + activity * 0.35 + (layerNow === 'corona' ? 0.15 : 0));
      const cg = ctx.createRadialGradient(cx, cy, baseR * 0.85, cx, cy, coronaR);
      cg.addColorStop(0, `rgba(255, 224, 130, ${0.42 + activity * 0.25})`);
      cg.addColorStop(0.35, `rgba(255, 165, 50, ${0.18 + activity * 0.14})`);
      cg.addColorStop(1, 'rgba(5, 9, 20, 0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(cx, cy, coronaR, 0, Math.PI * 2);
      ctx.fill();

      if (o.wind) {
        windParticles.forEach((p) => {
          p.dist += p.spd * (0.7 + activity * 1.1);
          if (p.dist > 2.2) {
            p.dist = 1.04;
            p.ang = Math.random() * Math.PI * 2;
          }
          const alpha = Math.max(
            0,
            (1 - (p.dist - 1.04) / 1.16) * (0.55 + activity * 0.35)
          );
          const px = cx + Math.cos(p.ang) * baseR * p.dist;
          const py = cy + Math.sin(p.ang) * baseR * p.dist;
          ctx.fillStyle =
            layerNow === 'corona'
              ? `rgba(255,244,180,${alpha})`
              : `rgba(245,196,81,${alpha * 0.75})`;
          ctx.beginPath();
          ctx.arc(px, py, p.sz * dpr * 0.65, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (o.loops) {
        SUNSPOTS.forEach((sp, idx) => {
          if (idx / SUNSPOTS.length > activity + 0.15) return;
          const p1 = project(sp.lat, sp.lon, baseR * 0.99);
          const p2 = project(sp.lat + 0.12, sp.lon + 0.22, baseR * 0.99);
          const mid = project(
            sp.lat + 0.06,
            sp.lon + 0.11,
            baseR * (1.28 + activity * 0.16)
          );
          if (p1.z > -0.25 || p2.z > -0.25) {
            ctx.strokeStyle = `rgba(255, 224, 120, ${0.42 + activity * 0.35})`;
            ctx.lineWidth = (1.6 + activity * 1.2) * dpr * 0.7;
            ctx.beginPath();
            ctx.moveTo(cx + p1.x, cy + p1.y);
            ctx.quadraticCurveTo(cx + mid.x, cy + mid.y, cx + p2.x, cy + p2.y);
            ctx.stroke();
          }
        });
      }

      const chGlow = ctx.createRadialGradient(
        cx,
        cy,
        baseR * 0.96,
        cx,
        cy,
        baseR * 1.07
      );
      chGlow.addColorStop(
        0,
        layerNow === 'chromosphere'
          ? 'rgba(240, 95, 130, 0.95)'
          : 'rgba(232, 93, 117, 0.55)'
      );
      chGlow.addColorStop(1, 'rgba(232, 93, 117, 0)');
      ctx.fillStyle = chGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.07, 0, Math.PI * 2);
      ctx.fill();

      const pg = ctx.createRadialGradient(
        cx - baseR * 0.22,
        cy - baseR * 0.2,
        baseR * 0.12,
        cx,
        cy,
        baseR
      );
      pg.addColorStop(0, '#fff4b0');
      pg.addColorStop(0.45, '#ffb838');
      pg.addColorStop(0.82, '#e86f18');
      pg.addColorStop(1, '#9e2e06');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
      ctx.clip();

      for (let i = 0; i < 42; i++) {
        const lat = Math.sin(i * 2.3) * 1.15;
        const lon = i * 1.618 * Math.PI;
        const pt = project(lat, lon, baseR * 0.99);
        if (pt.z > 0) {
          const rDot = baseR * 0.08 * (0.6 + 0.4 * pt.z);
          ctx.fillStyle = `rgba(255, 240, 160, ${0.12 * pt.z})`;
          ctx.beginPath();
          ctx.arc(cx + pt.x, cy + pt.y, rDot, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      SUNSPOTS.forEach((sp, idx) => {
        if (idx / SUNSPOTS.length > activity + 0.15) return;
        const pt = project(sp.lat, sp.lon, baseR * 0.99);
        if (pt.z > 0.08) {
          const sr =
            baseR * sp.size * (0.65 + activity * 0.55) * Math.max(0.45, pt.z);
          ctx.fillStyle = 'rgba(70, 28, 8, 0.72)';
          ctx.beginPath();
          ctx.arc(cx + pt.x, cy + pt.y, sr * 1.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = 'rgba(20, 8, 3, 0.92)';
          ctx.beginPath();
          ctx.arc(cx + pt.x, cy + pt.y, sr * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      if (o.cutaway) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, baseR * 1.01, -Math.PI * 0.58, Math.PI * 0.08);
        ctx.closePath();
        ctx.fillStyle = '#090e1c';
        ctx.fill();

        const layerOrder = [
          { id: 'convective', r: 0.96, c1: '#c23f12', c2: '#ff8528' },
          { id: 'radiative', r: 0.7, c1: '#e06b14', c2: '#ffb845' },
          { id: 'core', r: 0.25, c1: '#ffdf78', c2: '#ffffff' },
        ];
        layerOrder.forEach((ly) => {
          const lr = baseR * ly.r;
          const lg = ctx.createRadialGradient(cx, cy, lr * 0.1, cx, cy, lr);
          lg.addColorStop(0, ly.c2);
          lg.addColorStop(1, ly.c1);
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, lr, -Math.PI * 0.58, Math.PI * 0.08);
          ctx.closePath();
          ctx.fillStyle = lg;
          ctx.fill();
          if (layerNow === ly.id) {
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.6 * dpr * 0.7;
            ctx.stroke();
          } else {
            ctx.strokeStyle = 'rgba(5,9,20,0.45)';
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        });

        if (o.photons) {
          photons.forEach((ph) => {
            ph.rad += ph.vx * (Math.random() > 0.5 ? 1 : -0.4);
            ph.angle += ph.va;
            if (ph.rad < 0.26) {
              ph.rad = 0.26;
              ph.vx = Math.abs(ph.vx);
            }
            if (ph.rad > 0.69) {
              ph.rad = 0.28;
            }
            const aMin = -Math.PI * 0.55;
            const aMax = Math.PI * 0.05;
            const normA = aMin + (Math.abs(ph.angle) % 1) * (aMax - aMin);
            const px = cx + Math.cos(normA) * baseR * ph.rad;
            const py = cy + Math.sin(normA) * baseR * ph.rad;
            ctx.fillStyle = '#ffffff';
            ctx.shadowColor = '#ffe484';
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(px, py, 2.1 * dpr * 0.65, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          });
        }

        ctx.strokeStyle = 'rgba(255, 240, 190, 0.75)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(
          cx + Math.cos(-Math.PI * 0.58) * baseR,
          cy + Math.sin(-Math.PI * 0.58) * baseR
        );
        ctx.moveTo(cx, cy);
        ctx.lineTo(
          cx + Math.cos(Math.PI * 0.08) * baseR,
          cy + Math.sin(Math.PI * 0.08) * baseR
        );
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();

      if (layerNow === 'photosphere') {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
        ctx.stroke();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('wheel', onWheel);
    };
  }, [isOpen, tab]);

  if (!isOpen) return null;

  const activeLayer =
    SOLAR_LAYERS.find((l) => l.id === activeLayerId) ?? SOLAR_LAYERS[0];
  const activity = Math.sin((cycleYear / 11) * Math.PI);
  const cycleState =
    activity > 0.72
      ? 'Máximo solar'
      : activity > 0.3
        ? 'Moderado'
        : 'Mínimo solar';

  const toggleOpt = (key: keyof ToggleOptions) => {
    setOpts((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const currentQ = SOLAR_QUIZ[qIdx];

  const handlePickOpt = (index: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(index);
    if (index === currentQ.ans) {
      setQScore((prev) => prev + 1);
    }
  };

  const handleNextQ = () => {
    setQIdx((prev) => prev + 1);
    setSelectedOpt(null);
  };

  const handleRestartQuiz = () => {
    setQIdx(0);
    setQScore(0);
    setSelectedOpt(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Plataforma Solar Interactiva 3D"
      className="fixed inset-0 z-50 flex flex-col bg-[#050914] text-[#f4f6fa]"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f5c451]/30 bg-[#050914]/95 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Volver a la página principal"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-[#f4f1ea] hover:border-[#f5c451]/60 hover:text-[#f5c451] transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Volver</span>
          </button>
          <div className="min-w-0">
            <p className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#f5c451] truncate">
              Futura Biotech · Bioq. Dr. Martin White
            </p>
            <h2 className="font-display text-sm sm:text-lg font-bold text-white truncate">
              Plataforma Solar Interactiva 3D
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTab('explorer')}
              className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'explorer'
                  ? 'bg-[#f5c451] text-[#050914]'
                  : 'border border-[#f5c451]/35 bg-[#f5c451]/10 text-[#f4e4b8] hover:bg-[#f5c451]/20'
              }`}
            >
              Explorador 3D
            </button>
            <button
              type="button"
              onClick={() => setTab('quiz')}
              className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'quiz'
                  ? 'bg-[#f5c451] text-[#050914]'
                  : 'border border-[#f5c451]/35 bg-[#f5c451]/10 text-[#f4e4b8] hover:bg-[#f5c451]/20'
              }`}
            >
              Autoevaluación (5)
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar plataforma 3D"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#f4f1ea] hover:border-[#f5c451]/60 hover:text-[#f5c451] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </header>

      {tab === 'explorer' ? (
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_370px] overflow-y-auto lg:overflow-hidden min-h-0">
          <div className="relative flex min-h-[380px] sm:min-h-[460px] lg:min-h-0 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#0c1428_0%,#050914_68%)] touch-none">
            <canvas
              ref={canvasRef}
              className="block h-full w-full cursor-grab active:cursor-grabbing"
            />

            <div className="pointer-events-none absolute top-3.5 left-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-[#f5c451]/30 bg-[#050914]/80 px-3 py-1 text-xs font-semibold text-[#d9b878] backdrop-blur-sm">
                Arrastrá para rotar en 3D
              </span>
              <span className="rounded-full border border-[#f5c451]/30 bg-[#050914]/80 px-3 py-1 text-xs font-semibold text-[#d9b878] backdrop-blur-sm">
                Ciclo solar: {cycleState}
              </span>
            </div>

            <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex max-w-[95%] flex-wrap justify-center gap-1.5 sm:gap-2 rounded-2xl sm:rounded-full border border-[#f5c451]/30 bg-[#050914]/85 px-3 py-2 backdrop-blur-md">
              {TOGGLE_ITEMS.map((item) => {
                const isOn = opts[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => toggleOpt(item.key)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isOn
                        ? 'border border-[#f5c451] bg-[#f5c451]/20 text-[#f5c451]'
                        : 'border border-[#f5c451]/25 bg-transparent text-[#b0bdd4] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <aside className="flex flex-col gap-4 border-t lg:border-t-0 lg:border-l border-[#f5c451]/25 bg-[#0b1224]/95 p-5 lg:overflow-y-auto">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#f5c451] mb-2.5">
                Seleccioná una capa del Sol
              </p>
              <div className="grid grid-cols-2 gap-2">
                {SOLAR_LAYERS.map((layer) => {
                  const isActive = layer.id === activeLayerId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayerId(layer.id)}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#f5c451] bg-[#f5c451]/15 text-white'
                          : 'border-[#f5c451]/20 bg-white/[0.03] text-[#e6ecf5] hover:border-[#f5c451]/60'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{
                          backgroundColor: layer.color,
                          boxShadow: `0 0 8px ${layer.color}`,
                        }}
                      />
                      <span className="truncate">{layer.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-[#f5c451]/25 bg-[#050914]/75 p-4">
              <h3 className="font-display text-lg font-bold text-[#f5c451]">
                {activeLayer.name}
              </h3>
              <div className="my-2.5 flex flex-wrap gap-2">
                <span className="rounded-md border border-[#f5c451]/25 bg-[#f5c451]/12 px-2.5 py-1 font-mono text-xs font-semibold text-white">
                  {activeLayer.temp}
                </span>
                <span className="rounded-md border border-[#f5c451]/25 bg-[#f5c451]/12 px-2.5 py-1 text-xs font-semibold text-white">
                  {activeLayer.span}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#c6d0e0]">
                {activeLayer.desc}
              </p>
              <p className="mt-3 border-t border-[#f5c451]/18 pt-2.5 text-xs leading-relaxed text-[#e6cf99]">
                <strong className="font-semibold text-[#f5c451]">
                  Impacto / Clave:
                </strong>{' '}
                {activeLayer.earth}
              </p>
            </div>

            <div className="rounded-xl border border-[#f5c451]/20 bg-[#050914]/65 px-4 py-3">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="text-[#d8d3c8]">Ciclo solar de 11 años</span>
                <span className="font-mono font-bold text-[#f5c451]">
                  Año {cycleYear.toFixed(1)} · {cycleState}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="11"
                step="0.1"
                value={cycleYear}
                aria-label="Ciclo solar de 11 años"
                onChange={(e) => setCycleYear(parseFloat(e.target.value))}
                className="w-full cursor-pointer accent-[#f5c451]"
              />
            </div>

            <div className="rounded-xl border border-[#f5c451]/20 bg-[#050914]/65 px-4 py-3">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="text-[#d8d3c8]">Zoom de cámara</span>
                <span className="font-mono font-bold text-[#f5c451]">
                  {Math.round(zoom * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0.7"
                max="1.45"
                step="0.01"
                value={zoom}
                aria-label="Zoom de cámara"
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                className="w-full cursor-pointer accent-[#f5c451]"
              />
            </div>
          </aside>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-6">
          <div className="mx-auto max-w-2xl rounded-2xl border border-[#f5c451]/30 bg-[#0b1224] p-6 sm:p-8">
            {qIdx >= SOLAR_QUIZ.length ? (
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#f5c451]">
                  Resultado final
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white leading-snug">
                  ¡Completaste la autoevaluación! Obtuviste {qScore} de{' '}
                  {SOLAR_QUIZ.length} respuestas correctas.
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#c6d0e0]">
                  Seguí explorando las 6 capas en la pestaña Explorador 3D para
                  reforzar cada concepto de <em>Anatomía Solar</em>.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleRestartQuiz}
                    className="rounded-full bg-[#f5c451] px-6 py-2.5 text-sm font-bold text-[#050914] hover:bg-[#ffd670] transition-colors cursor-pointer"
                  >
                    Volver a intentar
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('explorer')}
                    className="rounded-full border border-[#f5c451]/40 px-6 py-2.5 text-sm font-semibold text-[#f5c451] hover:bg-[#f5c451]/10 transition-colors cursor-pointer"
                  >
                    Ir al Explorador 3D
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#f5c451]">
                  Pregunta {qIdx + 1} de {SOLAR_QUIZ.length}
                </p>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                  {currentQ.q}
                </h3>

                <div className="mt-6 flex flex-col gap-2.5">
                  {currentQ.opts.map((opt, idx) => {
                    const isPicked = selectedOpt === idx;
                    const isCorrect = idx === currentQ.ans;
                    const answered = selectedOpt !== null;
                    let stateClasses =
                      'border-[#f5c451]/25 bg-white/[0.03] text-[#f4f6fa] hover:border-[#f5c451] hover:bg-[#f5c451]/12';
                    if (answered && isCorrect) {
                      stateClasses =
                        'border-[#22c55e] bg-[#22c55e]/20 text-white';
                    } else if (answered && isPicked && !isCorrect) {
                      stateClasses =
                        'border-[#ef4444] bg-[#ef4444]/20 text-white';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() => handlePickOpt(idx)}
                        className={`rounded-xl border px-4 py-3.5 text-left text-sm sm:text-base transition-colors ${
                          answered ? 'cursor-default' : 'cursor-pointer'
                        } ${stateClasses}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selectedOpt !== null && (
                  <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/10 pt-5">
                    <p className="text-sm leading-relaxed text-[#e6cf99]">
                      {selectedOpt === currentQ.ans
                        ? currentQ.exp
                        : `La respuesta correcta era: ${currentQ.opts[currentQ.ans]}.`}
                    </p>
                    <button
                      type="button"
                      onClick={handleNextQ}
                      className="rounded-full bg-[#f5c451] px-6 py-2.5 text-sm font-bold text-[#050914] hover:bg-[#ffd670] transition-colors shrink-0 cursor-pointer"
                    >
                      Siguiente →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#f5c451]/20 bg-[#050914] px-4 py-2.5 sm:px-6 text-xs text-[#b0bdd4]">
        <span>
          <strong className="font-semibold text-[#f5c451]">
            BONO EXCLUSIVO
          </strong>{' '}
          · Complemento interactivo de <em>Anatomía Solar</em> (30 páginas)
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={WA_LINKS.inquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#f5c451] underline underline-offset-4 hover:text-[#ffd875] transition-colors"
          >
            Soporte WhatsApp: presiona aquí
          </a>
          <HotmartButton size="sm" showBlinkDot={false}>
            Comprar libro
          </HotmartButton>
        </div>
      </footer>
    </div>
  );
}
