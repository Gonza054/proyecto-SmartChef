import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Registro from './pages/Registro';
import Home from './pages/Home'; // 1. Importa la nueva página Home
import './index.css';

function App() {
  const googleClientId = "TU_ID_DE_CLIENTE_DE_GOOGLE.apps.googleusercontent.com";

  return (
      <BrowserRouter>
        <Routes>
          {/* La página para visitantes */}
          <Route path="/" element={<LandingPage />} />
          
          {/* La página de Registro */}
          <Route path="/registro" element={<Registro />} />

          {/* 2. Añade la nueva ruta para usuarios que inician sesión */}
          <Route path="/inicio" element={<Home />} />

        </Routes>
      </BrowserRouter>
  );
}

export default App;