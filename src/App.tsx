/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Track, City, ChatMessage, MixtapeDrop, UserProfile } from "./types";
import { TRACKS, CITIES, INITIAL_MESSAGES, INITIAL_MIXTAPES } from "./data/tracks";
import CassetteDeck from "./components/CassetteDeck";
import RetroPlayerControls from "./components/RetroPlayerControls";
import CommunityBoard from "./components/CommunityBoard";
import ProfileCustomizer from "./components/ProfileCustomizer";
import { Radio, Music, Users, Circle, Calendar, Clock, Sparkles } from "lucide-react";

export default function App() {
  const [activeCityId, setActiveCityId] = useState<string>("jakarta");
  const [currentTrack, setCurrentTrack] = useState<Track | null>(TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(1);
  const [volume, setVolume] = useState<number>(0.7);
  const [isRewinding, setIsRewinding] = useState<boolean>(false);
  const [isFastForwarding, setIsFastForwarding] = useState<boolean>(false);

  // Playlists queue for mixtapes
  const [playlistQueue, setPlaylistQueue] = useState<Track[]>([]);
  const [queueIndex, setQueueIndex] = useState<number>(0);

  // Community and profile states
  const [profile, setProfile] = useState<UserProfile>({
    username: "Kolektor_Senja",
    avatarSeed: "headphones",
    avatarBg: "#ff007f",
    cityId: "jakarta",
  });

  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [mixtapes, setMixtapes] = useState<MixtapeDrop[]>(INITIAL_MIXTAPES);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Sync profile city change to active community city
  useEffect(() => {
    setActiveCityId(profile.cityId);
    playTuningStaticSFX();
  }, [profile.cityId]);

  // Synchronous web audio synthesizer to play a nostalgic radio static sound when tuning
  const playTuningStaticSFX = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const bufferSize = ctx.sampleRate * 0.35; // Short burst of radio crackle
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1; // Pure white noise
      }

      const noiseNode = ctx.createBufferSource();
      noiseNode.buffer = buffer;

      // Filter noise to sound like a bandpass radio dial crackle
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1200, ctx.currentTime);
      filter.Q.setValueAtTime(2.0, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

      noiseNode.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noiseNode.start();
      noiseNode.stop(ctx.currentTime + 0.35);
    } catch (_) {
      // Audio fails gracefully if blocked by gesture permissions
    }
  };

  const activeCity = CITIES.find((c) => c.id === activeCityId) || CITIES[0];

  // Handle Playback State changes from ref
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    if (!audioRef.current || !currentTrack) return;

    if (isPlaying) {
      audioRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrack]);

  // Handle changing single track
  const handlePlayTrack = (track: Track) => {
    // Clear mixtape queue
    setPlaylistQueue([]);
    setQueueIndex(0);

    setCurrentTrack(track);
    setIsPlaying(true);
    setCurrentTime(0);
  };

  // Handle playing a custom dropped mixtape
  const handlePlayMixtape = (tracks: Track[]) => {
    if (tracks.length === 0) return;
    setPlaylistQueue(tracks);
    setQueueIndex(0);
    setCurrentTrack(tracks[0]);
    setIsPlaying(true);
    setCurrentTime(0);
  };

  // Video progress callbacks
  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!audioRef.current) return;
    setDuration(audioRef.current.duration || 1);
  };

  const handleTrackEnded = () => {
    // Check if we are playing a mixtape queue
    if (playlistQueue.length > 0 && queueIndex < playlistQueue.length - 1) {
      const nextIdx = queueIndex + 1;
      setQueueIndex(nextIdx);
      setCurrentTrack(playlistQueue[nextIdx]);
      setIsPlaying(true);
      setCurrentTime(0);
    } else {
      // Loop or stop
      handleNextTrack();
    }
  };

  // Seek handler from UI
  const handleSeek = (seconds: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = seconds;
    setCurrentTime(seconds);
  };

  // Tape transport FF and REW
  const handleRewind = () => {
    if (isRewinding) {
      setIsRewinding(false);
    } else {
      setIsRewinding(true);
      setIsFastForwarding(false);
      // Quickly skip back in state loop
      const interval = setInterval(() => {
        if (!audioRef.current) return;
        audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 10);
        setCurrentTime(audioRef.current.currentTime);
      }, 100);
      
      // Auto cancel after 2 seconds
      setTimeout(() => {
        clearInterval(interval);
        setIsRewinding(false);
      }, 1800);
    }
  };

  const handleFastForward = () => {
    if (isFastForwarding) {
      setIsFastForwarding(false);
    } else {
      setIsFastForwarding(true);
      setIsRewinding(false);
      const interval = setInterval(() => {
        if (!audioRef.current) return;
        audioRef.current.currentTime = Math.min(duration, audioRef.current.currentTime + 10);
        setCurrentTime(audioRef.current.currentTime);
      }, 100);

      setTimeout(() => {
        clearInterval(interval);
        setIsFastForwarding(false);
      }, 1800);
    }
  };

  const handlePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleStop = () => {
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
    setCurrentTime(0);
  };

  const handleNextTrack = () => {
    // If we have queue
    if (playlistQueue.length > 0) {
      const nextIdx = (queueIndex + 1) % playlistQueue.length;
      setQueueIndex(nextIdx);
      setCurrentTrack(playlistQueue[nextIdx]);
    } else {
      const curIdx = TRACKS.findIndex((t) => t.id === currentTrack?.id);
      const nextIdx = (curIdx + 1) % TRACKS.length;
      setCurrentTrack(TRACKS[nextIdx]);
    }
    setIsPlaying(true);
    setCurrentTime(0);
  };

  const handlePrevTrack = () => {
    if (playlistQueue.length > 0) {
      const prevIdx = (queueIndex - 1 + playlistQueue.length) % playlistQueue.length;
      setQueueIndex(prevIdx);
      setCurrentTrack(playlistQueue[prevIdx]);
    } else {
      const curIdx = TRACKS.findIndex((t) => t.id === currentTrack?.id);
      const prevIdx = (curIdx - 1 + TRACKS.length) % TRACKS.length;
      setCurrentTrack(TRACKS[prevIdx]);
    }
    setIsPlaying(true);
    setCurrentTime(0);
  };

  // Add messages/mixtapes in parent
  const handleAddMessage = (msg: ChatMessage) => {
    setMessages((prev) => [...prev, msg]);
  };

  const handleAddMixtape = (mix: MixtapeDrop) => {
    setMixtapes((prev) => [...prev, mix]);
  };

  // Keep a digital retro calendar up to date in real time
  const [formattedTimeNow, setFormattedTimeNow] = useState("");
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      const timeStr = date.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      setFormattedTimeNow(timeStr);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-stone-950 text-neutral-100 flex flex-col font-sans relative overflow-x-hidden select-none pb-8">
      {/* Background Grid Design Overlay */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-stone-950 opacity-90 pointer-events-none z-0"></div>
      <div className="absolute inset-0 bg-linear-gradient(to_bottom,transparent_90%,stone-950_100%) pointer-events-none z-0"></div>

      {/* Invisible HTML5 Audio back-end */}
      {currentTrack && (
        <audio
          ref={audioRef}
          src={currentTrack.url}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleTrackEnded}
        />
      )}

      {/* HEADER SECTION - RETRO RECEIVER PANEL */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-4 pt-5 pb-2">
        <div className="bg-neutral-900 border-4 border-neutral-800 rounded-xl p-4 flex flex-col md:flex-row justify-between items-center gap-4 shadow-xl">
          {/* Logo & Call Sign */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-amber-500 border-2 border-black flex items-center justify-center shadow-md shadow-amber-500/10 shrink-0">
              <Radio size={26} className="text-black" />
            </div>
            <div>
              <div className="text-xl font-black tracking-tighter text-amber-500 italic leading-none flex items-center gap-1">
                KAMPUNG SINTETIS <Sparkles size={14} className="text-amber-400 animate-pulse" />
              </div>
              <div className="text-[9.5px] font-mono tracking-widest text-neutral-400 mt-1">
                KOMUNITAS KASET RADIO RETRO DIGITAL • INDONESIA
              </div>
            </div>
          </div>

          {/* Virtual Frequency Dial Map / Tuning knobs */}
          <div className="flex flex-wrap justify-center gap-2">
            {CITIES.map((city) => {
              const isTuned = city.id === activeCityId;
              return (
                <button
                  key={city.id}
                  onClick={() => {
                    setProfile((prev) => ({ ...prev, cityId: city.id }));
                  }}
                  className={`px-3 py-1.5 rounded-md font-mono text-[10.5px] font-bold border-2 transition-all flex items-center gap-1.5 active:translate-y-[1px] ${
                    isTuned
                      ? "bg-amber-500 border-amber-600 text-black shadow-[0_0_8px_rgba(245,158,11,0.25)]"
                      : "bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-neutral-200 hover:border-neutral-700"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isTuned ? "bg-black animate-ping" : "bg-neutral-600"}`} />
                  {city.name.split(' ')[0]} FM
                </button>
              );
            })}
          </div>

          {/* Calender or Live clock indicator */}
          <div className="flex items-center gap-2 bg-neutral-950 border border-neutral-800 p-2 rounded-lg shrink-0 text-right">
            <div className="leading-tight">
              <div className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 flex items-center gap-1 justify-end uppercase">
                <Clock size={10} className="text-amber-500" /> JAM VINTAGE
              </div>
              <div className="text-xs font-mono font-bold text-amber-500 mt-0.5 tracking-wider">
                {formattedTimeNow || "07:20:58"} WIB
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* CORE VIEWPORT - TWO COLUMN GRID (COCKPIT & COMMUNITY) */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-5 mt-4 items-start">
        
        {/* LEFT COLUMN: THE RETRO CASSETTE & DIALS BOX (5 cols) */}
        <div id="retro-player-deck-panel" className="md:col-span-5 flex flex-col gap-4">
          
          <div className="bg-neutral-900 border-4 border-neutral-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
            {/* Elegant wood styling borders on boombox player */}
            <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-amber-700/80"></div>
            <div className="absolute top-0 bottom-0 right-0 w-1.5 bg-amber-700/80"></div>

            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-extrabold font-mono tracking-widest text-neutral-400 flex items-center gap-1.5 uppercase">
                <Music size={13} className="text-amber-500" /> TAPE STEREO DECK
              </h3>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_4px_#ef4444]" title="Power On"></div>
                <div className={`w-2 h-2 rounded-full transition-all duration-300 ${isPlaying ? "bg-green-500 shadow-[0_0_4px_#22c55e]" : "bg-neutral-700"}`} title="Tape Locked"></div>
              </div>
            </div>

            {/* Render Cassette */}
            <div className="mb-4">
              <CassetteDeck
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                progress={currentTime / duration}
                isRewinding={isRewinding}
                isFastForwarding={isFastForwarding}
              />
            </div>

            {/* Tactile Playback & VU Controller deck */}
            <RetroPlayerControls
              isPlaying={isPlaying}
              onPlayPause={handlePlayPause}
              onStop={handleStop}
              onRewind={handleRewind}
              onFastForward={handleFastForward}
              onNext={handleNextTrack}
              onPrev={handlePrevTrack}
              isRewinding={isRewinding}
              isFastForwarding={isFastForwarding}
              volume={volume}
              onVolumeChange={setVolume}
              currentTime={currentTime}
              duration={duration}
              onSeek={handleSeek}
            />
          </div>

          {/* User ID Profile & Handle Box */}
          <ProfileCustomizer
            profile={profile}
            onChangeProfile={setProfile}
          />
        </div>

        {/* RIGHT COLUMN: THE LOCAL CHAT FREQUENCY & MIXTAPE DROPS BOX (7 cols) */}
        <div id="retro-community-panel" className="md:col-span-7">
          <CommunityBoard
            activeCity={activeCity}
            profile={profile}
            currentTrack={currentTrack}
            onPlayTrack={handlePlayTrack}
            onPlayMixtape={handlePlayMixtape}
            messages={messages}
            onAddMessage={handleAddMessage}
            mixtapes={mixtapes}
            onAddMixtape={handleAddMixtape}
          />
        </div>

      </main>

      {/* FOOTER METRICS */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-4 mt-8 pt-4 border-t border-neutral-900 text-center flex flex-col sm:flex-row justify-between items-center text-xs text-neutral-500 gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>Web Audio Analog Synthesizer Active</span>
        </div>
        <div className="font-mono text-[10px]">
          STATION: RETRO-KAMPUNG-DIGITAL © 2026 • BUILDS IN REACT & TAILWIND CSS
        </div>
      </footer>
    </div>
  );
}
