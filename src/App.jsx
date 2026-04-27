import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import CategoryPage from "./pages/CategoryPage";
import CricketPage from "./pages/CricketPage";
import FooterPage from "./pages/FooterPage";
import HomePage from "./pages/HomePage";
import MatchPage from "./pages/MatchPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/cricket" element={<CricketPage />} />
        <Route path="/category/:slug" element={<CategoryPage />} />
        <Route path="/info/:slug" element={<FooterPage />} />
        <Route path="/match/:slug" element={<MatchPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
