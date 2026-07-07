import React, { useMemo } from "react";
import { Track } from "../types";

interface CassetteDeckProps {
  currentTrack: Track | null;
  isPlaying: boolean;
  progress: number; // 0 to 1
  isRewinding: boolean;
  isFastForwarding: boolean;
}

export default function CassetteDeck({
  currentTrack,
  isPlaying,
  progress,
  isRewinding,
  isFastForwarding,
}: CassetteDeckProps) {
  // Compute tape thickness on left and right spools based on song progress
  // Min radius = 18px, Max delta = 15px (so radius goes from 18px to 33px)
  const leftTapeRadius = useMemo(() => {
    return 18 + (1 - progress) * 14;
  }, [progress]);

  const rightTapeRadius = useMemo(() => {
    return 18 + progress * 14;
  }, [progress]);

  // Determine rotation animation class or styles
  const rotationClass = useMemo(() => {
    if (isRewinding) return "animate-[spin_0.5s_linear_infinite_reverse]";
    if (isFastForwarding) return "animate-[spin_0.5s_linear_infinite]";
    if (isPlaying) return "animate-[spin_4s_linear_infinite]";
    return "";
  }, [isPlaying, isRewinding, isFastForwarding]);

  const tapeColor = currentTrack?.color || "#ff007f";

  return (
    <div className="w-full max-w-[420px] mx-auto bg-neutral-900 border-4 border-neutral-800 rounded-xl p-4 shadow-2xl relative overflow-hidden group">
      {/* Wood trim accent sides */}
      <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-amber-800 border-r border-amber-900"></div>
      <div className="absolute right-0 top-0 bottom-0 w-2.5 bg-amber-800 border-l border-amber-900"></div>

      {/* Cassette Pocket Grid Lines */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/20 pointer-events-none"></div>

      {/* The Cassette Itself */}
      <div
        style={{ borderColor: `${tapeColor}88` }}
        className="relative mx-auto w-full aspect-[1.58] bg-neutral-900 rounded-lg p-3 border-4 shadow-lg transition-all duration-500 overflow-hidden"
      >
        {/* Cassette Shell Texture */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

        {/* Screw holes in 4 corners */}
        <div className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-neutral-700 shadow-inner flex items-center justify-center">
          <div className="w-0.5 h-1 bg-black rotate-45"></div>
        </div>
        <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-neutral-700 shadow-inner flex items-center justify-center">
          <div className="w-0.5 h-1 bg-black -rotate-45"></div>
        </div>
        <div className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-neutral-700 shadow-inner flex items-center justify-center">
          <div className="w-0.5 h-1 bg-black -rotate-45"></div>
        </div>
        <div className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-neutral-700 shadow-inner flex items-center justify-center">
          <div className="w-0.5 h-1 bg-black rotate-45"></div>
        </div>

        {/* Cassette Label */}
        <div
          style={{ borderTop: `6px solid ${tapeColor}` }}
          className="w-full h-[76%] rounded bg-amber-50 border-r border-b border-l border-amber-100 flex flex-col justify-between p-2 relative z-10 select-none text-neutral-800"
        >
          {/* Top Info Bar */}
          <div className="flex justify-between items-start text-[8px] font-mono tracking-widest text-neutral-600 border-b border-neutral-300 pb-1">
            <span>SIDE A</span>
            <span className="font-sans font-bold text-[9px] px-1 bg-neutral-800 text-amber-50 rounded">
              {currentTrack?.genre.toUpperCase() || "STEREO"}
            </span>
            <span>NR [DOLBY SYSTEM]</span>
          </div>

          {/* Song Name Written in Mimic Handwritten Font */}
          <div className="my-2 px-1 text-center font-mono">
            {currentTrack ? (
              <>
                <div className="text-sm font-bold text-neutral-900 tracking-tight leading-none truncate underline decoration-dashed decoration-amber-400">
                  {currentTrack.title}
                </div>
                <div className="text-[10px] text-neutral-600 mt-1 italic font-medium truncate">
                  by {currentTrack.artist} ({currentTrack.year})
                </div>
              </>
            ) : (
              <>
                <div className="text-xs font-bold text-neutral-400 italic">
                  -- NO CASSETTE INSERTED --
                </div>
                <div className="text-[8px] text-neutral-400 mt-1 uppercase tracking-wider">
                  KAMPUNG RETRO BEATS
                </div>
              </>
            )}
          </div>

          {/* Center Window / Tape Spool Cutout */}
          <div className="w-[72%] mx-auto h-[32px] bg-neutral-950 border border-neutral-800 rounded-md relative flex items-center justify-between px-6 shadow-inner overflow-hidden">
            {/* Magnetic Tape Spool Left */}
            <div className="w-10 h-10 -ml-2 rounded-full border border-neutral-800 flex items-center justify-center relative">
              {/* Actual Spooled Tape (Grows/Shrinks) */}
              <div
                style={{
                  width: `${leftTapeRadius * 2}px`,
                  height: `${leftTapeRadius * 2}px`,
                  backgroundColor: "#2c1e13", // brown-colored actual magnetic tape
                  boxShadow: "inset 0 0 4px #000",
                }}
                className="rounded-full absolute transition-all duration-300 flex items-center justify-center"
              />

              {/* Central White Spindle Gear wheel */}
              <div
                className={`w-5 h-5 rounded-full bg-white border border-neutral-400 flex items-center justify-center relative z-20 ${rotationClass}`}
              >
                {/* Gear Spikes (6 points) */}
                <div className="absolute w-1 h-5 bg-neutral-300"></div>
                <div className="absolute w-1 h-5 bg-neutral-300 rotate-60"></div>
                <div className="absolute w-1 h-5 bg-neutral-300 rotate-120"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-neutral-950 border border-neutral-400 z-30"></div>
              </div>
            </div>

            {/* Tape Progress Backing Ribbon */}
            <div className="h-0.5 w-12 bg-neutral-800/80 absolute left-1/2 -translate-x-1/2 bottom-3 flex justify-between">
              <div className="w-2 h-full bg-amber-600"></div>
              <div className="w-2 h-full bg-amber-600"></div>
            </div>

            {/* Magnetic Tape Spool Right */}
            <div className="w-10 h-10 -mr-2 rounded-full border border-neutral-800 flex items-center justify-center relative">
              {/* Actual Spooled Tape */}
              <div
                style={{
                  width: `${rightTapeRadius * 2}px`,
                  height: `${rightTapeRadius * 2}px`,
                  backgroundColor: "#2c1e13",
                  boxShadow: "inset 0 0 4px #000",
                }}
                className="rounded-full absolute transition-all duration-300 flex items-center justify-center"
              />

              {/* Central White Spindle Gear wheel */}
              <div
                className={`w-5 h-5 rounded-full bg-white border border-neutral-400 flex items-center justify-center relative z-20 ${rotationClass}`}
              >
                {/* Gear Spikes (6 points) */}
                <div className="absolute w-1 h-5 bg-neutral-300"></div>
                <div className="absolute w-1 h-5 bg-neutral-300 rotate-60"></div>
                <div className="absolute w-1 h-5 bg-neutral-300 rotate-120"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-neutral-950 border border-neutral-400 z-30"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Cassette Shape (The part with holes of cassette design) */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[18%] bg-neutral-800 rounded-t-md border-t border-r border-l border-neutral-900 flex justify-between px-6 py-1 z-10 shadow-lg">
          <div className="w-2 h-2 rounded-full bg-neutral-950 shadow-inner"></div>
          <div className="w-3 h-2 bg-neutral-950 shadow-inner rounded-sm"></div>
          <div className="w-2 h-2 rounded-full bg-neutral-950 shadow-inner"></div>
        </div>

        {/* Plastic Transparent Window Reflection Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/10 to-transparent z-20"></div>
      </div>

      {/* Cassette Door Grid panel - Walkman Style Backplate */}
      <div className="mt-3 flex justify-between items-center text-[10px] font-mono text-neutral-500 px-1 border-t border-neutral-800 pt-2">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span>
          LOCAL NODE ACTIVE
        </span>
        <span className="tracking-widest">AUTO REVERSE / METAL</span>
      </div>
    </div>
  );
}
