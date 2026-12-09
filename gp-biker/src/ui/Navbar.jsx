import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router';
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

    const handleScrollToTop = (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : 'transparent'}`}>
            <div className="navbar-container relative">

                {/* Desktop Menu */}
                <ul className="navbar-menu">
                    <li><a href="#" className="navbar-link" onClick={handleScrollToTop}>Inicio</a></li>
                    <li><NavLink to="/sign-up" className="navbar-link">Registrarse</NavLink></li>
                    <li><NavLink to="/login" className="navbar-link">Iniciar sesión</NavLink></li>
                    <li><NavLink to="/info-motociceta" className="navbar-link">Info motociceta</NavLink></li>
                </ul>

            </div>

        </nav>
    );
};

export default Navbar;