import React, { useEffect, useState, useRef, useMemo } from "react";
import { Play, Pause, Square, SkipBack, SkipForward, Power, RotateCcw, Volume2 } from "lucide-react";

interface RetroPlayerControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onStop: () => void;
  onRewind: () => void;
  onFastForward: () => void;
  onNext: () => void;
  onPrev: () => void;
  isRewinding: boolean;
  isFastForwarding: boolean;
  volume: number; // 0 to 1
  onVolumeChange: (vol: number) => void;
  currentTime: number;
  duration: number;
  onSeek: (seconds: number) => void;
}

export default function RetroPlayerControls({
  isPlaying,
  onPlayPause,
  onStop,
  onRewind,
  onFastForward,
  onNext,
  onPrev,
  isRewinding,
  isFastForwarding,
  volume,
  onVolumeChange,
  currentTime,
  duration,
  onSeek,
}: RetroPlayerControlsProps) {
  // Simulate VU meter values based on whether the music is playing
  const [vuLeft, setVuLeft] = useState<number>(0);
  const [vuRight, setVuRight] = useState<number>(0);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPlaying) {
      const updateVUMeters = () => {
        // Generate values that feel like real speech or music spikes
        const base = Math.sin(Date.now() / 200) * 0.3 + 0.6; // oscillates
        const leftNoise = Math.random() * 0.4;
        const rightNoise = Math.random() * 0.4;

        setVuLeft(Math.max(0, Math.min(100, Math.round((base + leftNoise - 0.2) * 100))));
        setVuRight(Math.max(0, Math.min(100, Math.round((base + rightNoise - 0.2) * 100))));

        animationRef.current = requestAnimationFrame(updateVUMeters);
      };
      animationRef.current = requestAnimationFrame(updateVUMeters);
    } else {
      // Return slowly to 0
      const decreaseVUMeters = () => {
        setVuLeft((prev) => Math.max(0, prev - 15));
        setVuRight((prev) => Math.max(0, prev - 15));
        animationRef.current = requestAnimationFrame(decreaseVUMeters);
      };
      animationRef.current = requestAnimationFrame(decreaseVUMeters);
    }

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying]);

  // Format time helpers (seconds to MM:SS)
  const formatTime = (timeInSecs: number) => {
    if (isNaN(timeInSecs)) return "00:00";
    const minutes = Math.floor(timeInSecs / 60);
    const seconds = Math.floor(timeInSecs % 60);
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  // Click Sound synthesizer utilizing the browser Web Audio API
  const playClickSound = (freq: number = 800, dur: number = 0.05) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch (e) {
      // AudioContext fails gracefully if browser blocks before user interaction
    }
  };

  // LED bar ranges for visual VU Meter
  const ledBars = Array.from({ length: 14 }, (_, i) => i);

  return (
    <div className="w-full max-w-[420px] mx-auto bg-neutral-900 border-4 border-neutral-800 rounded-xl p-4 shadow-xl select-none relative">
      {/* Front Face Panel Grid Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(#202020_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none"></div>

      {/* 1. VU METERS & LCD COUNTER PANELS */}
      <div className="grid grid-cols-2 gap-3 mb-4 relative z-10">
        {/* Analog-styled VU LED display */}
        <div className="bg-black/90 p-2.5 rounded-lg border border-neutral-800 flex flex-col justify-center gap-1.5 h-[56px]">
          <div className="flex items-center gap-1">
            <span className="text-[7.5px] font-mono text-neutral-500 w-3">L</span>
            <div className="flex gap-0.5 flex-1 h-2 items-center">
              {ledBars.map((bar) => {
                const threshold = (bar / ledBars.length) * 100;
                const isLit = vuLeft >= threshold;
                // Colors: Green for 0-8, Orange for 9-11, Red for 12-13
                let ledColor = "bg-neutral-800 border-neutral-950";
                if (isLit) {
                  if (bar < 9) ledColor = "bg-green-500 shadow-[0_0_4px_#22c55e]";
                  else if (bar < 12) ledColor = "bg-amber-500 shadow-[0_0_4px_#f59e0b]";
                  else ledColor = "bg-red-500 shadow-[0_0_4px_#ef4444]";
                }
                return <div key={`l-${bar}`} className={`w-1 h-[6px] rounded-[1px] transition-all duration-75 ${ledColor}`} />;
              })}
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[7.5px] font-mono text-neutral-500 w-3">R</span>
            <div className="flex gap-0.5 flex-1 h-2 items-center">
              {ledBars.map((bar) => {
                const threshold = (bar / ledBars.length) * 100;
                const isLit = vuRight >= threshold;
                let ledColor = "bg-neutral-800 border-neutral-950";
                if (isLit) {
                  if (bar < 9) ledColor = "bg-green-500 shadow-[0_0_4px_#22c55e]";
                  else if (bar < 12) ledColor = "bg-amber-500 shadow-[0_0_4px_#f59e0b]";
                  else ledColor = "bg-red-500 shadow-[0_0_4px_#ef4444]";
                }
                return <div key={`r-${bar}`} className={`w-1 h-[6px] rounded-[1px] transition-all duration-75 ${ledColor}`} />;
              })}
            </div>
          </div>
        </div>

        {/* Vintage LCD Timer Display */}
        <div className="bg-teal-950/25 p-2 rounded-lg border-2 border-teal-500/30 flex flex-col items-center justify-center relative overflow-hidden backdrop-blur-sm">
          {/* LCD scanlines */}
          <div className="absolute inset-0 bg-linear-gradient(to_bottom,rgba(0,0,0,0.1)_50%,rgba(0,0,0,0.2)_50%) bg-[size:100%_4px] pointer-events-none z-10"></div>
          <span className="absolute top-1 right-2 text-[7px] font-black tracking-widest text-teal-400/50 uppercase">
            {isRewinding ? "REW ◀◀" : isFastForwarding ? "F.FWD ▶▶" : isPlaying ? "PLAYING ▶" : "PAUSED"}
          </span>
          <div className="text-xl font-mono tracking-widest text-teal-400 font-bold select-none drop-shadow-[0_0_4px_rgba(45,212,191,0.5)]">
            {isRewinding ? "◁◁:◁◁" : isFastForwarding ? "▷▷:▷▷" : formatTime(currentTime)}
          </div>
          <div className="text-[8px] font-mono text-teal-500/70 tracking-tight">
            TRACK MAX: {formatTime(duration)}
          </div>
        </div>
      </div>

      {/* 2. PROGRESS SEEK SLIDER BAR */}
      <div className="mb-4 relative z-10 px-1">
        <input
          id="retro-seek-slider"
          type="range"
          min="0"
          max={duration || 100}
          value={currentTime}
          onChange={(e) => {
            onSeek(Number(e.target.value));
          }}
          className="w-full h-1.5 bg-neutral-950 rounded-lg appearance-none cursor-pointer accent-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500/40"
        />
        <div className="flex justify-between text-[8px] text-neutral-500 font-mono mt-1">
          <span>00:00</span>
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* 3. TACTILE DECK BUTTONS - WALMAN / BOOMBOX FEEL */}
      <div className="grid grid-cols-6 gap-2.5 mb-4 relative z-10">
        <button
          id="btn-prev"
          onClick={() => {
            playClickSound(180, 0.08);
            onPrev();
          }}
          className="aspect-square bg-neutral-800 hover:bg-neutral-700 active:bg-neutral-900 border-2 border-neutral-700 active:border-neutral-800 hover:border-neutral-600 rounded-lg flex flex-col items-center justify-center text-neutral-300 active:translate-y-[2px] transition-all shadow-md active:shadow-inner p-1 group"
          title="Previous Track"
        >
          <SkipBack size={16} />
          <span className="text-[7px] font-mono font-bold text-neutral-400 tracking-tighter mt-1">PREV</span>
        </button>

        <button
          id="btn-rew"
          onClick={() => {
            playClickSound(220, 0.06);
            onRewind();
          }}
          className={`aspect-square relative rounded-lg flex flex-col items-center justify-center border-2 p-1 active:translate-y-[2px] transition-all shadow-md active:shadow-inner ${
            isRewinding
              ? "bg-amber-950 border-amber-500 text-amber-400 shadow-[0_0_4px_#f59e0b]"
              : "bg-neutral-800 border-neutral-700 hover:bg-neutral-700 active:bg-neutral-900 hover:border-neutral-600 text-neutral-300"
          }`}
          title="Rewind Tape"
        >
          <div className="flex">
            <span className="text-[9px] font-bold leading-none -mr-0.5">◀</span>
            <span className="text-[9px] font-bold leading-none">◀</span>
          </div>
          <span className="text-[7px] font-mono font-bold text-neutral-400 tracking-tighter mt-1">REW</span>
        </button>

        <button
          id="btn-ff"
          onClick={() => {
            playClickSound(220, 0.06);
            onFastForward();
          }}
          className={`aspect-square relative rounded-lg flex flex-col items-center justify-center border-2 p-1 active:translate-y-[2px] transition-all shadow-md active:shadow-inner ${
            isFastForwarding
              ? "bg-amber-950 border-amber-500 text-amber-400 shadow-[0_0_4px_#f59e0b]"
              : "bg-neutral-800 border-neutral-700 hover:bg-neutral-700 active:bg-neutral-900 hover:border-neutral-600 text-neutral-300"
          }`}
          title="Fast Forward Tape"
        >
          <div className="flex">
            <span className="text-[9px] font-bold leading-none">▶</span>
            <span className="text-[9px] font-bold leading-none -ml-0.5">▶</span>
          </div>
          <span className="text-[7px] font-mono font-bold text-neutral-400 tracking-tighter mt-1">F.FWD</span>
        </button>

        <button
          id="btn-stop"
          onClick={() => {
            playClickSound(300, 0.12);
            onStop();
          }}
          className="aspect-square bg-red-950/80 hover:bg-red-900/80 active:bg-red-950 border-2 border-red-900 active:border-red-950 hover:border-red-800 rounded-lg flex flex-col items-center justify-center text-red-400 active:translate-y-[2px] transition-all shadow-md active:shadow-inner p-1"
          title="Stop Track"
        >
          <Square size={16} fill="currentColor" />
          <span className="text-[7px] font-mono font-bold text-red-400/80 tracking-tighter mt-1">STOP</span>
        </button>

        <button
          id="btn-play-pause"
          onClick={() => {
            playClickSound(440, 0.07);
            onPlayPause();
          }}
          className={`aspect-square relative rounded-lg flex flex-col items-center justify-center border-2 p-1 active:translate-y-[2px] transition-all shadow-md active:shadow-inner ${
            isPlaying
              ? "bg-green-950/85 border-green-500 text-green-400 shadow-[0_0_4px_#22c55e]"
              : "bg-emerald-800/80 border-emerald-700 hover:bg-emerald-700/80 active:bg-emerald-900/80 hover:border-emerald-600 text-emerald-100"
          }`}
          title={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
          <span className="text-[7px] font-mono font-bold tracking-tighter mt-1">
            {isPlaying ? "PAUSE" : "PLAY"}
          </span>
        </button>

        <button
          id="btn-next"
          onClick={() => {
            playClickSound(180, 0.08);
            onNext();
          }}
          className="aspect-square bg-neutral-800 hover:bg-neutral-700 active:bg-neutral-900 border-2 border-neutral-700 active:border-neutral-800 hover:border-neutral-600 rounded-lg flex flex-col items-center justify-center text-neutral-300 active:translate-y-[2px] transition-all shadow-md active:shadow-inner p-1 group"
          title="Next Track"
        >
          <SkipForward size={16} />
          <span className="text-[7px] font-mono font-bold text-neutral-400 tracking-tighter mt-1">NEXT</span>
        </button>
      </div>

      {/* 4. VOLUME KNOB SLIDER & UTILITIES */}
      <div className="bg-neutral-950/70 p-2.5 rounded-lg border border-neutral-800 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2 flex-1 mr-4">
          <Volume2 size={12} className="text-neutral-500" />
          <input
            id="volume-slider"
            type="range"
            min="0"
            max="100"
            value={Math.round(volume * 100)}
            onChange={(e) => {
              onVolumeChange(Number(e.target.value) / 100);
            }}
            className="flex-1 h-1 bg-neutral-800 rounded-md appearance-none cursor-pointer accent-neutral-300 focus:outline-none"
            title="Volume"
          />
          <span className="text-[8px] font-mono text-neutral-400 w-6 text-right">
            {Math.round(volume * 100)}%
          </span>
        </div>

        {/* Vintage Logo Badge */}
        <div className="flex flex-col items-end border-l border-neutral-850 pl-3">
          <span className="text-[10px] font-extrabold tracking-widest text-amber-500 italic">
            RETRO-REC
          </span>
          <span className="text-[6.5px] font-mono text-neutral-500 tracking-wider">
            HIGH-FIDELITY
          </span>
        </div>
      </div>
    </div>
  );
}
