import { BrowserRouter, Routes, Route } from "react-router-dom";
import GeneradorPage from "./Paginas/GeneradorPage";
import AdministrarPage from "./Paginas/AdministrarPage";
import "./app.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GeneradorPage />} />
        <Route path="/administrar" element={<AdministrarPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
