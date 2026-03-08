import { Link } from 'react-router-dom';
import { ScrollReveal } from '../shared/ScrollReveal';
import './PackagesCTA.css';

export function PackagesCTA() {
    return (
        <section className="final-cta" id="packages-cta">
            <ScrollReveal>
                <span className="label" style={{ display: 'block', margin: '0 auto 20px', textAlign: 'center' }}>Ready?</span>

                <h2 className="cta-heading">
                    Pick a package or<br />
                    <em>get a custom proposal.</em>
                </h2>

                <p className="cta-sub">
                    Not sure where to start? Tell us about your project and we'll recommend the right approach — no commitment required.
                </p>

                <div className="cta-actions">
                    <Link to="/contact" className="btn-primary">Get a Proposal &rarr;</Link>
                    <Link to="/contact" className="btn-secondary">Book a Call</Link>
                </div>
            </ScrollReveal>
        </section>
    );
}
