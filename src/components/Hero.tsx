import { Play, Info, Star, Calendar } from "lucide-react";
import { motion } from "motion/react";
import { animeData } from "../data/anime";
import { Link } from "react-router-dom";

export default function Hero() {
  const featured = animeData.length > 0 ? animeData[0] : null;

  if (!featured) {
    return (
      <section className="relative h-[60vh] w-full overflow-hidden bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Xush kelibsiz!</h2>
          <p className="text-gray-400">Hozircha tavsiya etilgan animelar mavjud emas.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={featured.banner} 
          alt={featured.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-4 h-full flex flex-col justify-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-purple-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              Tavsiya etiladi
            </span>
            <div className="flex items-center gap-1 text-yellow-400">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-bold">{featured.rating}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-300 text-sm">
              <Calendar className="w-4 h-4" />
              <span>{featured.year}</span>
            </div>
          </div>

          <h2 className="text-5xl md:text-7xl font-black text-white mb-4 leading-tight">
            {featured.title}
          </h2>
          <p className="text-gray-300 text-lg mb-8 line-clamp-3 md:line-clamp-none max-w-xl">
            {featured.description}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to={`/anime/${featured.id}`} className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white px-8 py-3 rounded-lg font-bold transition-all transform hover:scale-105">
              <Play className="w-5 h-5 fill-current" />
              Hozir ko'rish
            </Link>
            <Link to={`/anime/${featured.id}`} className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-3 rounded-lg font-bold transition-all border border-white/10">
              <Info className="w-5 h-5" />
              Batafsil
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
