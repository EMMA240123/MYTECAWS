import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export function Navbar({ onOpenCart }) {
  const { cartCount } = useCart();
  const navigate = useNavigate();

  // Leemos la info del usuario desde el localStorage
  const rol = localStorage.getItem('rol');
  const nombre = localStorage.getItem('nombre');

  const handleLogout = () => {
    localStorage.clear(); // Borramos token, rol y nombre
    navigate('/login');
    window.location.reload(); // Refrescamos para limpiar el estado
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">MYTEC</Link>
      
      <div className="nav-links">
        <Link to="/">Tienda</Link>

        {/* Solo el Admin ve el Dashboard */}
        {rol === 'admin' && (
          <Link to="/admin" className="admin-link">Dashboard</Link>
        )}
        
        {/* Lógica de Login / Logout */}
        {!rol ? (
          <Link to="/login" className="login-link">Entrar</Link>
        ) : (
          <div className="user-menu">
            <span className="user-name">👤 {nombre}</span>
            <button className="logout-btn" onClick={handleLogout}>Salir</button>
          </div>
        )}
        
        {/* BOTÓN DEL CARRITO */}
        <button className="nav-cart-btn" onClick={onOpenCart}>
          <span className="cart-icon">🛒</span>
          {cartCount > 0 && (
            <span className="cart-badge-neon animate-pop">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}