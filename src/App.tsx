import { BrowserRouter, Routes, Route } from "react-router-dom";
import Inicio from "./components/Inicio";
import Jogo from "./components/Jogo";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/jogo" element={<Jogo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
