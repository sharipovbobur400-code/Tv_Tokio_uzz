import { Search, Menu, User, Bell } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-black/90 backdrop-blur-md py-3" : "bg-gradient-to-b from-black/70 to-transparent py-5"}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/">
            <h1 className="text-2xl font-bold text-purple-500 tracking-tighter">
              TV_TOKIO<span className="text-white">.UZ</span>
            </h1>
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
            <a href="#" className="hover:text-purple-500 transition-colors">Bosh sahifa</a>
            <a href="#" className="hover:text-purple-500 transition-colors">Animelar</a>
            <a href="#" className="hover:text-purple-500 transition-colors">Janrlar</a>
            <a href="#" className="hover:text-purple-500 transition-colors">Yangi qismlar</a>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="hidden sm:flex items-center bg-white/10 rounded-full px-4 py-1.5 border border-white/10 focus-within:border-purple-500/50 transition-all">
            <Search className="w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Anime qidirish..." 
              className="bg-transparent border-none focus:ring-0 text-sm text-white placeholder:text-gray-500 ml-2 w-40 lg:w-64"
            />
          </div>
          <button className="text-gray-300 hover:text-white sm:hidden">
            <Search className="w-6 h-6" />
          </button>
          <button className="text-gray-300 hover:text-white relative">
            <Bell className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 bg-purple-500 text-[10px] font-bold text-white w-4 h-4 rounded-full flex items-center justify-center">3</span>
          </button>
          <div className="bg-purple-500 hover:bg-purple-600 text-white p-2 rounded-full transition-colors group relative cursor-pointer">
            <User className="w-5 h-5" />
            <div className="absolute top-full right-0 mt-2 w-48 bg-[#141414] border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all py-2 z-50">
              <Link to="/admin" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                <Menu className="w-4 h-4" />
                Admin Panel
              </Link>
              <div className="h-px bg-white/5 my-1" />
              <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                <User className="w-4 h-4" />
                Profil
              </button>
            </div>
          </div>
          <button className="md:hidden text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}
