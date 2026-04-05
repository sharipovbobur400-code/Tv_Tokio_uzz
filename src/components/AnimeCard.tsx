import { Star, Play } from "lucide-react";
import { motion } from "motion/react";
import { Anime } from "../data/anime";
import { Link } from "react-router-dom";

interface AnimeCardProps {
  anime: Anime;
  index: number;
  key?: string | number;
}

export default function AnimeCard({ anime, index }: AnimeCardProps) {
  return (
    <Link to={`/anime/${anime.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="group relative bg-[#1a1a1a] rounded-xl overflow-hidden cursor-pointer h-full"
      >
        <div className="aspect-[2/3] relative overflow-hidden">
          <img 
            src={anime.image} 
            alt={anime.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="bg-purple-500 p-4 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-100">
              <Play className="w-6 h-6 text-white fill-current" />
            </div>
          </div>
          <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span className="text-xs font-bold text-white">{anime.rating}</span>
          </div>
          <div className="absolute bottom-2 left-2 flex gap-1">
            {anime.genres.slice(0, 2).map(genre => (
              <span key={genre} className="bg-purple-500/80 text-[8px] text-white px-1.5 py-0.5 rounded uppercase font-bold">
                {genre}
              </span>
            ))}
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-white font-bold text-sm mb-1 line-clamp-1 group-hover:text-purple-500 transition-colors">
            {anime.title}
          </h3>
          <div className="flex items-center justify-between text-[10px] text-gray-400">
            <span>{anime.year} • {anime.episodes} qism</span>
            <span className={anime.status === "Davom etmoqda" ? "text-green-500" : "text-blue-500"}>
              {anime.status}
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
