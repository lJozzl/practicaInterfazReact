import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Navbar } from "../components/elements/navbar";
import { Vista1 } from "../components/views/vista1"
import Galeria from "../components/views/galeria"
import Monitoreo from "../components/views/monitoreo"

function App() {
  const sec = ["Inicio", "Galeria", "Monitoreo", "Musicas"];

  return (
    <BrowserRouter>
      <Navbar secciones={sec} />
      <Routes>
        <Route path="/Inicio" element={<Vista1/>}></Route>
        <Route path="/Galeria" element={<Galeria/>}></Route>
        <Route path="/Monitoreo" element={<Monitoreo/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
