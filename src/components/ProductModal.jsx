import { useCart } from '../context/CartContext'; // 1. Importamos el hook
import './ProductModal.css';

export function ProductModal({ producto, onClose }) {
    const { addToCart } = useCart(); // 2. Extraemos la función global

    // Si por algún error no hay producto, no renderizamos nada
    if (!producto) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content animate-zoom" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>&times;</button>
                
                <div className="modal-grid">
                    <div className="modal-image">
                        <img src={producto.imagen_url} alt={producto.nombre} />
                    </div>
                    
                    <div className="modal-info">
                        <span className="modal-category">{producto.categoria_nombre}</span>
                        <h2>{producto.nombre}</h2>
                        <div className="modal-divider"></div>
                        
                        <p className="modal-description">{producto.descripcion}</p>
                        
                        <div className="modal-footer">
                            <span className="modal-price">
                                ${Number(producto.precio || producto.price).toLocaleString()}
                            </span>
                            
                            {/* 3. Agregamos el evento onClick al botón */}
                            <button 
                                className="btn-add-cart"
                                onClick={() => {
                                    addToCart(producto);
                                    // Opcional: onClose(); // Descomenta si quieres que el modal se cierre al añadir
                                }}
                            >
                                Añadir al Carrito 🛒
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// orm falta 