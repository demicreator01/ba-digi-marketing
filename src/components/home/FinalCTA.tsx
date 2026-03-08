import { Link } from 'react-router-dom';
import { ScrollReveal } from '../shared/ScrollReveal';
import './FinalCTA.css';

export function FinalCTA() {
    return (
        <section className="final-cta" id="final-cta">
            <ScrollReveal>
                <div className="section-label">GET STARTED</div>
                <h2>
                    Ready to build something<br />
                    <em>that actually works?</em>
                </h2>
                <p className="final-sub">
                    We handle the technical and creative heavy lifting so you can focus on running your business. Let's start the conversation.
                </p>

                <div className="final-actions">
                    <Link to="/contact" className="btn-primary">Get a Proposal &rarr;</Link>
                    <a href="mailto:hello@badigi.com" className="btn-secondary">
                        Book a Call
                    </a>
                </div>

                <div className="final-note">
                    No commitment. No sales pressure. Just a clear conversation.
                </div>

                <div className="hero-trust cta-trust">
                    <span className="trust-item"><span className="diamond">◆</span> Strategy-first approach</span>
                    <span className="trust-item"><span className="diamond">◆</span> Transparent pricing</span>
                    <span className="trust-item"><span className="diamond">◆</span> End-to-end delivery</span>
                </div>
            </ScrollReveal>
        </section>
    );
}
