import { Link } from 'react-router-dom';
import { ScrollReveal } from '../shared/ScrollReveal';
import './ServicesCTA.css';

export function ServicesCTA() {
    return (
        <section className="services-cta" id="services-cta">
            <ScrollReveal>
                <span className="label">Get Started</span>

                <h2 className="cta-heading">
                    Know what you need?<br />
                    <em>Let's scope it out.</em>
                </h2>

                <p className="cta-sub">
                    Tell us what you're working on. We'll map out the approach, the timeline, and exactly what it will cost.
                </p>

                <div className="cta-actions">
                    <Link to="/contact" className="btn-primary">Get a Proposal &rarr;</Link>
                    <Link to="/packages" className="btn-secondary">View Packages</Link>
                </div>
            </ScrollReveal>
        </section>
    );
}
