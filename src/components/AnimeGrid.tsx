import { useState, useEffect } from "react";
import { animeData as mockData } from "../data/anime";
import AnimeCard from "./AnimeCard";
import { ChevronRight, Loader2 } from "lucide-react";

export default function AnimeGrid() {
  const [animelar, setAnimelar] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnimelar = async () => {
      try {
        const res = await fetch("/api/animelar");
        if (!res.ok) {
          throw new Error(`Server xatosi: ${res.status}`);
        }
        const contentType = res.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
          const text = await res.text();
          console.error("Serverdan kutilmagan javob keldi (JSON emas):", text.substring(0, 100));
          throw new Error("Serverdan JSON formatida javob kelmadi");
        }
        const data = await res.json();
        setAnimelar(data);
      } catch (err) {
        console.error("Animelarni yuklashda xato:", err);
        setAnimelar([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAnimelar();
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-purple-500 animate-spin" />
      </div>
    );
  }

  if (animelar.length === 0) {
    return (
      <section className="py-20 bg-[#0a0a0a] text-center">
        <div className="container mx-auto px-4">
          <div className="bg-[#1a1a1a] p-12 rounded-2xl border border-white/5">
            <h2 className="text-2xl font-bold text-white mb-2">Hozircha animelar yo'q</h2>
            <p className="text-gray-400">Tez orada yangi animelar qo'shiladi. Bizni kuzatib boring!</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Ommabop Animelar</h2>
            <p className="text-gray-400 text-sm">Eng ko'p ko'rilayotgan animelar to'plami</p>
          </div>
          <button className="flex items-center gap-1 text-purple-500 hover:text-purple-400 text-sm font-bold transition-colors">
            Hammasini ko'rish
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {animelar.map((anime, index) => (
            <AnimeCard key={anime.id} anime={anime} index={index} />
          ))}
        </div>

        <div className="mt-20 flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Yangi Qo'shilganlar</h2>
            <p className="text-gray-400 text-sm">Oxirgi 24 soat ichida qo'shilgan qismlar</p>
          </div>
          <button className="flex items-center gap-1 text-purple-500 hover:text-purple-400 text-sm font-bold transition-colors">
            Hammasini ko'rish
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {[...animelar].reverse().map((anime, index) => (
            <AnimeCard key={`recent-${anime.id}`} anime={anime} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
