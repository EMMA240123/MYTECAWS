import axios from 'axios';

// Usamos la IP que configuramos antes para asegurar la conexión
const api = axios.create({
    baseURL: 'http://18.223.21.122:3001/api'
});

export const getProductos = () => api.get('/productos');
export const getCategorias = () => api.get('/categorias');