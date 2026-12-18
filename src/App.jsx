import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Sorting from "./pages/sorting.jsx";
import Searching from "./pages/searching.jsx";
import Trees from "./pages/trees.jsx";
import Graphs from "./pages/graphs.jsx";
import AlgorithmPage from "./pages/AlgorithmPage.jsx";

function App() {
  return (
    <BrowserRouter basename="/Algovision">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sorting" element={<Sorting />} />
        <Route path="/searching" element={<Searching />} />
        <Route path="/trees" element={<Trees />} />
        <Route path="/graphs" element={<Graphs />} />
        <Route path="/algorithm/:slug" element={<AlgorithmPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;