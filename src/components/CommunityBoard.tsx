import React, { useState, useEffect, useRef } from "react";
import { City, ChatMessage, Track, MixtapeDrop, UserProfile } from "../types";
import { TRACKS, CITIES, INITIAL_MESSAGES, INITIAL_MIXTAPES } from "../data/tracks";
import { Radio, Send, Share2, MapPin, Sparkles, FolderPlus, ThumbsUp, Map, BellRing, Volume2 } from "lucide-react";

interface CommunityBoardProps {
  activeCity: City;
  profile: UserProfile;
  currentTrack: Track | null;
  onPlayTrack: (track: Track) => void;
  onPlayMixtape: (tracks: Track[]) => void;
  // Shared chat messages state controlled in parent so they stick when switching cities
  messages: ChatMessage[];
  onAddMessage: (msg: ChatMessage) => void;
  mixtapes: MixtapeDrop[];
  onAddMixtape: (mix: MixtapeDrop) => void;
}

export default function CommunityBoard({
  activeCity,
  profile,
  currentTrack,
  onPlayTrack,
  onPlayMixtape,
  messages,
  onAddMessage,
  mixtapes,
  onAddMixtape,
}: CommunityBoardProps) {
  const [chatInput, setChatInput] = useState("");
  const [dropTitle, setDropTitle] = useState("");
  const [selectedTrackIds, setSelectedTrackIds] = useState<string[]>([]);
  const [isCreatingMixtape, setIsCreatingMixtape] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

  // Filter messages & mixtapes for the active region
  const cityMessages = messages.filter((m) => m.cityId === activeCity.id);
  const cityMixtapes = mixtapes.filter((m) => m.cityId === activeCity.id);

  // Auto scroll chat
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [cityMessages]);

  // Handle post message
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg-custom-${Date.now()}`,
      username: profile.username,
      avatarSeed: profile.avatarSeed,
      avatarBg: profile.avatarBg,
      text: chatInput,
      timestamp: new Date().toISOString(),
      cityId: activeCity.id,
    };

    onAddMessage(newMsg);
    setChatInput("");

    // Simulate retro automated buddy response after a delay
    setTimeout(() => {
      simulateUserReply();
    }, 2000);
  };

  // Automated fun reply to make the community feel alive & real
  const simulateUserReply = () => {
    const replies = [
      "Wah bener banget tuh kata bung/neng! 📻",
      "Keren abis koleksinya, suara analog pancen paling anget di kuping.",
      "Lagu ini emang ga ada matinya. Dulu bapak saya dengerin pake speaker box kayu gede.",
      "Vibes kaset pita emang tiada tanding dibanding stream modern! #RetroPride",
      "Mantap rek! Iki lho lagu jagoanku juga diputer.",
      "Salam nostalgia dari pojok kota! Sambil dengerin kaset berdebu.",
      "Adakah yang mau barter kaset minggu depan?"
    ];
    const botUsernames = ["SobatKaset_99", "KolektorUlung", "VinaSynthwave", "Bung_Gitaris", "DansaDansa82", "TapeMaster"];
    const avatarSeeds = ["radio", "headphones", "disc", "flame", "zap"];
    const colors = ["#ff007f", "#39ff14", "#00ffff", "#ffff00", "#ffaa00", "#b026ff"];

    const botName = botUsernames[Math.floor(Math.random() * botUsernames.length)];
    const randomReply = replies[Math.floor(Math.random() * replies.length)];
    
    const botMsg: ChatMessage = {
      id: `msg-bot-${Date.now()}`,
      username: botName,
      avatarSeed: avatarSeeds[Math.floor(Math.random() * avatarSeeds.length)],
      avatarBg: colors[Math.floor(Math.random() * colors.length)],
      text: randomReply,
      timestamp: new Date().toISOString(),
      cityId: activeCity.id,
    };
    onAddMessage(botMsg);
  };

  // Fast Share current tape node directly into the chat
  const handleShareCurrentTrack = () => {
    if (!currentTrack) return;
    const shareMessage: ChatMessage = {
      id: `msg-share-${Date.now()}`,
      username: profile.username,
      avatarSeed: profile.avatarSeed,
      avatarBg: profile.avatarBg,
      text: `Lagi muter tape ini nih di Walkman gua, asik parah! 🎧📻`,
      timestamp: new Date().toISOString(),
      cityId: activeCity.id,
      track: {
        id: currentTrack.id,
        title: currentTrack.title,
        artist: currentTrack.artist,
      },
    };
    onAddMessage(shareMessage);
  };

  // Toggle Track Selection for Mixtape Drop Creator
  const toggleTrackSelection = (trackId: string) => {
    if (selectedTrackIds.includes(trackId)) {
      setSelectedTrackIds(selectedTrackIds.filter((id) => id !== trackId));
    } else {
      setSelectedTrackIds([...selectedTrackIds, trackId]);
    }
  };

  // Create & Drop an actual Mixtape
  const handleDropMixtape = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dropTitle.trim() || selectedTrackIds.length === 0) return;

    const newMix: MixtapeDrop = {
      id: `mix-custom-${Date.now()}`,
      title: dropTitle,
      creator: profile.username,
      avatarSeed: profile.avatarSeed,
      avatarBg: profile.avatarBg,
      cityId: activeCity.id,
      trackIds: selectedTrackIds,
      createdAt: new Date().toISOString(),
      likes: 1,
    };

    onAddMixtape(newMix);

    // Share drop info to chat automatically!
    const announceMsg: ChatMessage = {
      id: `msg-drop-announce-${Date.now()}`,
      username: profile.username,
      avatarSeed: profile.avatarSeed,
      avatarBg: profile.avatarBg,
      text: `Gua baru aja jatohin (drop) Mixtape baru: "${dropTitle}" di daerah sekitar ${activeCity.name}! Cari dan dengerin ya! 📦📼`,
      timestamp: new Date().toISOString(),
      cityId: activeCity.id,
    };
    onAddMessage(announceMsg);

    // Reset Form
    setDropTitle("");
    setSelectedTrackIds([]);
    setIsCreatingMixtape(false);
  };

  // Like a local mixtape drop
  const [votedMixtapes, setVotedMixtapes] = useState<string[]>([]);
  const toggleLikeMixtape = (mixId: string) => {
    if (votedMixtapes.includes(mixId)) return;
    setVotedMixtapes([...votedMixtapes, mixId]);
    // Mutate the likes value inside state
    const mix = mixtapes.find((m) => m.id === mixId);
    if (mix) {
      mix.likes += 1;
    }
  };

  // Helper to get matching avatar icon
  const getAvatarIcon = (seed: string) => {
    switch (seed) {
      case "headphones": return "🎧";
      case "music": return "🎵";
      case "disc": return "💿";
      case "disc2": return "📼";
      case "radio": return "📻";
      case "flame": return "🔥";
      case "zap": return "⚡";
      default: return "💝";
    }
  };

  // Play Full Mixtape helper
  const handlePlayMixtapeClick = (trackIds: string[]) => {
    const sortedTracks = trackIds
      .map((tid) => TRACKS.find((tr) => tr.id === tid))
      .filter((tr): tr is Track => !!tr);
    if (sortedTracks.length > 0) {
      onPlayMixtape(sortedTracks);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-white select-none">
      {/* LEFT PANEL (8 columns): Freq Tuner & Live Retro Chat Frequency */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        {/* TUNED FREQUENCY DISPLAY PANEL */}
        <div className="bg-neutral-900 border-2 border-neutral-800 rounded-xl p-4 shadow-md relative">
          <div className="absolute top-2 right-3 flex items-center gap-1.5 text-xs font-mono text-emerald-400">
            <Radio size={12} className="animate-pulse" />
            <span className="font-bold">FM BAND</span>
          </div>

          <h2 className="text-xl font-black font-sans tracking-tight text-neutral-100 uppercase">
            {activeCity.name}
          </h2>
          <div className="text-xs font-mono text-amber-500 mt-1 mb-2.5 font-semibold">
            Frekuensi Komunitas: {activeCity.frequency}
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed font-sans">
            {activeCity.description}
          </p>
          <div className="mt-2 text-[10px] font-mono bg-neutral-950 px-2 py-1.5 rounded border border-neutral-900 inline-block text-neutral-400">
            Genre Terpopuler di Daerah: <span className="text-amber-400 font-bold">{activeCity.popularGenre}</span>
          </div>
        </div>

        {/* REGIONAL LIVE retro CHAT CHANNELS */}
        <div className="bg-neutral-950 border-4 border-neutral-900 rounded-xl flex flex-col h-[350px] shadow-2xl relative overflow-hidden">
          {/* Audio deck title header */}
          <div className="bg-neutral-900 px-3.5 py-2.5 border-b-2 border-neutral-800 flex justify-between items-center">
            <span className="text-[10px] font-mono tracking-widest text-neutral-400 flex items-center gap-1.5 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
              Sinyal Obrolan Retro
            </span>
            {currentTrack && (
              <button
                onClick={handleShareCurrentTrack}
                className="text-[9px] font-mono bg-amber-500 hover:bg-amber-600 transition-colors text-black font-extrabold px-2 py-1 rounded flex items-center gap-1"
                title="Sebutkan lagu ini di obrolan"
              >
                <Share2 size={10} /> Bagikan Lagu
              </button>
            )}
          </div>

          {/* Chat Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-neutral-800">
            {cityMessages.map((msg) => (
              <div key={msg.id} className="flex gap-2.5 items-start bg-neutral-900/40 p-2 rounded border border-neutral-900/80 hover:bg-neutral-900/75 transition-colors">
                {/* Micro avatar */}
                <span
                  style={{ backgroundColor: msg.avatarBg }}
                  className="w-7 h-7 rounded-full flex items-center justify-center border border-black/50 text-xs shadow-inner shrink-0"
                >
                  {getAvatarIcon(msg.avatarSeed)}
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-1.5">
                    <span className="text-xs font-mono font-bold text-amber-400">{msg.username}</span>
                    <span className="text-[8px] font-mono text-neutral-500">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-300 mt-1 font-sans break-words leading-relaxed select-text">
                    {msg.text}
                  </p>

                  {/* Share Attach Card */}
                  {msg.track && (
                    <div className="mt-2 p-1.5 bg-neutral-950/80 border border-amber-500/30 hover:border-amber-500/90 rounded flex items-center justify-between gap-2 transition-all">
                      <div className="min-w-0 flex-1">
                        <div className="text-[9px] font-mono uppercase text-amber-500 tracking-wider">Membagikan Kaset</div>
                        <div className="text-xs font-bold font-mono text-neutral-200 truncate">{msg.track.title}</div>
                        <div className="text-[10px] text-neutral-400 truncate">{msg.track.artist}</div>
                      </div>
                      <button
                        onClick={() => {
                          const targetTrack = TRACKS.find((tr) => tr.id === msg.track?.id);
                          if (targetTrack) onPlayTrack(targetTrack);
                        }}
                        className="bg-neutral-900 hover:bg-amber-500 border border-neutral-700 hover:border-amber-600 transition-all text-neutral-300 hover:text-black font-extrabold text-[9px] px-2.5 py-1 rounded"
                      >
                        Pasang Kaset
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={chatBottomRef} />
          </div>

          {/* Form write */}
          <form onSubmit={handleSendMessage} className="p-2.5 bg-neutral-900/90 border-t-2 border-neutral-800 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ketik obrolan kampung di sini..."
              className="flex-1 bg-neutral-950 border border-neutral-800/80 hover:border-neutral-700 rounded px-3 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-amber-500"
            />
            <button
              id="chat-send-btn"
              type="submit"
              className="bg-amber-500 hover:bg-amber-600 active:scale-95 transition-all text-black p-2 rounded flex items-center justify-center font-bold touch-target"
              title="Kirim"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>

      {/* RIGHT PANEL (5 columns): Dropped Mixtapes (The Spotify Playlist concept) */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        
        {/* MIXTAPE BOXES NEARBY */}
        <div className="bg-neutral-900 border-2 border-neutral-800 rounded-xl p-4 shadow-md flex-1">
          <div className="flex justify-between items-center mb-3.5 pb-2 border-b border-neutral-800">
            <h3 className="text-xs font-bold font-mono tracking-widest text-amber-500 flex items-center gap-1.5 uppercase">
              <MapPin size={13} className="text-red-500" /> Mixtape Terjatuh di {activeCity.name.split(' ')[0]}
            </h3>
            <button
              onClick={() => setIsCreatingMixtape(!isCreatingMixtape)}
              className="text-[9px] font-mono bg-neutral-800 hover:bg-neutral-700 transition-colors px-2 py-1 rounded text-neutral-300 flex items-center gap-1 border border-neutral-700"
            >
              <FolderPlus size={12} /> {isCreatingMixtape ? "Batal" : "Bikin Kaset"}
            </button>
          </div>

          {/* Creative mixtape dropping screen */}
          {isCreatingMixtape ? (
            <form onSubmit={handleDropMixtape} className="bg-neutral-950/80 p-3 rounded-lg border border-neutral-850 space-y-3 block">
              <span className="block text-[10px] font-mono text-amber-500 uppercase tracking-widest font-extrabold mb-1">
                KOTAK DROP BOX RETRO
              </span>
              <div>
                <label className="block text-[8px] font-mono text-neutral-500 uppercase mb-1">Judul Mixtape</label>
                <input
                  type="text"
                  required
                  value={dropTitle}
                  onChange={(e) => setDropTitle(e.target.value)}
                  placeholder="Contoh: Lagu Malam Dago Berdua..."
                  className="w-full bg-neutral-900 border border-neutral-800 rounded px-2.5 py-1 text-xs text-amber-400 font-mono focus:outline-none"
                />
              </div>

              {/* Tracks selection checklist */}
              <div>
                <label className="block text-[8px] font-mono text-neutral-500 uppercase mb-1">Pilih Kaset Lagu (Min 1)</label>
                <div className="max-h-[110px] overflow-y-auto space-y-1 bg-neutral-900 rounded p-1.5 scrollbar-thin border border-neutral-800">
                  {TRACKS.map((track) => {
                    const isChecked = selectedTrackIds.includes(track.id);
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => toggleTrackSelection(track.id)}
                        className={`w-full text-left text-xs p-1.5 rounded flex items-center justify-between ${
                          isChecked ? "bg-amber-500/10 text-amber-400 font-semibold" : "text-neutral-300 hover:bg-neutral-850"
                        }`}
                      >
                        <span className="truncate">{track.title}</span>
                        <span className="text-[9px] font-mono text-neutral-500">{isChecked ? "✓ SELECTED" : "+ TAB"}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                disabled={!dropTitle.trim() || selectedTrackIds.length === 0}
                className="w-full text-xs font-mono bg-amber-500 disabled:bg-neutral-800 hover:bg-amber-600 text-black font-black py-1.5 rounded transition-transform active:scale-[0.98] mt-1.5"
              >
                DROP KASET DI DAERAH SEKARANG
              </button>
            </form>
          ) : (
            <div className="space-y-3 max-h-[295px] overflow-y-auto scrollbar-thin pr-1">
              {cityMixtapes.length === 0 ? (
                <div className="text-center py-8 text-neutral-500">
                  <span className="block text-[10px] uppercase font-mono mb-2">Piringan Kaset Kosong</span>
                  <p className="text-[11px] leading-normal font-sans">
                    Belum ada mixtape yang dijatuhkan warga di daerah ini. Yuk buat dan jatuhkan kaset racikanmu pertama kali!
                  </p>
                </div>
              ) : (
                cityMixtapes.map((mix) => (
                  <div key={mix.id} className="p-3 bg-neutral-950/80 border border-neutral-800 rounded-lg flex flex-col gap-2 hover:border-neutral-700 transition-all group">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h4 className="text-sm font-bold font-mono text-neutral-200 group-hover:text-amber-400 transition-colors truncate">
                          {mix.title}
                        </h4>
                        <div className="text-[9.5px] text-neutral-400 mt-0.5">
                          Oleh {mix.creator} • {mix.trackIds.length} Lagu kaset
                        </div>
                      </div>
                      <button
                        onClick={() => toggleLikeMixtape(mix.id)}
                        className={`text-[9px] font-mono px-2 py-1 rounded flex items-center gap-1 border transition-colors ${
                          votedMixtapes.includes(mix.id)
                            ? "bg-amber-950/40 border-amber-500/40 text-amber-400"
                            : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
                        }`}
                      >
                        <ThumbsUp size={8} /> {mix.likes}
                      </button>
                    </div>

                    {/* Small list of songs in this mix */}
                    <div className="text-[9px] text-neutral-500 bg-neutral-900 p-1.5 rounded">
                      {mix.trackIds.map((tid, idx) => {
                        const tr = TRACKS.find((t) => t.id === tid);
                        return (
                          <div key={idx} className="truncate select-none">
                            {idx + 1}. {tr ? tr.title : "Lagu Kuno"}
                          </div>
                        );
                      })}
                    </div>

                    <button
                      onClick={() => handlePlayMixtapeClick(mix.trackIds)}
                      className="w-full text-[10px] font-mono font-bold bg-neutral-900 group-hover:bg-amber-500 transition-all text-neutral-300 group-hover:text-black border border-neutral-800 group-hover:border-amber-600 p-1.5 rounded"
                    >
                      Dengerin Mixtape Lewat Deck Tape
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* METADATA LOCAL EVENTS BULLETIN BOARD */}
        <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-3 shadow-inner">
          <h4 className="text-[9px] font-mono text-amber-500 tracking-widest font-black uppercase mb-1.5 flex items-center gap-1">
            <BellRing size={10} /> papan pengumuman komunitas
          </h4>
          <ul className="text-[10.5px] space-y-1.5 font-sans leading-relaxed text-neutral-300 pl-1">
            <li className="flex gap-2">
              <span className="text-[9px] font-mono bg-amber-500 text-black px-1 rounded h-4 flex items-center">INFO</span>
              <span><strong>Swap Kaset Blok M:</strong> Barter kaset pita lo-fi & metal mulai 10 Juni besok di Plaza Pasar Blok M.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-[9px] font-mono bg-purple-500 text-white px-1 rounded h-4 flex items-center">VIBE</span>
              <span><strong>Dago Vinyl Hunt:</strong> Kumpulan anak muda Bandung kumpul barang di Dago Tea House buat sharing vinyl.</span>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}
