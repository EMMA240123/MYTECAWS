import { useState } from 'react';
import { useCart } from '../context/CartContext';
import axios from 'axios';
import './Checkout.css';

export function Checkout({ onBack }) {
    const { cart, total, clearCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [metodo, setMetodo] = useState('tarjeta');
    
    // Estado para los datos del cliente
    const [formData, setFormData] = useState({
        nombreCliente: '',
        correo: '',
        direccion: '',
        numeroTarjeta: '',
        expiracion: '',
        cvv: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePago = async (e) => {
        e.preventDefault(); // Evita que la página se recargue
        
        if (cart.length === 0) return;
        setLoading(true);

        const pedido = {
            total: total,
            metodo_pago: metodo,
            cliente: formData, // Enviamos los datos del cliente
            productos: cart 
        };

        try {
            // Simulamos una pequeña demora de "Procesando con el banco"
            await new Promise(resolve => setTimeout(resolve, 1500));

            const res = await axios.post('http://18.223.21.122:3001/api/checkout', pedido);
            alert("✅ ¡Pago Aprobado! " + res.data.message);
            clearCart();
            window.location.href = "/";
        } catch (error) {
            console.error(error);
            alert("Error al procesar el pago. Revisa la conexión.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="checkout-form animate-fade-in">
            <button className="btn-back" onClick={onBack}>⬅ Volver al arsenal</button>
            
            <form onSubmit={handlePago}>
                <h3>Datos de Envío</h3>
                <div className="input-group-pro">
                    <input required name="nombreCliente" placeholder="Nombre Completo" onChange={handleChange} />
                    <input required name="correo" type="email" placeholder="Correo Electrónico" onChange={handleChange} />
                    <input required name="direccion" placeholder="Dirección de Entrega (Tuxtla Gtz, etc.)" onChange={handleChange} />
                </div>

                <h3 className="mt-4">Método de Pago</h3>
                <div className="payment-options">
                    <div className={`pay-card ${metodo === 'tarjeta' ? 'active' : ''}`} onClick={() => setMetodo('tarjeta')}>
                        <span>💳 Tarjeta</span>
                    </div>
                    <div className={`pay-card ${metodo === 'efectivo' ? 'active' : ''}`} onClick={() => setMetodo('efectivo')}>
                        <span>💵 Efectivo (OXXO)</span>
                    </div>
                </div>

                {metodo === 'tarjeta' && (
                    <div className="card-details-pro animate-slide-down">
                        <input required name="numeroTarjeta" placeholder="0000 0000 0000 0000" maxLength="16" onChange={handleChange} />
                        <div className="row-inputs">
                            <input required name="expiracion" placeholder="MM/YY" maxLength="5" onChange={handleChange} />
                            <input required name="cvv" placeholder="CVV" maxLength="3" onChange={handleChange} />
                        </div>
                    </div>
                )}

                <div className="summary-pago">
                    <p>Total a pagar: <strong>${total.toLocaleString()}</strong></p>
                    <button type="submit" className="btn-pay-now" disabled={loading}>
                        {loading ? 'Validando con el banco...' : 'CONFIRMAR Y PAGAR ⚡'}
                    </button>
                </div>
            </form>
        </div>
    );
}