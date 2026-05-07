import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export function ProductDetail() {
    const { id } = useParams();
    const [producto, setProducto] = useState(null);

    useEffect(() => {
        axios.get(`http://18.223.21.122:3001/api/productos/${id}`)
            .then(res => setProducto(res.data))
            .catch(err => console.error(err));
    }, [id]);

    if (!producto) return <div className="loading">Cargando especificaciones...</div>;

    return (
        <div className="detail-container">
            <div className="detail-grid">
                <div className="detail-image">
                    <img src={producto.imagen_url} alt={producto.nombre} />
                </div>
                <div className="detail-info">
                    <span className="category-label">{producto.categoria_nombre}</span>
                    <h1>{producto.nombre}</h1>
                    <p className="price-tag">${Number(producto.precio).toLocaleString()}</p>
                    <div className="full-description">
                        <h3>Descripción Técnica</h3>
                        <p>{producto.description}</p> {/* Aquí va todo el texto largo */}
                    </div>
                    <button className="btn-buy-now">Añadir al Carrito</button>
                </div>
            </div>
        </div>
    );
}