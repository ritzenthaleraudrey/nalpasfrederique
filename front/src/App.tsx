import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import HomePage from "./pages/Home";
import GalleryPage from "./pages/Gallery";
import VideosPage from "./pages/Videos";
import AgendaPage from "./pages/Agenda";
import BioPage from "./pages/Bio";
import ContactPage from "./pages/Contact";
import PressePage from "./pages/Presse";
import Radio from "./pages/Radio";
import Liens from "./pages/Liens.tsx";

export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/galerie" element={<GalleryPage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/agenda" element={<AgendaPage />} />
          <Route path="/bio" element={<BioPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/presse" element={<PressePage />} />
          <Route path="/radio" element={<Radio />} />
          <Route path="liens" element={<Liens />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
