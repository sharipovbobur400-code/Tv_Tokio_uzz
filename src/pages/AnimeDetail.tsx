import { useParams, Link } from "react-router-dom";
import { animeData } from "../data/anime";
import { Play, Star, Calendar, Clock, ChevronLeft, Share2, Bookmark } from "lucide-react";
import { motion } from "motion/react";
import Comments from "../components/Comments";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AnimeDetail() {
  const { id } = useParams();
  const anime = animeData.find(a => a.id === id);

  if (!anime) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-white">
        <h2 className="text-3xl font-bold mb-4">Anime topilmadi</h2>
        <Link to="/" className="text-purple-500 hover:underline">Bosh sahifaga qaytish</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      
      {/* Hero Banner */}
      <div className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden">
        <img 
          src={anime.banner} 
          alt={anime.title}
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-8">
          <div className="container mx-auto px-4">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors">
              <ChevronLeft className="w-4 h-4" />
              Orqaga qaytish
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-32 relative z-10 pb-20">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-64 flex-shrink-0 mx-auto md:mx-0"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img 
                src={anime.image} 
                alt={anime.title}
                className="w-full aspect-[2/3] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="mt-6 space-y-3">
              <button className="w-full flex items-center justify-center gap-2 bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-xl font-bold transition-all">
                <Play className="w-5 h-5 fill-current" />
                Tomosha qilish
              </button>
              <div className="flex gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white py-3 rounded-xl font-bold transition-all border border-white/5">
                  <Bookmark className="w-4 h-4" />
                  Saqlash
                </button>
                <button className="flex items-center justify-center bg-white/5 hover:bg-white/10 text-white w-12 h-12 rounded-xl font-bold transition-all border border-white/5">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Info */}
          <div className="flex-grow">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <div className="flex items-center gap-1 text-yellow-400">
                <Star className="w-5 h-5 fill-current" />
                <span className="text-xl font-bold">{anime.rating}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Calendar className="w-4 h-4" />
                <span>{anime.year} yil</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Clock className="w-4 h-4" />
                <span>{anime.episodes} qism</span>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${anime.status === "Davom etmoqda" ? "bg-green-500/20 text-green-500" : "bg-blue-500/20 text-blue-500"}`}>
                {anime.status}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-black text-white mb-2 leading-tight">
              {anime.title}
            </h1>
            <p className="text-gray-500 text-lg mb-6 italic">{anime.originalTitle}</p>

            <div className="flex flex-wrap gap-2 mb-8">
              {anime.genres.map(genre => (
                <span key={genre} className="bg-white/5 text-gray-300 px-4 py-1.5 rounded-full text-sm font-medium border border-white/5">
                  {genre}
                </span>
              ))}
            </div>

            <div className="mb-12">
              <h2 className="text-xl font-bold text-white mb-4">Tavsif</h2>
              <p className="text-gray-400 leading-relaxed text-lg">
                {anime.description}
              </p>
            </div>

            {/* Video Player if available */}
            {anime.videoUrl && (
              <div className="mb-12">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Play className="w-5 h-5 text-purple-500" />
                  Videoni tomosha qilish
                </h2>
                <div className="aspect-video w-full bg-black rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                  <video 
                    src={anime.videoUrl} 
                    controls 
                    className="w-full h-full"
                    poster={anime.banner}
                  />
                </div>
              </div>
            )}

            {/* Comments Section */}
            <Comments animeId={anime.id} />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
