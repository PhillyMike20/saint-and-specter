import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ContactPage } from "./pages/ContactPage";
import { EssayPage } from "./pages/EssayPage";
import { FilmDetailPage } from "./pages/FilmDetailPage";
import { FilmsPage } from "./pages/FilmsPage";
import { GalleryPage } from "./pages/GalleryPage";
import { HomePage } from "./pages/HomePage";
import { MarginaliaPage } from "./pages/MarginaliaPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { OldMastersPage } from "./pages/OldMastersPage";
import { OriginalWorldsPage } from "./pages/OriginalWorldsPage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { SeriesPage } from "./pages/SeriesPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="films" element={<FilmsPage />} />
          <Route
            path="films/2131133743381516782"
            element={<Navigate to="/films/2136552008333099431" replace />}
          />
          <Route path="films/:id" element={<FilmDetailPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="worlds" element={<OriginalWorldsPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="old-masters-ai" element={<OldMastersPage />} />
          <Route path="series" element={<SeriesPage />} />
          <Route path="exhibitions" element={<Navigate to="/series" replace />} />
          <Route path="exhibitions/:slug" element={<Navigate to="/series" replace />} />
          <Route path="marginalia" element={<MarginaliaPage />} />
          <Route path="marginalia/:slug" element={<EssayPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="archive" element={<Navigate to="/" replace />} />
          <Route path="about" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
