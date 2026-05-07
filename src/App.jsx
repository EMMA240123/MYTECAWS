import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { Admin } from './pages/Admin';
import { Login } from './pages/Login';
import { Registro } from './pages/Registro'; // Asegúrate de crear este archivo
import { Navbar } from './components/Navbar';
import { CartSidebar } from './components/CartSidebar';

// --- COMPONENTE DE RUTA PROTEGIDA ---
// Esto sirve para que si alguien escribe /admin y no es el jefe, lo mande al login
const RutaProtegida = ({ children }) => {
    const rol = localStorage.getItem('rol');
    return rol === 'admin' ? children : <Navigate to="/login" />;
};

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <Navbar onOpenCart={() => setIsCartOpen(true)} />

      <Routes>
        {/* Rutas Públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        {/* Ruta Protegida: Solo el Admin puede entrar aquí */}
        <Route 
          path="/admin" 
          element={
            <RutaProtegida>
              <Admin />
            </RutaProtegida>
          } 
        />
      </Routes>

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
    </>
  );
}

export default App;