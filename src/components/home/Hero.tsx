import { Link } from 'react-router-dom';
import { HeroVisual } from './HeroVisual';
import './Hero.css';

export function Hero() {
    return (
        <section className="hero" id="hero">
            <div className="hero-content">
                <div className="hero-tag">BA DIGI MARKETING</div>

                <h1>
                    Web Development, Marketing &amp; Design — <em>Built to Perform.</em>
                </h1>

                <p className="hero-sub">
                    Website development, performance marketing, and design — engineered for businesses that take growth seriously.
                </p>

                <div className="hero-actions">
                    <Link to="/contact" className="btn-primary">Get a Proposal &rarr;</Link>
                    <Link to="/packages" className="btn-secondary">View Packages</Link>
                </div>

                <div className="hero-trust">
                    <span className="trust-item"><span className="diamond">◆</span> Strategy-first approach</span>
                    <span className="trust-item"><span className="diamond">◆</span> Fixed-scope delivery</span>
                    <span className="trust-item"><span className="diamond">◆</span> End-to-end delivery</span>
                </div>
            </div>

            <div className="hero-visual-column">
                <HeroVisual />
            </div>

            <div className="hero-divider"></div>
        </section>
    );
}
