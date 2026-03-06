import { Link } from 'react-router-dom';
import './Footer.css';

export function Footer() {
    return (
        <footer className="footer">
            <span className="footer-left">BA Digi Marketing</span>
            <div className="footer-links">
                <Link to="/">Home</Link>
                <Link to="/services">Services</Link>
                <Link to="/packages">Packages</Link>
                <Link to="/contact">Contact</Link>
            </div>
        </footer>
    );
}
