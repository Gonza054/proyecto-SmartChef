import React from 'react';
import '../styles/Header.css'; // Importamos sus propios estilos

// Este componente es un simple contenedor que renderizará lo que le pases adentro (children)
const Header = ({ children }) => {
    return (
        <header className="main-header">
            {children}
        </header>
    );
};

export default Header;