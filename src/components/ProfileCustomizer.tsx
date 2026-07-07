import React from "react";
import { UserProfile, City } from "../types";
import { CITIES } from "../data/tracks";
import { Sparkles, Dice5, User, Music, Disc, Disc2, Headphones, Radio, Flame, Zap, Heart } from "lucide-react";

interface ProfileCustomizerProps {
  profile: UserProfile;
  onChangeProfile: (profile: UserProfile) => void;
}

const AVATAR_ICONS = [
  { id: "headphones", icon: Headphones, label: "Headphones" },
  { id: "music", icon: Music, label: "Note" },
  { id: "disc", icon: Disc, label: "Vinyl" },
  { id: "disc2", icon: Disc2, label: "Cassette Core" },
  { id: "radio", icon: Radio, label: "Radio" },
  { id: "flame", icon: Flame, label: "Hot" },
  { id: "zap", icon: Zap, label: "Volt" },
  { id: "heart", icon: Heart, label: "Retro Love" },
];

const AVATAR_COLORS = [
  "#ff007f", // pink
  "#39ff14", // green
  "#00ffff", // cyan
  "#ffff00", // yellow
  "#ffaa00", // orange
  "#b026ff", // purple
  "#ef4444", // red
  "#3b82f6", // blue
];

const RANDOM_ADJECTIVES = [
  "Cak", "Neng", "Kang", "Bung", "Mbak", "Sobat", "Kolektor", "Anak", "Retro", "Sintetis", "Rileks", "Melodi", "Piringan", "Pita", "Dansa"
];

const RANDOM_NOUNS = [
  "Kaset", "Synth", "Dago", "BlokM", "Walkman", "Suro", "Gamelan", "Kopi", "Monas", "Senja", "Vinyl", "Sirkuit", "Radio", "Goyang", "Asik"
];

export default function ProfileCustomizer({ profile, onChangeProfile }: ProfileCustomizerProps) {
  
  const generateRandomProfile = () => {
    const adj = RANDOM_ADJECTIVES[Math.floor(Math.random() * RANDOM_ADJECTIVES.length)];
    const noun = RANDOM_NOUNS[Math.floor(Math.random() * RANDOM_NOUNS.length)];
    const number = Math.floor(Math.random() * 90) + 10;
    const randomName = `${adj}_${noun}${number}`;

    const randomIcon = AVATAR_ICONS[Math.floor(Math.random() * AVATAR_ICONS.length)].id;
    const randomColor = AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
    const randomCity = CITIES[Math.floor(Math.random() * CITIES.length)].id;

    onChangeProfile({
      username: randomName,
      avatarSeed: randomIcon,
      avatarBg: randomColor,
      cityId: randomCity,
    });
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChangeProfile({
      ...profile,
      username: e.target.value.trim().substring(0, 18),
    });
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChangeProfile({
      ...profile,
      cityId: e.target.value,
    });
  };

  const selectIcon = (iconId: string) => {
    onChangeProfile({
      ...profile,
      avatarSeed: iconId,
    });
  };

  const selectColor = (colorHex: string) => {
    onChangeProfile({
      ...profile,
      avatarBg: colorHex,
    });
  };

  // Extract selected avatar component dynamically
  const SelectedIconComp = () => {
    const iconObj = AVATAR_ICONS.find((i) => i.id === profile.avatarSeed) || AVATAR_ICONS[0];
    const Icon = iconObj.icon;
    return <Icon size={24} className="text-black" />;
  };

  return (
    <div className="bg-neutral-900 border-2 border-neutral-800 rounded-xl p-4 shadow-lg text-white select-none relative">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-neutral-800">
        <h3 className="text-xs font-bold font-mono tracking-widest text-amber-500 flex items-center gap-1.5 uppercase">
          <User size={14} /> ID Kolektor Lokal
        </h3>
        <button
          onClick={generateRandomProfile}
          className="text-[10px] font-mono bg-neutral-800 hover:bg-amber-600 transition-colors px-2 py-1 rounded text-neutral-300 hover:text-black flex items-center gap-1 border border-neutral-700"
        >
          <Dice5 size={12} /> Acak
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        {/* Current Avatar Circle */}
        <div className="flex flex-col items-center gap-1">
          <div
            style={{ backgroundColor: profile.avatarBg, boxShadow: `0 0 10px ${profile.avatarBg}55` }}
            className="w-16 h-16 rounded-full flex items-center justify-center border-2 border-black/80 shadow-md transition-all duration-300"
          >
            <SelectedIconComp />
          </div>
          <span className="text-[9px] font-mono text-neutral-400 mt-1 uppercase">Sinyal Aktif</span>
        </div>

        {/* Form Controls */}
        <div className="flex-1 w-full space-y-3">
          {/* Pick Nickname */}
          <div>
            <label className="block text-[9px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
              Nama Kolektor (ID)
            </label>
            <input
              type="text"
              value={profile.username}
              onChange={handleNameChange}
              placeholder="Masukkan ID..."
              className="w-full bg-neutral-950 border border-neutral-800 rounded px-2.5 py-1 text-xs font-mono focus:outline-none focus:border-amber-500 text-amber-400"
            />
          </div>

          {/* Hometown Freq Node */}
          <div>
            <label className="block text-[9px] font-mono text-neutral-400 uppercase tracking-wider mb-1">
              Gelombang Frekuensi Kota
            </label>
            <select
              value={profile.cityId}
              onChange={handleCityChange}
              className="w-full bg-neutral-950 border border-neutral-800 rounded px-2 py-1 text-xs font-mono focus:outline-none focus:border-amber-500 text-neutral-300 cursor-pointer"
            >
              {CITIES.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name} ({city.frequency})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Symbol & Color Selectors */}
      <div className="mt-4 pt-3 border-t border-neutral-800/60 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {/* Icons Picker */}
        <div>
          <span className="block text-[8px] font-mono text-neutral-500 uppercase tracking-widest mb-1.5">
            1. lambang kaset
          </span>
          <div className="flex flex-wrap gap-1">
            {AVATAR_ICONS.map((i) => {
              const Icon = i.icon;
              const isSelected = profile.avatarSeed === i.id;
              return (
                <button
                  key={i.id}
                  onClick={() => selectIcon(i.id)}
                  className={`p-1.5 rounded transition-colors ${
                    isSelected ? "bg-amber-500 text-black" : "bg-neutral-950 hover:bg-neutral-800 text-neutral-400"
                  }`}
                  title={i.label}
                >
                  <Icon size={12} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Color Palette Picker */}
        <div>
          <span className="block text-[8px] font-mono text-neutral-500 uppercase tracking-widest mb-1.5">
            2. VIBE WARNA NEON
          </span>
          <div className="flex flex-wrap gap-1.5">
            {AVATAR_COLORS.map((c) => {
              const isSelected = profile.avatarBg === c;
              return (
                <button
                  key={c}
                  onClick={() => selectColor(c)}
                  style={{ backgroundColor: c }}
                  className={`w-4 h-4 rounded-full border transition-transform ${
                    isSelected ? "border-white scale-125" : "border-black/60 shadow-inner hover:scale-110"
                  }`}
                  title={c}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
