import { useEffect, useState, useRef } from 'react';
import { getProductos, getCategorias } from '../api/productos.api';
import { ProductCard } from '../components/ProductCard';
import { CategoryFilter } from '../components/CategoryFilter';
import { ProductModal } from '../components/ProductModal';
import { useCart } from '../context/CartContext'; // Importamos el carrito
import './Home.css';

export function Home() {
    const [productos, setProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
    const [loading, setLoading] = useState(true);
    
    // Estado para el modal de detalles
    const [productoSeleccionado, setProductoSeleccionado] = useState(null);
    
    const { addToCart } = useCart(); // Función global para añadir al carrito
    const tiendaRef = useRef(null);

    useEffect(() => {
        async function cargarDatos() {
            try {
                const [prodRes, catRes] = await Promise.all([
                    getProductos(),
                    getCategorias()
                ]);
                setProductos(prodRes.data);
                setCategorias(catRes.data);
            } catch (error) {
                console.error("Error cargando datos en Mytec:", error);
            } finally {
                setLoading(false);
            }
        }
        cargarDatos();
    }, []);

    const scrollToTienda = () => {
        tiendaRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const productosFiltrados = categoriaSeleccionada 
        ? productos.filter(p => p.categoria_id === categoriaSeleccionada)
        : productos;

    if (loading) return <div className="loading">Cargando el arsenal tecnológico... 🚀</div>;

    return (
        <div className="home-container">
            {/* --- SECCIÓN HERO --- */}
            <section className="hero-presentation">
                <div className="hero-overlay">
                    <div className="hero-content">
                        <h1 className="hero-title animate-pop-in">
                            MY<span className="highlight">TEC</span>
                        </h1>
                        
                        <div className="presentation-text animate-fade-in-up">
                            <p className="lead">
                                💻 Tu destino premium para hardware de alto rendimiento.
                            </p>
                            <p className="description">
                                Potencia tus ideas, domina tus juegos y lleva tu setup al siguiente nivel con lo último en tecnología de vanguardia. 🚀🔥
                            </p>
                        </div>
                        
                        <div className="animate-fade-in-up delay-1">
                            <button className="btn-cyber-glow" onClick={scrollToTienda}>
                                EXPLORAR TIENDA
                                <span className="btn-icon">➡️</span>
                            </button>
                        </div>
                    </div>
                </div>
                <div className="scroll-down-indicator" onClick={scrollToTienda}>
                    <span></span><span></span><span></span>
                </div>
            </section>

            {/* --- SECCIÓN DE TIENDA --- */}
            <main className="main-store-content" ref={tiendaRef}>
                <div className="container">
                    <header className="store-section-header">
                        <h2>CATÁLOGO EXCLUSIVO</h2>
                        <p className="section-subtitle">Seleccionado para verdaderos entusiastas</p>
                        <div className="neon-divider"></div>
                    </header>

                    <CategoryFilter 
                        categorias={categorias} 
                        categoriaSeleccionada={categoriaSeleccionada}
                        setCategoriaSeleccionada={setCategoriaSeleccionada}
                    />
                    
                    <section className="product-grid">
                        {productosFiltrados.length > 0 ? (
                            productosFiltrados.map(prod => (
                                <ProductCard 
                                    key={prod.id} 
                                    producto={prod} 
                                    onVerDetalle={() => setProductoSeleccionado(prod)}
                                    // Pasamos la acción de añadir si tu ProductCard la requiere
                                    onAddToCart={() => addToCart(prod)} 
                                />
                            ))
                        ) : (
                            <p className="no-products">🛠️ Estamos reabasteciendo esta categoría. ¡Vuelve pronto!</p>
                        )}
                    </section>
                </div>
            </main>

            {/* --- MODAL EMERGENTE DE DETALLES --- */}
            {productoSeleccionado && (
                <ProductModal 
                    producto={productoSeleccionado} 
                    onClose={() => setProductoSeleccionado(null)} 
                />
            )}

            <footer className="mytec-footer">
                <p>&copy; 2026 Mytec - Eredy Emmanuel Ramirez Sanchez</p>
                <p className="footer-motto">Calidad | Potencia | Innovación</p>
            </footer>
        </div>
    );
}