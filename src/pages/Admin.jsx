import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Admin.css';

export function Admin({ onClose, onSuccess }) {
    const navigate = useNavigate();
    const [nombre, setNombre] = useState('');
    const [precio, setPrecio] = useState('');
    const [stock, setStock] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [imagen, setImagen] = useState(null);
    const [categoriaId, setCategoriaId] = useState('');
    const [categorias, setCategorias] = useState([]);

    useEffect(() => {
        async function obtenerCategorias() {
            try {
                const res = await axios.get('http://18.223.21.122:3001/api/categorias');
                setCategorias(res.data);
            } catch (error) {
                console.error("Error al obtener categorías:", error);
            }
        }
        obtenerCategorias();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('nombre', nombre);
        formData.append('precio', precio);
        formData.append('stock', stock);
        formData.append('descripcion', descripcion);
        formData.append('imagen', imagen);
        formData.append('categoria_id', categoriaId);

        try {
            await axios.post('http://18.223.21.122:3001/api/productos', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert("✅ ¡Producto subido con éxito!");
            if (onSuccess) onSuccess();
            if (onClose) onClose();
        } catch (error) {
            console.error(error);
            alert("❌ Error al publicar");
        }
    };

    return (
        <div className="admin-modal-overlay">
            <div className="admin-modal-content animate-pop-in">
                {/* Botón de cierre rápido */}
                <button className="close-modal-btn" onClick={onClose} title="Cerrar">
                    &times;
                </button>
                
                <div className="admin-header-flex">
                    <div className="admin-title-group">
                        <h2>Panel de Control</h2>
                        <p className="admin-subtitle">Gestión de Inventario Mytec</p>
                    </div>
                    <button className="btn-view-store" onClick={() => navigate('/')}>
                        Ver Tienda 🛒
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="admin-form">
                    {/* Campo de Nombre */}
                    <div className="input-group">
                        <input 
                            type="text" 
                            placeholder="Nombre del producto (Ej: Laptop Gamer RTX 4060)" 
                            onChange={(e) => setNombre(e.target.value)} 
                            required 
                        />
                    </div>
                    
                    {/* Fila de Precio y Stock */}
                    <div className="form-row">
                        <input 
                            type="number" 
                            placeholder="Precio ($)" 
                            onChange={(e) => setPrecio(e.target.value)} 
                            required 
                        />
                        <input 
                            type="number" 
                            placeholder="Stock disponible" 
                            onChange={(e) => setStock(e.target.value)} 
                            required 
                        />
                    </div>

                    {/* Selector de Categoría */}
                    <select 
                        value={categoriaId} 
                        onChange={(e) => setCategoriaId(e.target.value)} 
                        required
                    >
                        <option value="">Selecciona una categoría...</option>
                        {categorias.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                        ))}
                    </select>

                    {/* Descripción Técnica */}
                    <textarea 
                        placeholder="Especificaciones técnicas (Procesador, RAM, Almacenamiento...)" 
                        onChange={(e) => setDescripcion(e.target.value)} 
                        rows="4"
                        required 
                    />
                    
                    {/* Subida de Imagen */}
                    <div className="file-input">
                        <label>Imagen del Producto</label>
                        <input 
                            type="file" 
                            accept="image/*"
                            onChange={(e) => setImagen(e.target.files[0])} 
                            required 
                        />
                    </div>

                    {/* Acciones del Formulario */}
                    <div className="admin-actions">
                        <button type="button" className="btn-cancel" onClick={onClose}>
                            Descartar
                        </button>
                        <button type="submit" className="btn-save">
                            Publicar Producto
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}