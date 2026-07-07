export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  coverUrl?: string;
  duration: number; // in seconds
  genre: string;
  year: string;
  color: string; // Theme color for cassette styling
}

export interface ChatMessage {
  id: string;
  username: string;
  avatarSeed: string;
  avatarBg: string;
  text: string;
  timestamp: string; // ISO string
  cityId: string;
  track?: {
    id: string;
    title: string;
    artist: string;
  };
}

export interface MixtapeDrop {
  id: string;
  title: string;
  creator: string;
  avatarSeed: string;
  avatarBg: string;
  cityId: string;
  trackIds: string[];
  createdAt: string; // ISO string
  likes: number;
}

export interface City {
  id: string;
  name: string;
  frequency: string;
  description: string;
  popularGenre: string;
}

export interface UserProfile {
  username: string;
  avatarSeed: string;
  avatarBg: string;
  cityId: string;
}
