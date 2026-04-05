import { useState, useEffect, FormEvent } from "react";
import { Upload, X, CheckCircle, AlertCircle, Loader2, Play, Image as ImageIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AdminPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  // Upload form state
  const [formData, setFormData] = useState({
    title: "",
    episodes: "",
    rating: "8.5",
    description: "",
    genres: "Sarguzasht, Jangari",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("admin-token");
    if (token === "admin-token-123") {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });
      const data = await res.json();

      if (data.success) {
        localStorage.setItem("admin-token", data.token);
        setIsLoggedIn(true);
      } else {
        setError(data.message || "Login yoki parol xato");
      }
    } catch (err) {
      setError("Server bilan aloqa uzildi");
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: FormEvent) => {
    e.preventDefault();
    if (!imageFile || !videoFile) {
      setError("Rasm va video tanlanishi shart");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    const uploadData = new FormData();
    uploadData.append("title", formData.title);
    uploadData.append("episodes", formData.episodes);
    uploadData.append("rating", formData.rating);
    uploadData.append("description", formData.description);
    uploadData.append("genres", JSON.stringify(formData.genres.split(",").map(g => g.trim())));
    uploadData.append("image", imageFile);
    uploadData.append("video", videoFile);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: uploadData,
      });
      const data = await res.json();

      if (data.success) {
        setSuccess(true);
        setFormData({ title: "", episodes: "", rating: "8.5", description: "", genres: "Sarguzasht, Jangari" });
        setImageFile(null);
        setVideoFile(null);
      } else {
        setError(data.message || "Yuklashda xatolik yuz berdi");
      }
    } catch (err) {
      setError("Server bilan aloqa uzildi");
    } finally {
      setLoading(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#141414] rounded-2xl p-8 border border-white/5 shadow-2xl">
          <h1 className="text-3xl font-black text-purple-500 mb-8 text-center tracking-tighter">
            ADMIN <span className="text-white">LOGIN</span>
          </h1>
          
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl mb-6 flex items-center gap-3 text-sm">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase mb-2 ml-1">Username</label>
              <input 
                type="text" 
                required
                value={loginData.username}
                onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl p-4 text-white focus:border-purple-500 focus:ring-0 transition-all"
                placeholder="xxxx"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase mb-2 ml-1">Email</label>
              <input 
                type="email" 
                required
                value={loginData.email}
                onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl p-4 text-white focus:border-purple-500 focus:ring-0 transition-all"
                placeholder="xxxx@gmail.com"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold uppercase mb-2 ml-1">Password</label>
              <input 
                type="password" 
                required
                value={loginData.password}
                onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl p-4 text-white focus:border-purple-500 focus:ring-0 transition-all"
                placeholder="xx"
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Kirish"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <div className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-black text-white mb-2 tracking-tighter">ADMIN PANEL</h1>
              <p className="text-gray-400">Yangi anime va qismlarni yuklash</p>
            </div>
            <button 
              onClick={() => { localStorage.removeItem("admin-token"); setIsLoggedIn(false); }}
              className="bg-white/5 hover:bg-white/10 text-white px-6 py-2 rounded-xl text-sm font-bold transition-all border border-white/5"
            >
              Chiqish
            </button>
          </div>

          {success && (
            <div className="bg-green-500/10 border border-green-500/20 text-green-500 p-6 rounded-2xl mb-8 flex items-center gap-4">
              <CheckCircle className="w-8 h-8 flex-shrink-0" />
              <div>
                <h3 className="font-bold">Muvaffaqiyatli!</h3>
                <p className="text-sm opacity-80">Anime saytga muvaffaqiyatli qo'shildi.</p>
              </div>
              <button onClick={() => setSuccess(false)} className="ml-auto text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-6 rounded-2xl mb-8 flex items-center gap-4">
              <AlertCircle className="w-8 h-8 flex-shrink-0" />
              <div>
                <h3 className="font-bold">Xatolik!</h3>
                <p className="text-sm opacity-80">{error}</p>
              </div>
              <button onClick={() => setError("")} className="ml-auto text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          <form onSubmit={handleUpload} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-[#141414] p-6 rounded-2xl border border-white/5">
                <h3 className="text-white font-bold mb-6 flex items-center gap-2">
                  <Play className="w-5 h-5 text-purple-500" />
                  Asosiy ma'lumotlar
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-400 text-xs font-bold uppercase mb-2 ml-1">Anime nomi</label>
                    <input 
                      type="text" 
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl p-4 text-white focus:border-purple-500 focus:ring-0 transition-all"
                      placeholder="Masalan: Naruto"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-400 text-xs font-bold uppercase mb-2 ml-1">Qismlar soni</label>
                      <input 
                        type="number" 
                        required
                        value={formData.episodes}
                        onChange={(e) => setFormData({...formData, episodes: e.target.value})}
                        className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl p-4 text-white focus:border-purple-500 focus:ring-0 transition-all"
                        placeholder="12"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-xs font-bold uppercase mb-2 ml-1">Reyting</label>
                      <input 
                        type="text" 
                        required
                        value={formData.rating}
                        onChange={(e) => setFormData({...formData, rating: e.target.value})}
                        className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl p-4 text-white focus:border-purple-500 focus:ring-0 transition-all"
                        placeholder="8.5"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-400 text-xs font-bold uppercase mb-2 ml-1">Janrlar (vergul bilan)</label>
                    <input 
                      type="text" 
                      required
                      value={formData.genres}
                      onChange={(e) => setFormData({...formData, genres: e.target.value})}
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl p-4 text-white focus:border-purple-500 focus:ring-0 transition-all"
                      placeholder="Jangari, Sarguzasht"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-xs font-bold uppercase mb-2 ml-1">Tavsif</label>
                    <textarea 
                      required
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl p-4 text-white focus:border-purple-500 focus:ring-0 transition-all min-h-[120px] resize-none"
                      placeholder="Anime haqida qisqacha..."
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-[#141414] p-6 rounded-2xl border border-white/5">
                <h3 className="text-white font-bold mb-6 flex items-center gap-2">
                  <Upload className="w-5 h-5 text-purple-500" />
                  Media fayllar
                </h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-gray-400 text-xs font-bold uppercase mb-4 ml-1">Anime rasmi (Poster)</label>
                    <div className="relative group">
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                        className="hidden" 
                        id="image-upload"
                      />
                      <label 
                        htmlFor="image-upload"
                        className="flex flex-col items-center justify-center w-full aspect-video bg-[#0a0a0a] border-2 border-dashed border-white/10 rounded-2xl cursor-pointer group-hover:border-purple-500/50 transition-all overflow-hidden"
                      >
                        {imageFile ? (
                          <div className="relative w-full h-full">
                            <img src={URL.createObjectURL(imageFile)} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <p className="text-white text-sm font-bold">Rasmni o'zgartirish</p>
                            </div>
                          </div>
                        ) : (
                          <>
                            <ImageIcon className="w-10 h-10 text-gray-500 mb-2" />
                            <p className="text-gray-400 text-sm">Rasm yuklash</p>
                          </>
                        )}
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-xs font-bold uppercase mb-4 ml-1">Anime videosi (MP4)</label>
                    <div className="relative group">
                      <input 
                        type="file" 
                        accept="video/mp4"
                        onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                        className="hidden" 
                        id="video-upload"
                      />
                      <label 
                        htmlFor="video-upload"
                        className="flex flex-col items-center justify-center w-full h-32 bg-[#0a0a0a] border-2 border-dashed border-white/10 rounded-2xl cursor-pointer group-hover:border-purple-500/50 transition-all"
                      >
                        {videoFile ? (
                          <div className="flex items-center gap-3 text-purple-500 font-bold">
                            <Play className="w-6 h-6 fill-current" />
                            <span className="text-sm truncate max-w-[200px]">{videoFile.name}</span>
                          </div>
                        ) : (
                          <>
                            <Play className="w-10 h-10 text-gray-500 mb-2" />
                            <p className="text-gray-400 text-sm">Video yuklash (MP4)</p>
                          </>
                        )}
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-6 rounded-2xl transition-all shadow-lg shadow-purple-500/20 flex items-center justify-center gap-3 text-lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    Yuklanmoqda...
                  </>
                ) : (
                  <>
                    <Upload className="w-6 h-6" />
                    Saytga yuklash
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}
