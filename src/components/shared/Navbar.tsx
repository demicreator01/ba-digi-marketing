import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Navbar.css';

export function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
    const closeMenu = () => setIsMobileMenuOpen(false);

    return (
        <>
            <nav className={`navbar ${isMobileMenuOpen ? 'menu-open' : ''}`}>
                <Link to="/" className="nav-logo" onClick={closeMenu}>
                    BA
                </Link>

                <div className="nav-desktop">
                    <div className="nav-links">
                        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
                        <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
                        <NavLink to="/packages" onClick={closeMenu}>Packages</NavLink>
                        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
                    </div>
                    <Link to="/contact" className="nav-cta" onClick={closeMenu}>
                        Get a Proposal
                    </Link>
                </div>

                <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu">
                    <span className="bar"></span>
                    <span className="bar"></span>
                </button>
            </nav>

            <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
                <div className="mobile-links">
                    <NavLink to="/" onClick={closeMenu}>Home</NavLink>
                    <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
                    <NavLink to="/packages" onClick={closeMenu}>Packages</NavLink>
                    <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
                </div>
                <div className="mobile-cta-wrapper">
                    <Link to="/contact" className="nav-cta" onClick={closeMenu}>
                        Get a Proposal
                    </Link>
                </div>
            </div>
        </>
    );
}
