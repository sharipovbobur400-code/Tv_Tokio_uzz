import { Facebook, Instagram, Twitter, Youtube, Play } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] pt-16 pb-8 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-bold text-purple-500 tracking-tighter mb-6">
              TV_TOKIO<span className="text-white">.UZ</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              O'zbekistondagi eng yirik anime platformasi. Biz bilan sevimli animelaringizni yuqori sifatda va o'zbek tilida tomosha qiling.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-purple-500 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-purple-500 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-purple-500 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-purple-500 transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Platforma</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Biz haqimizda</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Vakansiyalar</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Hamkorlik</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Reklama</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Yordam</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Qo'llab-quvvatlash</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Maxfiylik siyosati</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Foydalanish shartlari</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Ilovani yuklang</h3>
            <p className="text-gray-400 text-sm mb-6">Ilovamizni yuklab oling va istalgan joyda tomosha qiling.</p>
            <div className="space-y-3">
              <button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg py-2 px-4 flex items-center gap-3 transition-all">
                <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center">
                  <Play className="w-4 h-4 text-white fill-current" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-gray-400 uppercase leading-none">Download on the</p>
                  <p className="text-sm font-bold text-white">App Store</p>
                </div>
              </button>
              <button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg py-2 px-4 flex items-center gap-3 transition-all">
                <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center">
                  <Play className="w-4 h-4 text-white fill-current" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-gray-400 uppercase leading-none">Get it on</p>
                  <p className="text-sm font-bold text-white">Google Play</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 TV_TOKIO.UZ. Barcha huquqlar himoyalangan.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Kuki sozlamalari</a>
            <a href="#" className="hover:text-white transition-colors">Huquqiy ma'lumotlar</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
