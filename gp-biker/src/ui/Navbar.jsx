import React, { useState, useEffect } from 'react';
import './css/Navbar.css'

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleScrollToCollections = (e) => {
        e.preventDefault();
        const element = document.getElementById('colecciones');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleScrollToTop = (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : 'transparent'}`}>
            <div className="navbar-container relative">
                
                {/* Desktop Menu */}
                <ul className="navbar-menu">
                    <li><a href="#" className="navbar-link" onClick={handleScrollToTop}>Registrarse</a></li>
                    <li><a href="#colecciones" className="navbar-link" onClick={handleScrollToCollections}>Iniciar sesión</a></li>
                    
                </ul>

            </div>

        </nav>
    );
};

export default Navbar;