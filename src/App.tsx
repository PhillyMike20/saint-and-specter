import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ArchivePage } from "./pages/ArchivePage";
import { EssayPage } from "./pages/EssayPage";
import { ExhibitionDetailPage } from "./pages/ExhibitionDetailPage";
import { ExhibitionsPage } from "./pages/ExhibitionsPage";
import { FilmDetailPage } from "./pages/FilmDetailPage";
import { FilmsPage } from "./pages/FilmsPage";
import { HomePage } from "./pages/HomePage";
import { MarginaliaPage } from "./pages/MarginaliaPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { OldMastersPage } from "./pages/OldMastersPage";
import { PortfolioPage } from "./pages/PortfolioPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="films" element={<FilmsPage />} />
          <Route path="films/:id" element={<FilmDetailPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="old-masters-ai" element={<OldMastersPage />} />
          <Route path="exhibitions" element={<ExhibitionsPage />} />
          <Route path="exhibitions/:slug" element={<ExhibitionDetailPage />} />
          <Route path="marginalia" element={<MarginaliaPage />} />
          <Route path="marginalia/:slug" element={<EssayPage />} />
          <Route path="archive" element={<ArchivePage />} />
          <Route path="about" element={<Navigate to="/archive" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
