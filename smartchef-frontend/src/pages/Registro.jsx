import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import '../styles/Registro.css';
import smartChefLogo from '../assets/SmartChefLogo.png';

const GoogleIcon = () => (
    <svg className="social-icon" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
);
const MicrosoftIcon = () => (
    <svg className="social-icon" viewBox="0 0 21 21"><path d="M1 1h9v9H1z" fill="#f25022"/><path d="M11 1h9v9h-9z" fill="#7fba00"/><path d="M1 11h9v9H1z" fill="#00a4ef"/><path d="M11 11h9v9h-9z" fill="#ffb900"/></svg>
);
const FacebookIcon = () => (
    <svg className="social-icon" fill="#ffffff" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v7.024C18.343 21.128 22 16.991 22 12z"/></svg>
);

const Registro = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        username: '',
        email: '',
        password: '',
        terms: false
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Datos del formulario:', formData);
    };

    return (
        <div className="register-page">
            <Header>
                <Link to="/">
                    <img src={smartChefLogo} alt="SmartChef Logo" className="header-logo" />
                </Link>
            </Header>

            <main className="register-container">
                <h1>Únete a la Comunidad <br /> de Smartchef!</h1>
                <form onSubmit={handleSubmit} className="register-form">
                    <input type="text" name="fullName" placeholder="Nombre Completo" value={formData.fullName} onChange={handleChange} required />
                    <input type="text" name="username" placeholder="Nombre de Usuario" value={formData.username} onChange={handleChange} required />
                    <input type="email" name="email" placeholder="Correo electrónico" value={formData.email} onChange={handleChange} required />
                    <input type="password" name="password" placeholder="Contraseña" value={formData.password} onChange={handleChange} required />
                    <div className="terms-group">
                        <input type="checkbox" id="terms" name="terms" checked={formData.terms} onChange={handleChange} required />
                        <label htmlFor="terms">Acepto los <a href="#">Términos y Condiciones</a></label>
                    </div>
                    <button type="submit" className="btn-register">Crear Cuenta</button>
                </form>
                <div className="register-separator">
                    <span>O regístrate con</span>
                </div>
                <div className="social-buttons">
                    <button className="social-btn"><GoogleIcon /> Google</button>
                    <button className="social-btn facebook"><FacebookIcon /> Facebook</button>
                    <button className="social-btn"><MicrosoftIcon /> Microsoft</button>
                </div>
                <p className="login-link">
                    ¿Ya tienes una cuenta? <Link to="/">Inicia Sesión</Link>
                </p>
            </main>
        </div>
    );
};

export default Registro;