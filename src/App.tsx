import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AnimeGrid from "./components/AnimeGrid";
import Footer from "./components/Footer";
import AnimeDetail from "./pages/AnimeDetail";
import AdminPanel from "./pages/AdminPanel";

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AnimeGrid />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0a0a0a] font-sans selection:bg-purple-500 selection:text-white">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/anime/:id" element={<AnimeDetail />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </div>
    </Router>
  );
}
