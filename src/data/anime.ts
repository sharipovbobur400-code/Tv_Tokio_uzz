export interface Anime {
  id: string;
  title: string;
  originalTitle: string;
  description: string;
  image: string;
  banner: string;
  rating: number;
  year: number;
  genres: string[];
  episodes: number;
  status: "Davom etmoqda" | "Tugallangan";
  videoUrl?: string;
}

export const animeData: Anime[] = [];
