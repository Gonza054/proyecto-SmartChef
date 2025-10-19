import React from 'react';
import { NavLink } from 'react-router-dom';
import { Bell, User, Clock, Recycle, Lightbulb } from 'lucide-react';
import Header from '../components/Header'; // Se importa el Header reutilizable
import smartChefLogo from '../assets/SmartChefLogo.png';
import landingBackground from '../assets/Landing.png';
import quienesSomosBackground from '../assets/quienesSomos.png';
import '../styles/Home.css';

const Home = () => {
    return (
        <div className="home-page">
            <Header>
                <NavLink to="/inicio">
                    <img src={smartChefLogo} alt="SmartChef Logo" className="header-logo" />
                </NavLink>
                <nav className="main-nav">
                    <NavLink to="/inicio" className="nav-link">Inicio</NavLink>
                    <NavLink to="/recetas" className="nav-link">Recetas</NavLink>
                    <NavLink to="/planificador" className="nav-link">Planificador</NavLink>
                    <NavLink to="/generador-ia" className="nav-link">Generador IA</NavLink>
                    <NavLink to="/comunidad" className="nav-link">Comunidad</NavLink>
                </nav>
                <div className="header-actions">
                    <button className="icon-button" aria-label="Notificaciones">
                        <Bell />
                    </button>
                    <button className="icon-button" aria-label="Perfil de usuario">
                        <User />
                    </button>
                </div>
            </Header>

            <main className="home-content">
                <section 
                    className="hero-section" 
                    style={{ backgroundImage: `url(${landingBackground})` }}
                >
                    <h1>Bienvenido a SmartChef</h1>
                    <p>
                        Tu asistente de cocina que personaliza tus recetas a tu gusto. Descubre platos deliciosos y saludables,
                        adaptados a tus preferencias y necesidades.
                    </p>
                </section>

                <h2 className="section-title">Descubre el poder de la IA en la Cocina</h2>
                <div className="features-grid">
                    <div className="feature-item">
                        <Clock size={48} color="#f39c12" />
                        <h3>Ahorra Tiempo</h3>
                        <p>Olvídate de buscar por horas. Dinos qué ingredientes tienes y nuestra IA te dará la receta ideal en un instante.</p>
                    </div>
                    <div className="feature-item">
                        <Recycle size={48} color="#f39c12" />
                        <h3>Reduce Desperdicios</h3>
                        <p>Dale uso a esos ingredientes olvidados en tu despensa. Evita que la comida se malogre y aprovecha todo al máximo.</p>
                    </div>
                    <div className="feature-item">
                        <Lightbulb size={48} color="#f39c12" />
                        <h3>Descubre Nuevas Ideas</h3>
                        <p>¿Cansado de cocinar siempre lo mismo? Inspírate con combinaciones creativas generadas a partir de los insumos que ya tienes en casa.</p>
                    </div>
                </div>

                <section 
                    className="about-us-section"
                    style={{ backgroundImage: `url(${quienesSomosBackground})` }}
                >
                    <h2 className="section-title about-us-title">¿Quiénes Somos?</h2>
                    <p className="about-us-intro">
                        SmartChef nació para resolver problemas cotidianos como:"¿Qué cocino hoy? o ¿Qué puedo preparar con lo que tengo?". 
                        Somos un equipo apasionado por la tecnología y la gastronomía, dedicado a transformar la planificación de tus comidas en una experiencia simple, creativa y sostenible.
                    </p>
                    <div className="about-us-grid">
                        <div className="about-us-card">
                            <h3>Nuestra Misión</h3>
                            <p>Facilitar la creación de comidas deliciosas y reducir el desperdicio de alimentos en los hogares, utilizando la inteligencia artificial como tu asistente de cocina personal.</p>
                        </div>
                        <div className="about-us-card">
                            <h3>Nuestra Visión</h3>
                            <p>Ser la plataforma líder que inspire a millones de personas a cocinar de manera más inteligente y consciente, redescubriendo el potencial de los ingredientes que ya poseen.</p>
                        </div>
                        <div className="about-us-card">
                            <h3>Nuestro Compromiso</h3>
                            <p>Ofrecerte una herramienta intuitiva, rápida y personalizada que se adapte a tus gustos y necesidades, para que disfrutes más del proceso de cocinar y comer bien cada día.</p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Home;