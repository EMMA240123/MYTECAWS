import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://18.223.21.122:3001/api/login', { email, password });
            
            // Guardamos el token y el rol en el almacenamiento del navegador
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('rol', res.data.user.rol);
            localStorage.setItem('nombre', res.data.user.nombre);

            alert(`Bienvenido, ${res.data.user.nombre}`);

            // Si es admin, lo mandamos al panel de control, si no, a la tienda
            if (res.data.user.rol === 'admin') {
                navigate('/admin');
            } else {
                navigate('/');
            }
            window.location.reload(); // Para refrescar el menú
        } catch (error) {
            alert("Error: " + (error.response?.data?.message || "Credenciales incorrectas"));
        }
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleLogin}>
                <h2>Acceso al Arsenal</h2>
                <input 
                    type="email" 
                    placeholder="Correo Electrónico" 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                />
                <input 
                    type="password" 
                    placeholder="Contraseña" 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                />
                <button type="submit" className="btn-login">ENTRAR ⚡</button>
                <p>¿No tienes cuenta? <a href="/registro">Regístrate aquí</a></p>
            </form>
        </div>
    );
}