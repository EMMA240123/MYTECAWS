import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Login.css'; // Usamos el mismo estilo para ahorrar tiempo

export function Registro() {
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleRegistro = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://18.223.21.122:3001/api/register', { 
                nombre, 
                email, 
                password 
            });
            alert(res.data.message);
            navigate('/login'); // Una vez registrado, lo mandamos a loguearse
        } catch (error) {
            alert("Error al registrar: " + (error.response?.data?.message || "Intenta con otro correo"));
        }
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleRegistro}>
                <h2>Únete al Arsenal</h2>
                <input 
                    type="text" 
                    placeholder="Nombre Completo" 
                    onChange={(e) => setNombre(e.target.value)} 
                    required 
                />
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
                <button type="submit" className="btn-login">REGISTRARSE ⚡</button>
                <p>¿Ya tienes cuenta? <a href="/login">Inicia sesión</a></p>
            </form>
        </div>
    );
}