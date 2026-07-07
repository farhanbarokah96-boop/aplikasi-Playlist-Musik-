import { Track, City, ChatMessage, MixtapeDrop } from "../types";

export const CITIES: City[] = [
  {
    id: "jakarta",
    name: "Jakarta Capital",
    frequency: "88.5 Retro-FM",
    description: "Vibes Jalan Sudirman malam hari, City Pop, & Megapolis Neon Hustle.",
    popularGenre: "City Pop / Synthwave"
  },
  {
    id: "bandung",
    name: "Bandung Dago",
    frequency: "92.1 Dago-Waves",
    description: "Udara dingin bukit Dago, New Wave Melankolis, & Indie Cassette Swap.",
    popularGenre: "New Wave / Indie"
  },
  {
    id: "jogja",
    name: "Yogyakarta",
    frequency: "101.2 Angkringan-Chill",
    description: "Nongkrong santai di Malioboro, Lofi Gamelan, & rintik hujan nostalgia.",
    popularGenre: "Lofi / Ambient"
  },
  {
    id: "surabaya",
    name: "Surabaya Perak",
    frequency: "104.5 Perak-Disco",
    description: "Pelabuhan vintage, Disco Funk 80an yang panas, & distorsi kaset kusut.",
    popularGenre: "Retro Disco / Funk"
  },
  {
    id: "medan",
    name: "Medan Kesawan",
    frequency: "99.1 Merdeka-Groove",
    description: "Gedung kolonial Kesawan, City Blues, & kaset kolektor piringan hitam.",
    popularGenre: "Synth Funk / Blues"
  }
];

export const TRACKS: Track[] = [
  {
    id: "track-1",
    title: "Lembayung Jakarta (City Waves)",
    artist: "Retro DJ Farhan",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: 372,
    genre: "City Pop",
    year: "1986",
    color: "#ff007f" // Neon pink
  },
  {
    id: "track-2",
    title: "Dansa Bandung (Dago Drive)",
    artist: "Sirkuit Elektronika",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: 425,
    genre: "Synthwave",
    year: "1989",
    color: "#39ff14" // Neon green
  },
  {
    id: "track-3",
    title: "Malioboro Midnight (Lofi-Gamelan)",
    artist: "Andi Yogya Session",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    duration: 302,
    genre: "Lofi Beat",
    year: "1993",
    color: "#00ffff" // Neon cyan
  },
  {
    id: "track-4",
    title: "Tanjung Perak Disco (Surabaya Hot)",
    artist: "Duo Saklar",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    duration: 318,
    genre: "Retro Disco",
    year: "1985",
    color: "#ffff00" // Neon yellow
  },
  {
    id: "track-5",
    title: "Gili Sunset (Island Waves)",
    artist: "Wayan Beatmaker",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
    duration: 302,
    genre: "Ambient Lofi",
    year: "1991",
    color: "#ffaa00" // Orange-gold
  },
  {
    id: "track-6",
    title: "Khatulistiwa Groove",
    artist: "Riza Borneo",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
    duration: 313,
    genre: "New Wave Funk",
    year: "1987",
    color: "#b026ff" // Electric purple
  }
];

export const INITIAL_MESSAGES: ChatMessage[] = [
  // Jakarta
  {
    id: "msg-j-1",
    username: "Adit_Retro80",
    avatarSeed: "user-1",
    avatarBg: "#ff007f",
    text: "Ada yang punya kaset kompilasi City Pop Chrisye yang rilisan 1984? Lagi nyari buat kolektor.",
    timestamp: "2026-05-29T06:45:00Z",
    cityId: "jakarta"
  },
  {
    id: "msg-j-2",
    username: "NiaVaporwave",
    avatarSeed: "user-2",
    avatarBg: "#00ffff",
    text: "Lembayung Jakarta diputer pas naik mobil malem-malem lewat Blok M emang paling bener vibesnya! ✨",
    timestamp: "2026-05-29T06:50:00Z",
    cityId: "jakarta",
    track: {
      id: "track-1",
      title: "Lembayung Jakarta (City Waves)",
      artist: "Retro DJ Farhan"
    }
  },
  {
    id: "msg-j-3",
    username: "Bang_Budi",
    avatarSeed: "user-3",
    avatarBg: "#39ff14",
    text: "Salam kenal dari Senayan! Kaset deck tape jadul merk Polytron di rumah baru benerin head-nya, langsung nyetel frekuensi ini.",
    timestamp: "2026-05-29T07:02:00Z",
    cityId: "jakarta"
  },

  // Bandung
  {
    id: "msg-b-1",
    username: "IndieKid90",
    avatarSeed: "user-4",
    avatarBg: "#b026ff",
    text: "Rencana besok sore mau hunting kaset di pasar loak Astana Anyar, siapa tau nemu kaset-kaset lawas Pure Saturday.",
    timestamp: "2026-05-29T06:30:00Z",
    cityId: "bandung"
  },
  {
    id: "msg-b-2",
    username: "Digo_Dago",
    avatarSeed: "user-5",
    avatarBg: "#ffaa00",
    text: "Lagu Dansa Bandung ini asik banget dimandiin rintik hujan Dago. Dingin-dingin dapet kehangatan analog synthesizer.",
    timestamp: "2026-05-29T06:58:00Z",
    cityId: "bandung",
    track: {
      id: "track-2",
      title: "Dansa Bandung (Dago Drive)",
      artist: "Sirkuit Elektronika"
    }
  },

  // Jogja
  {
    id: "msg-jo-1",
    username: "GamelanSynth",
    avatarSeed: "user-6",
    avatarBg: "#ffff00",
    text: "Lofi Gamelan ini perpaduan magis banget. Angin semilir Jogja + kopi joss angkringan + kaset tape mini.",
    timestamp: "2026-05-29T06:40:00Z",
    cityId: "jogja",
    track: {
      id: "track-3",
      title: "Malioboro Midnight (Lofi-Gamelan)",
      artist: "Andi Yogya Session"
    }
  },
  {
    id: "msg-jo-2",
    username: "Kartika_Sari",
    avatarSeed: "user-7",
    avatarBg: "#ff007f",
    text: "Lagi nongkrong di dekat Alun-Alun Kidul nih dengerin frekuensi ini pake headphone walkman tua bapak saya. Enak banget suaranya kresek-kresek hangat.",
    timestamp: "2026-05-29T07:11:00Z",
    cityId: "jogja"
  },

  // Surabaya
  {
    id: "msg-s-1",
    username: "Cak_Suro",
    avatarSeed: "user-8",
    avatarBg: "#39ff14",
    text: "REK! Tanjung Perak Goyang! Lagu Tanjung Perak Disco iki pancen joss nggawe joget pas sore-sore nang pinggir pelabuhan.",
    timestamp: "2026-05-29T06:55:00Z",
    cityId: "surabaya",
    track: {
      id: "track-4",
      title: "Tanjung Perak Disco (Surabaya Hot)",
      artist: "Duo Saklar"
    }
  },
  {
    id: "msg-s-2",
    username: "VinylAddict",
    avatarSeed: "user-9",
    avatarBg: "#00ffff",
    text: "Rencana mau bikin mixtape disco funk Surabaya 80an nih. Ada yang tau lapak kaset bagus di sekitar Jembatan Merah?",
    timestamp: "2026-05-29T07:05:00Z",
    cityId: "surabaya"
  },

  // Medan
  {
    id: "msg-m-1",
    username: "HorasGroove",
    avatarSeed: "user-10",
    avatarBg: "#ffaa00",
    text: "Medan menyapa! Khatulistiwa Groove emang pas diputer sambil minum kopi Sidikalang di kedai Kesawan tempo dulu.",
    timestamp: "2026-05-29T06:50:00Z",
    cityId: "medan",
    track: {
      id: "track-6",
      title: "Khatulistiwa Groove",
      artist: "Riza Borneo"
    }
  }
];

export const INITIAL_MIXTAPES: MixtapeDrop[] = [
  {
    id: "mix-1",
    title: "Malam Kota Jakarta 80's",
    creator: "Adit_Retro80",
    avatarSeed: "user-1",
    avatarBg: "#ff007f",
    cityId: "jakarta",
    trackIds: ["track-1", "track-2", "track-6"],
    createdAt: "2026-05-29T04:20:00Z",
    likes: 12
  },
  {
    id: "mix-2",
    title: "Sendu Bukit Dago",
    creator: "IndieKid90",
    avatarSeed: "user-4",
    avatarBg: "#b026ff",
    cityId: "bandung",
    trackIds: ["track-2", "track-5", "track-3"],
    createdAt: "2026-05-29T05:10:00Z",
    likes: 8
  },
  {
    id: "mix-3",
    title: "Angkringan Gamelan Lo-Fi",
    creator: "GamelanSynth",
    avatarSeed: "user-6",
    avatarBg: "#ffff00",
    cityId: "jogja",
    trackIds: ["track-3", "track-5"],
    createdAt: "2026-05-29T05:35:00Z",
    likes: 15
  }
];
