import { ScrollReveal } from '../shared/ScrollReveal';
import './ProofOfCraft.css';

export function ProofOfCraft() {
    return (
        <section className="proof-section" id="proof">
            <ScrollReveal>
                <div className="section-label">OUR WORK</div>
                <h2 className="section-title">
                    Every project is a proof of concept.<br />
                    <em>For what we'd build for you.</em>
                </h2>
            </ScrollReveal>

            <ScrollReveal>
                <div className="proof-grid">
                    <div className="proof-card">
                        <span className="proof-label">[REDACTED]</span>
                    </div>
                    <div className="proof-card">
                        <span className="proof-label">[REDACTED]</span>
                    </div>
                    <div className="proof-card">
                        <span className="proof-label">[REDACTED]</span>
                    </div>
                    <div className="proof-card">
                        <span className="proof-label">[REDACTED]</span>
                    </div>
                </div>

                <p className="proof-note">
                    We don't publish client work without permission.{' '}
                    <strong>The same discretion we'd extend to you.</strong>
                </p>
            </ScrollReveal>
        </section>
    );
}
