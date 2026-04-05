import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads directory exists
const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Configure multer for file storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// In-memory storage for anime data (in a real app, use a database)
let animelar: any[] = [];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use("/uploads", express.static("uploads"));

  // API yo'nalishlari
  app.get("/api/health", (req, res) => {
    console.log("GET /api/health so'rovi keldi");
    res.json({ status: "ok", message: "Tv_Tokio.uz serveri muvaffaqiyatli ishlamoqda" });
  });

  app.get("/api/test", (req, res) => {
    res.json({ success: true, message: "Server ishlamoqda!" });
  });

  // Admin login endpoint
  app.post("/api/admin/login", (req, res) => {
    const { username, email, password } = req.body;
    if (username === "Aqua" && email === "sharipovbobur400@gmail.com" && password === "Ai") {
      res.json({ success: true, token: "admin-token-123" });
    } else {
      res.status(401).json({ success: false, message: "Login yoki parol xato" });
    }
  });

  // Anime yuklash endpoint
  app.post("/api/admin/upload", upload.fields([{ name: "image", maxCount: 1 }, { name: "video", maxCount: 1 }]), (req: any, res) => {
    const { title, episodes, rating, description, genres } = req.body;
    const files = req.files;

    if (!files || !files.image || !files.video) {
      return res.status(400).json({ success: false, message: "Rasm va video yuklanishi shart" });
    }

    const newAnime = {
      id: uuidv4(),
      title,
      originalTitle: title, // Simplified
      description,
      image: `/uploads/${files.image[0].filename}`,
      banner: `/uploads/${files.image[0].filename}`, // Using same image for banner for simplicity
      videoUrl: `/uploads/${files.video[0].filename}`,
      rating: parseFloat(rating),
      year: new Date().getFullYear(),
      genres: JSON.parse(genres || "[]"),
      episodes: parseInt(episodes),
      status: "Davom etmoqda",
    };

    animelar.push(newAnime);
    res.json({ success: true, anime: newAnime });
  });

  // Animelar ro'yxatini olish
  app.get("/api/animelar", (req, res) => {
    console.log("GET /api/animelar so'rovi keldi");
    res.json(animelar);
  });

  // API 404 handler (Vite middleware'dan oldin)
  app.all("/api/*", (req, res) => {
    res.status(404).json({ success: false, message: "API yo'li topilmadi" });
  });

  // Vite middleware (faqat development rejimida)
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production rejimida statik fayllarni xizmat qilish
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server http://localhost:${PORT} da ishga tushdi`);
  });
}

startServer();
