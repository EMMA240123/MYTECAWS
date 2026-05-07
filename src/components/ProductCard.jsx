import { useCart } from '../context/CartContext'; // Importamos el hook del carrito
import './ProductCard.css';

export function ProductCard({ producto, onVerDetalle }) {
    const { addToCart } = useCart(); // Extraemos la función para añadir productos

    return (
        <div className="modern-card">
            <div className="card-image">
                <img src={producto.imagen_url} alt={producto.nombre} />
                <span className="card-badge">{producto.categoria_nombre}</span>
            </div>
            
            <div className="card-body">
                <h3 className="product-title">{producto.nombre}</h3>
                <p className="product-price">${Number(producto.precio).toLocaleString()}</p>
                
                <div className="card-actions">
                    {/* BOTÓN 1: Abre el modal de detalles (el que ya tenías) */}
                    <button 
                        className="btn-details" 
                        onClick={onVerDetalle}
                    >
                        DETALLES
                    </button>

                    {/* BOTÓN 2: Añade directamente al carrito con efecto de sonido */}
                    <button 
                        className="btn-add-cart" 
                        onClick={() => addToCart(producto)}
                    >
                        AÑADIR 🛒
                    </button>
                </div>
            </div>
        </div>
    );
}