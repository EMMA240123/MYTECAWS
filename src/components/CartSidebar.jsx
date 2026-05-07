import { useState } from 'react'; // Importamos useState
import { useCart } from '../context/CartContext';
import { Checkout } from './Checkout'; // Importamos el componente que crearás
import './CartSidebar.css';

export function CartSidebar({ isOpen, onClose }) {
    const { cart, removeFromCart, updateQuantity, total, clearCart, cartCount } = useCart();
    
    // Estado para alternar entre "Lista de Productos" y "Formulario de Pago"
    const [isCheckingOut, setIsCheckingOut] = useState(false);

    // Función para cerrar y resetear el estado
    const handleClose = () => {
        setIsCheckingOut(false);
        onClose();
    };

    return (
        <div className={`cart-overlay ${isOpen ? 'active' : ''}`} onClick={handleClose}>
            <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
                
                {/* CABECERA DEL CARRITO */}
                <div className="cart-header-pro">
                    <div className="header-title-group">
                        <h2>{isCheckingOut ? 'DATOS DE PAGO' : 'MI SETUP'}</h2>
                        {!isCheckingOut && <div className="item-count-badge">{cartCount} UNIDADES</div>}
                    </div>
                    <button className="btn-close-sidebar" onClick={handleClose}>&times;</button>
                </div>

                {/* CUERPO DEL CARRITO */}
                <div className="cart-content-pro">
                    {cart.length === 0 ? (
                        <div className="cart-empty-state">
                            <div className="empty-icon-container">🛒</div>
                            <h3>Tu arsenal está vacío</h3>
                            <p>Parece que aún no has seleccionado hardware de alto rendimiento.</p>
                            <button className="btn-go-back" onClick={handleClose}>EMPEZAR A COMPRAR</button>
                        </div>
                    ) : isCheckingOut ? (
                        /* Muestra el Checkout si está en modo pago */
                        <Checkout onBack={() => setIsCheckingOut(false)} />
                    ) : (
                        /* Muestra la lista de productos normalmente */
                        <div className="cart-items-list">
                            {cart.map((item) => (
                                <div key={item.id} className="cart-item-card">
                                    <div className="item-image-container">
                                        <img src={item.imagen_url} alt={item.nombre} />
                                    </div>
                                    <div className="item-info-pro">
                                        <h4>{item.nombre}</h4>
                                        <div className="item-controls-row">
                                            <div className="qty-selector-pro">
                                                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                                                <span>{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                                            </div>
                                            <span className="item-subtotal">${(item.precio * item.quantity).toLocaleString()}</span>
                                        </div>
                                        <button className="btn-remove-item" onClick={() => removeFromCart(item.id)}>
                                            Eliminar del pedido
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* PIE DEL CARRITO (Solo se muestra si hay items y NO estamos en checkout) */}
                {cart.length > 0 && !isCheckingOut && (
                    <div className="cart-footer-pro">
                        <div className="summary-details">
                            <div className="summary-line">
                                <span>Subtotal:</span>
                                <span>${total.toLocaleString()}</span>
                            </div>
                            <div className="summary-line">
                                <span>Envío:</span>
                                <span className="text-neon-green">GRATIS</span>
                            </div>
                            <div className="summary-line total-line">
                                <span>TOTAL:</span>
                                <span>${total.toLocaleString()}</span>
                            </div>
                        </div>
                        
                        <div className="footer-actions-pro">
                            <button 
                                className="btn-checkout-glow"
                                onClick={() => setIsCheckingOut(true)}
                            >
                                FINALIZAR COMPRA ⚡
                            </button>
                            <button className="btn-clear-minimal" onClick={clearCart}>
                                Vaciar carrito
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}