import { useEffect, useRef, useState } from 'react';
import {
  Box,
  Eye,
  EyeOff,
  Flame,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCw,
  Tag,
  X,
} from 'lucide-react';
import {
  createRotomoldScene,
  ROTO_STAGES,
  type AnnotationSpec,
  type CameraViewPreset,
  type ProjectedPin,
  type RotomoldController,
  type RotomoldTelemetry,
  type StageNumber,
} from '@/features/manufacturing/utils/createRotomoldScene';
import { cn } from '@/utils/cn';

const CAMERA_PRESETS: Array<{ id: CameraViewPreset; label: string }> = [
  { id: 'overview', label: 'Full Fixed Turret' },
  { id: 'arm1', label: 'Arm 1 (Front Cluster)' },
  { id: 'arm2', label: 'Arm 2 (Left Cooling)' },
  { id: 'arm3', label: 'Arm 3 (1× Oven Burner)' },
  { id: 'arm4', label: 'Arm 4 (Rear Cooling)' },
  { id: 'cavity', label: 'Inside Cavity (X-Ray)' },
];

export function BiAxialRotomoulding() {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<RotomoldController | null>(null);

  const [currentStage, setCurrentStage] = useState<StageNumber>(2);
  const [autoCycle, setAutoCycle] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [xrayMode, setXrayMode] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const [hudVisible, setHudVisible] = useState(true);
  const [showLiner, setShowLiner] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [majorRPM, setMajorRPM] = useState(8);
  const [minorRPM, setMinorRPM] = useState(2);
  const [explodeSlider, setExplodeSlider] = useState(0);
  const [activePreset, setActivePreset] = useState<CameraViewPreset>('overview');

  const [pins, setPins] = useState<ProjectedPin[]>([]);
  const [selectedSpec, setSelectedSpec] = useState<AnnotationSpec | null>(null);
  const [telemetry, setTelemetry] = useState<RotomoldTelemetry>({
    wallThicknessMM: 6.5,
    activeMajorRPM: 8,
    activeMinorRPM: 2,
    stageProgressPct: 0,
    explodePct: 0,
  });

  useEffect(() => {
    const container = viewportRef.current;
    if (!container) return;

    const ctrl = createRotomoldScene(container, {
      onStageChange: (stage) => setCurrentStage(stage),
      onAutoRotateChange: (enabled) => setAutoRotate(enabled),
      onTelemetry: (data) => {
        setTelemetry(data);
        setExplodeSlider(data.explodePct);
      },
      onPinsUpdate: (nextPins) => setPins(nextPins),
    });
    controllerRef.current = ctrl;

    return () => {
      ctrl.dispose();
      controllerRef.current = null;
    };
  }, []);

  const stageInfo = ROTO_STAGES[currentStage];

  const handleStageSelect = (stage: StageNumber) => {
    setCurrentStage(stage);
    controllerRef.current?.setStage(stage, true);
  };

  const handleToggleAutoCycle = () => {
    const next = !autoCycle;
    setAutoCycle(next);
    controllerRef.current?.setAutoCycle(next);
  };

  const handleToggleAutoRotate = () => {
    const next = !autoRotate;
    setAutoRotate(next);
    controllerRef.current?.setAutoRotate(next);
  };

  const handleToggleXray = () => {
    const next = !xrayMode;
    setXrayMode(next);
    controllerRef.current?.setXrayMode(next);
  };

  const handlePresetClick = (preset: CameraViewPreset) => {
    setActivePreset(preset);
    if (preset === 'cavity') {
      setXrayMode(true);
      setCurrentStage(4);
    }
    controllerRef.current?.moveCameraPreset(preset);
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[#0b1220] text-slate-100 border border-white/10 shadow-2xl select-none',
        isFullscreen
          ? 'fixed inset-0 z-50 rounded-none h-screen w-screen'
          : 'rounded-[var(--radius-xl)] h-[650px] sm:h-[710px] lg:h-[760px]'
      )}
    >
      {/* 3D WebGL Canvas */}
      <div
        ref={viewportRef}
        className="absolute inset-0 w-full h-full z-0 cursor-grab active:cursor-grabbing"
      />

      {/* 2D Projected 3D Callout Pins */}
      {showLabels && hudVisible && (
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          {pins.map((pin) => {
            if (!pin.visible) return null;
            const isActive = selectedSpec?.id === pin.data.id;
            return (
              <button
                key={pin.data.id}
                type="button"
                onClick={() => setSelectedSpec(pin.data)}
                style={{ left: `${pin.x}px`, top: `${pin.y}px` }}
                className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 cursor-pointer transition-transform hover:scale-105 z-20"
              >
                <span
                  className={cn(
                    'h-3 w-3 rounded-full border-2 border-slate-950 shrink-0',
                    isActive
                      ? 'bg-amber-400 shadow-[0_0_0_4px_rgba(245,158,11,0.45)]'
                      : 'bg-sky-400 shadow-[0_0_0_3px_rgba(56,189,248,0.35)]'
                  )}
                />
                <span className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-700/90 backdrop-blur-md text-[11px] font-medium text-slate-100 whitespace-nowrap shadow-lg">
                  <span className="font-mono text-[9px] text-amber-400 font-bold">
                    {pin.data.code}
                  </span>
                  <span>{pin.data.title}</span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Top HUD Bar */}
      <div
        className={cn(
          'absolute top-3 left-3 right-3 z-30 flex flex-wrap items-center justify-between gap-2 pointer-events-none transition-opacity duration-300',
          hudVisible ? 'opacity-100' : 'opacity-0'
        )}
      >
        <div className="pointer-events-auto flex items-center gap-3 rounded-xl px-3.5 py-2 bg-slate-900/85 backdrop-blur-md border border-slate-400/20 shadow-xl">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
            <Box className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-bold tracking-tight text-white">
                4-ARM TURRET ROTOMOLD 360°
              </span>
              <span className="hidden md:inline-block px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full">
                Fixed Turret · 1 Burner
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono hidden sm:block">
              Fixed Central Turret · Arms 1–4 Bi-Axial Spin · Single 285°C Oven
            </p>
          </div>
        </div>

        {/* Quick Toolbar */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-xl p-1.5 bg-slate-900/85 backdrop-blur-md border border-slate-400/20 shadow-xl">
          <button
            type="button"
            onClick={handleToggleAutoCycle}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer',
              autoCycle
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            )}
          >
            {autoCycle ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{autoCycle ? 'Auto Cycle' : 'Paused'}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleAutoRotate}
            className={cn(
              'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer',
              autoRotate
                ? 'bg-sky-500 text-slate-950 font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            )}
          >
            <RotateCw className={cn('w-3.5 h-3.5', autoRotate && 'animate-spin')} />
            <span className="hidden md:inline">360° Cam</span>
          </button>

          <button
            type="button"
            onClick={handleToggleXray}
            className={cn(
              'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer',
              xrayMode
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            )}
          >
            <span>X-Ray</span>
          </button>

          <button
            type="button"
            onClick={() => setShowLabels((s) => !s)}
            className={cn(
              'hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer',
              showLabels
                ? 'bg-slate-800 text-sky-300 border border-sky-500/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            )}
          >
            <Tag className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Callouts</span>
          </button>

          <button
            type="button"
            onClick={() => setHudVisible(false)}
            aria-label="Hide HUD"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <EyeOff className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen((f) => !f)}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Expand fullscreen'}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Restore HUD Floating Button */}
      {!hudVisible && (
        <button
          type="button"
          onClick={() => setHudVisible(true)}
          className="absolute top-3 right-3 z-40 flex items-center gap-1.5 rounded-xl bg-slate-900/90 border border-sky-500/40 px-3 py-2 text-xs font-semibold text-sky-300 shadow-xl cursor-pointer"
        >
          <Eye className="w-4 h-4" />
          <span>Show Controls</span>
        </button>
      )}

      {/* Top-Left Live Telemetry HUD */}
      {hudVisible && (
        <aside className="hidden md:block absolute top-20 left-3 z-20 w-72 rounded-2xl p-3.5 bg-slate-900/82 backdrop-blur-md border border-slate-400/20 shadow-2xl">
          <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-700/70">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
              4-Arm Telemetry
            </span>
            <span
              className={cn(
                'px-2 py-0.5 text-[10px] font-mono font-bold rounded-full border',
                currentStage === 2
                  ? 'bg-amber-500/25 text-amber-300 border-amber-500/50'
                  : 'bg-sky-500/20 text-sky-300 border-sky-500/40'
              )}
            >
              {stageInfo.badge}
            </span>
          </div>

          <div className="mb-2 px-2.5 py-1.5 rounded-lg bg-sky-500/10 border border-sky-500/25 flex items-center justify-between text-[11px] font-mono">
            <span className="text-slate-400">Turret Base:</span>
            <span className="text-sky-300 font-semibold">Fixed · Arms 1–4 Spin</span>
          </div>

          <div className="mb-3">
            <h4 className="text-xs font-bold text-white">{stageInfo.title}</h4>
            <p className="text-[11px] text-slate-300 leading-snug mt-1">{stageInfo.desc}</p>
          </div>

          <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
            <div className="bg-slate-950/75 rounded-lg p-2 border border-slate-800">
              <span className="text-slate-400 block text-[10px]">1× Oven Burner</span>
              <span className="text-sm font-bold text-amber-400 inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" /> 285 °C
              </span>
            </div>
            <div className="bg-slate-950/75 rounded-lg p-2 border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Wall Buildup</span>
              <span className="text-sm font-bold text-emerald-400">
                {telemetry.wallThicknessMM.toFixed(1)} mm
              </span>
            </div>
            <div className="bg-slate-950/75 rounded-lg p-2 border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Major / Minor</span>
              <span className="text-xs font-semibold text-sky-300">
                {telemetry.activeMajorRPM.toFixed(1)} / {telemetry.activeMinorRPM.toFixed(1)} RPM
              </span>
            </div>
            <div className="bg-slate-950/75 rounded-lg p-2 border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Active Molds</span>
              <span className="text-xs font-semibold text-slate-200">10 Tanks (4 Arms)</span>
            </div>
          </div>

          <div className="mt-3">
            <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-1">
              <span>Cycle Step Progress</span>
              <span>{telemetry.stageProgressPct}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 via-sky-400 to-emerald-400 transition-all duration-150"
                style={{ width: `${telemetry.stageProgressPct}%` }}
              />
            </div>
          </div>
        </aside>
      )}

      {/* Selected Component Spec Card */}
      {selectedSpec && hudVisible && (
        <aside className="absolute top-20 right-3 z-30 w-72 rounded-2xl p-4 bg-slate-900/90 backdrop-blur-md border border-slate-400/20 shadow-2xl">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-semibold">
                {selectedSpec.code}
              </span>
              <h4 className="text-sm font-bold text-white">{selectedSpec.title}</h4>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSpec(null)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">{selectedSpec.desc}</p>
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-700/70 text-[11px] font-mono">
            <div>
              <span className="text-slate-400 block">Structure</span>
              <span className="text-slate-100 font-medium">{selectedSpec.material}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Spec</span>
              <span className="text-sky-300 font-medium">{selectedSpec.dim}</span>
            </div>
          </div>
        </aside>
      )}

      {/* Bottom Interactive Control Deck */}
      {hudVisible && (
        <div className="absolute bottom-3 left-3 right-3 z-30 rounded-2xl p-3 bg-slate-900/86 backdrop-blur-md border border-slate-400/20 shadow-2xl space-y-2.5">
          {/* Row 1: 4-Stage Process Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {([1, 2, 3, 4] as StageNumber[]).map((num) => {
              const s = ROTO_STAGES[num];
              const active = currentStage === num;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => handleStageSelect(num)}
                  className={cn(
                    'px-2.5 py-2 rounded-xl border text-left transition-all cursor-pointer',
                    active
                      ? 'bg-sky-500/25 border-sky-400 text-white shadow-[0_0_15px_rgba(56,189,248,0.22)]'
                      : 'bg-slate-950/60 border-slate-700/80 text-slate-300 hover:bg-slate-800/80'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-sky-400">
                      STAGE 0{num}
                    </span>
                    <span
                      className={cn(
                        'w-2 h-2 rounded-full',
                        num === 2
                          ? 'bg-amber-400'
                          : num === 3
                          ? 'bg-cyan-400'
                          : num === 4
                          ? 'bg-emerald-400'
                          : 'bg-sky-400'
                      )}
                    />
                  </div>
                  <div className="text-xs font-semibold truncate mt-0.5">{s.shortTitle}</div>
                </button>
              );
            })}
          </div>

          {/* Row 2: Major RPM, Minor RPM & Demold Split Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <label className="flex items-center gap-2 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-slate-800 text-[11px]">
              <span className="font-semibold text-slate-200 shrink-0">⟳ Major RPM</span>
              <input
                type="range"
                min={0}
                max={20}
                value={majorRPM}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setMajorRPM(val);
                  controllerRef.current?.setMajorRPM(val);
                }}
                className="w-full accent-sky-400"
              />
              <span className="font-mono font-semibold text-amber-300 w-7 text-right">
                {majorRPM}
              </span>
            </label>

            <label className="flex items-center gap-2 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-slate-800 text-[11px]">
              <span className="font-semibold text-slate-200 shrink-0">↻ Minor RPM</span>
              <input
                type="range"
                min={0}
                max={12}
                value={minorRPM}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setMinorRPM(val);
                  controllerRef.current?.setMinorRPM(val);
                }}
                className="w-full accent-emerald-400"
              />
              <span className="font-mono font-semibold text-emerald-300 w-7 text-right">
                {minorRPM}
              </span>
            </label>

            <label className="flex items-center gap-2 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-slate-800 text-[11px]">
              <span className="font-semibold text-slate-200 shrink-0">⇅ Demold Split</span>
              <input
                type="range"
                min={0}
                max={100}
                value={explodeSlider}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setExplodeSlider(val);
                  controllerRef.current?.setManualExplode(val);
                }}
                className="w-full accent-sky-400"
              />
              <span className="font-mono font-semibold text-sky-400 w-9 text-right">
                {explodeSlider}%
              </span>
            </label>
          </div>

          {/* Row 3: Fixed Arm Camera Views & Inner 3-Layer Tank Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-700/60">
            <div className="flex items-center gap-1 overflow-x-auto pb-0.5 sm:pb-0">
              <span className="text-[10px] font-mono text-slate-400 mr-1 hidden md:inline">
                VIEW:
              </span>
              {CAMERA_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handlePresetClick(preset.id)}
                  className={cn(
                    'px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer border',
                    activePreset === preset.id
                      ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                      : 'text-slate-300 border-transparent hover:text-white hover:bg-slate-800'
                  )}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <label className="inline-flex items-center gap-1.5 cursor-pointer text-xs text-slate-300 hover:text-white ml-auto">
              <input
                type="checkbox"
                checked={showLiner}
                onChange={(e) => {
                  setShowLiner(e.target.checked);
                  controllerRef.current?.setShowLiner(e.target.checked);
                }}
                className="rounded bg-slate-800 border-slate-600 accent-sky-500"
              />
              <span>3-Layer LLDPE Tanks</span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
